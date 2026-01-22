from django.contrib.auth.backends import ModelBackend
from django.contrib.auth.hashers import check_password
from .models import User
import hashlib
import base64


class CustomScryptBackend(ModelBackend):
    """
    Custom authentication backend to handle scrypt passwords with custom parameters
    """
    
    def authenticate(self, request, username=None, password=None, **kwargs):
        if username is None or password is None:
            return None
            
        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            return None
            
        if not user.is_active:
            return None
            
        # Try Django's standard check_password first
        if check_password(password, user.password):
            return user
            
        # If that fails, try custom scrypt verification
        if self._verify_scrypt_password(password, user.password):
            return user
            
        return None
    
    def _verify_scrypt_password(self, password, stored_hash):
        """
        Verify password against custom scrypt hash format
        """
        try:
            if not stored_hash.startswith('scrypt:'):
                return False
                
            # Parse the scrypt hash: scrypt:32768:8:1$salt$hash
            parts = stored_hash.split('$')
            if len(parts) != 3:
                return False
                
            # Extract parameters
            algorithm_part = parts[0]  # scrypt:32768:8:1
            salt = parts[1]
            stored_hash_value = parts[2]
            
            # Parse algorithm parameters
            algo_parts = algorithm_part.split(':')
            if len(algo_parts) != 4:
                return False
                
            n = int(algo_parts[1])  # 32768
            r = int(algo_parts[2])  # 8
            p = int(algo_parts[3])  # 1
            
            # Decode salt and hash
            salt_bytes = base64.b64decode(salt)
            stored_hash_bytes = base64.b64decode(stored_hash_value)
            
            # Generate scrypt hash with the same parameters
            password_bytes = password.encode('utf-8')
            generated_hash = hashlib.scrypt(
                password_bytes,
                salt=salt_bytes,
                n=n,
                r=r,
                p=p,
                dklen=len(stored_hash_bytes)
            )
            
            # Compare hashes
            return generated_hash == stored_hash_bytes
            
        except Exception as e:
            print(f"Error verifying scrypt password: {e}")
            return False

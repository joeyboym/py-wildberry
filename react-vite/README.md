# WB Analytics Dashboard

A modern, responsive analytics dashboard built with React, TypeScript, and Vite. This project replicates the functionality and design of a professional analytics platform similar to the Wildberries Analytics system.

## Features

- **Dashboard Overview**: Key metrics, charts, and real-time data visualization
- **Analytics**: Detailed insights with conversion funnels, traffic sources, and performance metrics
- **Reports**: Generate, manage, and schedule business reports
- **Settings**: User profile, notifications, security, and preferences management
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations and transitions

## Tech Stack

- **React 19** - Frontend framework
- **TypeScript** - Type safety and better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Heroicons** - Beautiful SVG icons
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-vite
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── Components/
│   └── Navbar/           # Navigation component
├── Pages/
│   ├── Dashboard/        # Main dashboard page
│   ├── Analytics/        # Analytics and insights
│   ├── Reports/          # Report management
│   └── Settings/         # User settings
├── Hooks/                # Custom React hooks
├── Types/                # TypeScript type definitions
├── Utils/                # Utility functions
└── styles.css           # Global styles
```

## Features Overview

### Dashboard
- Key performance indicators (KPIs)
- Interactive charts and graphs
- Recent activity feed
- Category distribution analysis

### Analytics
- Conversion rate tracking
- Traffic source analysis
- User behavior insights
- Performance metrics

### Reports
- Report generation and management
- Scheduled reports
- Multiple export formats (PDF, Excel, PowerPoint)
- Report sharing capabilities

### Settings
- User profile management
- Notification preferences
- Security settings
- API key management
- Billing information

## Customization

The dashboard is built with modularity in mind. You can easily:

- Add new pages and routes
- Customize the color scheme in `tailwind.config.js`
- Modify chart configurations in the respective page components
- Add new data sources and API integrations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
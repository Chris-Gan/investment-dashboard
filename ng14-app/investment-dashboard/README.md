# Investment Dashboard

## 🚀 Features

### Portfolio Management

- **Portfolio Overview**: View your current holdings with real-time valuations
- **Performance Tracking**: Monitor total returns, gains/losses, and portfolio allocation
- **Advanced Search**: Filter by name, symbol, or category
- **Detailed Holdings**: See quantity, average cost, current value, and return for each position

### Market Data

- **Securities Browser**: Explore available stocks and funds with live pricing
- **Advanced Search**: Filter by name, symbol, or category
- **Investment Actions**: View detailed security information and add to portfolio

### User Experience

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates**: Live price updates and portfolio recalculations
- **Smart Pagination**: Efficient data handling for large datasets
- **Error Handling**: Graceful error states with retry mechanisms

## 🛠️ Tech Stack

### Frontend

- **Angular 14** - Modern web framework
- **Angular Material** - UI component library
- **NgRx** - State management with reactive patterns
- **RxJS** - Reactive programming with observables
- **TypeScript** - Type-safe development
- **SCSS** - Enhanced styling capabilities

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.x or v18.x) - [Download here](https://nodejs.org/)
- **npm** (v8.x or higher) - Comes with Node.js
- **Angular CLI** (v14.x) - Install globally: `npm install -g @angular/cli@14`

## 🏃 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd front-end-v2/ng14-app/investment-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm start
```

The application will be available at `http://localhost:4200`

## 🐳 Docker Setup (Alternative)

### Quick Start Script (Windows)

I've prepared a convenient PowerShell script for Windows users:

```powershell
cd ng14-app
.\dev.ps1
```

This script will:

- Build the Docker image with hot reloading enabled
- Start the development server
- Display helpful information about the running app

### Manual Docker Setup

```bash
cd ng14-app
docker-compose up
```

OR

## 📂 Project Structure

```
src/
├── app/
│   ├── components/           # Reusable UI components
│   │   ├── shared/          # Common components (data-table, search, etc.)
│   │   ├── portfolio/       # Portfolio-specific components
│   │   ├── market/          # Market browser components
│   │   └── instrument-detail/ # Security detail modal
│   ├── pages/               # Main application pages
│   │   └── dashboard/       # Main dashboard container
│   ├── services/            # Business logic and API services
│   │   ├── data.service.ts  # Data fetching and management
│   │   ├── notification.service.ts # User notifications
│   │   └── url-state.service.ts    # URL state management
│   ├── store/               # NgRx state management
│   │   ├── actions/         # Redux actions
│   │   ├── reducers/        # State reducers
│   │   ├── effects/         # Side effects handling
│   │   └── selectors/       # State selectors
│   ├── models/              # TypeScript interfaces and types
│   ├── constants/           # Application constants and configuration
│   ├── utils/               # Utility functions and helpers
│   └── assets/              # Static assets and mock data
└── environments/            # Environment configurations
```

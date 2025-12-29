# Tesla Motors Dashboard

A modern, responsive dashboard application built with React, TypeScript, and Tailwind CSS.

## Project Structure

```
src/
├── components/          # Reusable UI components
├── context/            # React context providers
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── services/           # API and business logic services
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── constants/          # Application constants
├── styles/             # Global styles and CSS
└── assets/             # Static assets
```

## Features

- 🔐 Secure authentication system
- 📱 Responsive design for all devices
- 🎨 Tesla-branded UI with modern styling
- 🧭 Collapsible navigation menu
- 📊 Dashboard with balance cards
- 🔄 Real-time data updates
- 🛡️ TypeScript for type safety

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Linting**: ESLint

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_JWT_SECRET=your-jwt-secret-here
VITE_APP_NAME=Tesla Motors Dashboard
VITE_APP_VERSION=1.0.0
VITE_DEBUG=true
```

## Development

This project follows the Tesla Dashboard specification with:

- Modular component architecture
- Type-safe development with TypeScript
- Responsive design patterns
- Modern React patterns (hooks, context)
- Clean code organization

## Next Steps

The project structure is now ready for implementation of:

1. Authentication system
2. Navigation components
3. Dashboard layout
4. Responsive design
5. Error handling
6. Testing suite

## License

Private project for Tesla Motors Dashboard implementation.
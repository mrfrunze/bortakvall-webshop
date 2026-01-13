# Bortakväll - Webbshop

E-commerce webshop built with React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Build for production:
```bash
npm run build
```

### Preview

Preview production build:
```bash
npm run preview
```

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npx tsc --noEmit` - Type check

## 🛠️ Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Zod** - Validation

## 📁 Project Structure

```
src/
├── api/          # API configuration
├── components/   # Reusable components
├── pages/        # Page components
├── services/     # API services
├── store/        # Redux store
├── types/        # TypeScript types
└── utils/        # Utility functions
```

## 🌐 API

Base URL: `https://www.bortakvall.se/api/v2`

## 📝 Features

- Product listing and details
- Shopping cart with quantity management
- Order checkout with form validation
- Order confirmation
- Responsive design
- Local Storage persistence

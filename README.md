# React Blog Application

A modern, responsive blog application built with React and Vite. This project leverages React Router for navigation and Bootstrap for styling and UI components.

## Features

- **Modern UI**: Styled with Bootstrap 5 and Bootstrap Icons for a clean, responsive design.
- **Routing**: Client-side routing using React Router DOM.
- **Fast Development**: Powered by Vite for lightning-fast hot module replacement (HMR) and optimized builds.

## Tech Stack

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Styling**: [Bootstrap 5](https://getbootstrap.com/) & [Bootstrap Icons](https://icons.getbootstrap.com/)
- **Linting**: [ESLint](https://eslint.org/)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd Blog
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the development server with HMR:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The compiled assets will be placed in the `dist` directory. You can preview the production build locally using:

```bash
npm run preview
```

## Project Structure

- `/src`: Contains the source code for the application.
  - `/components`: Reusable React components.
  - `App.jsx`: The root component of the application.
  - `index.css`: Global styles.
- `/public`: Static assets.

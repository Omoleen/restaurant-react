# Restaurant Website

A React-based frontend for the restaurant management system. This website consumes the API from Assignment 1 to display restaurant information, menu items, and staff details.

## Features

- Modern, responsive design using Tailwind CSS
- Dynamic menu with category filtering
- Staff directory
- Contact form
- Interactive navigation
- Mobile-friendly layout

## Pages

- **Home**: Welcome page with featured menu items
- **Menu**: Complete menu with category filtering
- **About**: Restaurant information and staff profiles
- **Contact**: Contact form and location information

## Setup

1. Install dependencies:
   ```bash
   cd my-app
   npm install
   ```

2. Create a `.env` file in the my-app directory:
   ```
   REACT_APP_API_URL=your_api_url
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Requirements

- Node.js >= 18.0.0
- Backend API (from Assignment 1) running and accessible

## Deployment

This React app can be deployed to services like Vercel or Netlify. Make sure to:

1. Set the `REACT_APP_API_URL` environment variable to your deployed API URL
2. Configure build settings if needed
3. Set up any required redirects for React Router

## Technologies Used

- React
- React Router
- Axios
- Tailwind CSS
- Headless UI
- Hero Icons 
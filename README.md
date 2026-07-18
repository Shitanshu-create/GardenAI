# GardenAI

GardenAI is a full-stack web application designed to help users plan, grow, and care for plants more intelligently. The platform combines a modern React frontend with a Node.js/Express backend to provide garden planning tools, plant recommendations, indoor gardening guidance, and AI-powered assistance.

## Features

- Plant discovery and recommendations
- Indoor gardening and seasonal planning tools
- Crop and garden care insights
- AI-powered chat experience for plant-related questions
- User authentication and protected account features

## Tech Stack

- Frontend: React, Vite, React Router
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Styling: SCSS/CSS
- AI integrations: Google and Anthropic SDKs

## Project Structure

- src/ - React application and pages
- Server/ - Express backend, routes, controllers, and models
- public/ - Static assets

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- MongoDB instance

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd GardenAI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a .env file in the project root with your environment variables:
   ```env
   MONGO_URI=your_mongodb_connection_string
   jwtSecret=your_jwt_secret_key
   GOOGLE_GENAI_API_KEY=your_gemini_api_key
   ```

### Run the Application

Start the frontend:
```bash
npm run dev
```

Start the backend server:
```bash
node Server/server.js
```

The frontend will typically run on http://localhost:5173 and the backend on http://localhost:3000.

## Available Scripts

- npm run dev - Start the Vite development server
- npm run build - Create a production build
- npm run preview - Preview the production build locally
- node Server/server.js - Start the backend API server

## Contributing

Contributions are welcome. If you would like to improve the project, please open an issue or submit a pull request.

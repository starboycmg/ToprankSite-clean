# Complete Local Setup Guide for C-SUCCESS MULTISERVICE LTD Website

This guide provides detailed step-by-step instructions to download, install, and run this modern full-stack web application locally on your computer.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

### 1. Node.js (Required)
- **Version**: Node.js 18.x or higher (recommended: Node.js 20.x)
- **Download**: Visit [https://nodejs.org/](https://nodejs.org/)
- **Installation**: Download and run the installer for your operating system
- **Verify Installation**: Open terminal/command prompt and run:
  ```bash
  node --version
  npm --version
  ```

### 2. Git (Required)
- **Download**: Visit [https://git-scm.com/downloads](https://git-scm.com/downloads)
- **Installation**: Follow the installation instructions for your operating system
- **Verify Installation**: 
  ```bash
  git --version
  ```

### 3. Code Editor (Recommended)
- **Visual Studio Code**: [https://code.visualstudio.com/](https://code.visualstudio.com/)
- **Alternative options**: WebStorm, Sublime Text, or any text editor

## Step-by-Step Installation Process

### Step 1: Clone/Download the Project

#### Option A: Using Git (Recommended)
```bash
# Clone the repository
git clone [YOUR_REPOSITORY_URL]

# Navigate to the project directory
cd [PROJECT_DIRECTORY_NAME]
```

#### Option B: Download as ZIP
1. Download the project as a ZIP file
2. Extract the ZIP file to your desired location
3. Open terminal/command prompt and navigate to the extracted folder

### Step 2: Install Project Dependencies

Navigate to the project root directory and install all required dependencies:

```bash
# Install all dependencies and devDependencies
npm install
```

This command will install all the following dependencies:

#### Core Framework Dependencies
- **React 18.3.1**: Frontend framework for building user interfaces
- **TypeScript 5.6.3**: Adds static type checking to JavaScript
- **Express 4.21.2**: Backend web application framework for Node.js
- **Vite 5.4.19**: Modern build tool for faster development

#### UI and Styling Libraries
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **@radix-ui/react-***: Collection of accessible UI components including:
  - react-dialog, react-dropdown-menu, react-select, react-tabs
  - react-accordion, react-avatar, react-checkbox, react-switch
  - react-tooltip, react-progress, react-slider, and more
- **Lucide React 0.453.0**: Beautiful icon library
- **Framer Motion 11.13.1**: Animation library for React

#### State Management and Data Fetching
- **@tanstack/react-query 5.60.5**: Server state management with caching
- **React Hook Form 7.55.0**: Performant forms with minimal re-renders
- **Wouter 3.3.5**: Lightweight routing for React applications

#### Database and Validation
- **Drizzle ORM 0.39.1**: Type-safe database ORM
- **Drizzle Kit 0.30.4**: Database migration and schema management tool
- **Zod 3.24.2**: Runtime type validation
- **@neondatabase/serverless 0.10.4**: PostgreSQL database connection

#### Development Tools
- **TSX 4.19.1**: TypeScript execution engine
- **ESBuild 0.25.0**: Fast JavaScript bundler
- **Autoprefixer 10.4.20**: CSS vendor prefix automation

### Step 3: Environment Setup

#### Create Environment Variables (Optional)
If the project uses a database, create a `.env` file in the root directory:

```bash
# Create .env file
touch .env
```

Add the following content to `.env` (if database is needed):
```env
# Database Configuration (Optional - project uses in-memory storage by default)
DATABASE_URL=your_database_url_here

# Development Environment
NODE_ENV=development
```

**Note**: This project is configured to work with in-memory storage by default, so database setup is optional for basic functionality.

### Step 4: Run the Development Server

Start the development server with the following command:

```bash
# Start both frontend and backend servers
npm run dev
```

This command will:
- Start the Express backend server
- Start the Vite frontend development server
- Enable hot module replacement for real-time updates
- Serve the application on port 5000

### Step 5: Access the Application

Once the server is running, you can access the application:

- **Main Application**: Open your browser and go to `http://localhost:5000`
- **Development Server**: The Vite development server provides hot reloading

You should see the C-SUCCESS MULTISERVICE LTD website homepage with navigation for:
- Home
- Products (Toprank & Vanish insecticides)
- About
- Contact
- Distributors

## Project Structure Overview

```
project-root/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility libraries
│   │   └── assets/         # Static assets
│   └── index.html          # HTML template
├── server/                 # Backend Express application
│   ├── index.ts            # Server entry point
│   ├── routes.ts           # API routes
│   └── storage.ts          # Data storage interface
├── shared/                 # Shared TypeScript types and schemas
├── public/                 # Static files (robots.txt, sitemap.xml)
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Available Scripts

After installation, you can run these commands:

### Development
```bash
# Start development server (frontend + backend)
npm run dev
```

### Building for Production
```bash
# Build the application for production
npm run build
```

### Type Checking
```bash
# Run TypeScript type checking
npm run check
```

### Database Operations (Optional)
```bash
# Push database schema changes (if using database)
npm run db:push
```

### Production Server
```bash
# Start production server (after building)
npm run start
```

## Features Available After Setup

Once running locally, you'll have access to:

### Product Showcase
- **Toprank**: Primary insecticide product with detailed specifications
- **Vanish**: New product with enhanced features
- Product comparison and detailed information pages

### User Interactions
- **Contact Forms**: Customer inquiry system
- **Distributor Applications**: Business partnership applications
- **Responsive Design**: Mobile-first, works on all device sizes

### Technical Features
- **Dark/Light Mode**: Theme switching capability
- **Real-time Updates**: Hot module replacement during development
- **Type Safety**: Full TypeScript integration
- **Modern UI**: Accessible components with Radix UI
- **Performance**: Optimized with React Query caching

## Troubleshooting Common Issues

### Port Already in Use
If port 5000 is already in use:
```bash
# Kill process using port 5000 (macOS/Linux)
sudo lsof -ti:5000 | xargs kill -9

# On Windows
netstat -ano | findstr :5000
taskkill /PID [PID_NUMBER] /F
```

### Node Version Issues
If you encounter Node.js version conflicts:
```bash
# Check Node version
node --version

# Update Node.js or use Node Version Manager (nvm)
nvm install 20
nvm use 20
```

### Dependency Installation Problems
If npm install fails:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### TypeScript Errors
If you see TypeScript compilation errors:
```bash
# Run type checking
npm run check

# Most TypeScript errors will show specific file and line information
```

## Development Workflow

### Making Changes
1. **Frontend Changes**: Edit files in `client/src/` - changes will be hot-reloaded
2. **Backend Changes**: Edit files in `server/` - server will automatically restart
3. **Shared Types**: Edit `shared/schema.ts` for database and type definitions

### Adding New Dependencies
```bash
# Add runtime dependency
npm install [package-name]

# Add development dependency
npm install -D [package-name]
```

### Database Development (Optional)
If you want to use the database features:
1. Set up a PostgreSQL database
2. Add DATABASE_URL to your .env file
3. Run `npm run db:push` to sync the schema

## Production Deployment Preparation

To prepare for production deployment:

1. **Build the Application**:
   ```bash
   npm run build
   ```

2. **Test Production Build**:
   ```bash
   npm run start
   ```

3. **Environment Variables**: Ensure all required environment variables are set

4. **Database Setup**: Configure production database if needed

## Additional Resources

### Documentation
- **React**: [https://react.dev/](https://react.dev/)
- **TypeScript**: [https://www.typescriptlang.org/docs/](https://www.typescriptlang.org/docs/)
- **Tailwind CSS**: [https://tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Vite**: [https://vitejs.dev/guide/](https://vitejs.dev/guide/)

### Component Libraries
- **Radix UI**: [https://www.radix-ui.com/](https://www.radix-ui.com/)
- **Lucide Icons**: [https://lucide.dev/](https://lucide.dev/)

### State Management
- **TanStack Query**: [https://tanstack.com/query/latest](https://tanstack.com/query/latest)
- **React Hook Form**: [https://react-hook-form.com/](https://react-hook-form.com/)

### Database
- **Drizzle ORM**: [https://orm.drizzle.team/](https://orm.drizzle.team/)

## Support

If you encounter any issues during setup:

1. **Check the Console**: Look for error messages in your terminal
2. **Browser DevTools**: Check the browser console for frontend errors
3. **Dependencies**: Ensure all dependencies are properly installed
4. **Node Version**: Verify you're using Node.js 18+ or 20+
5. **Port Conflicts**: Make sure port 5000 is available

---

**Summary**: This guide covers everything needed to run the C-SUCCESS MULTISERVICE LTD website locally, from initial setup through development workflow. The application will be fully functional with in-memory storage and ready for further development or customization.
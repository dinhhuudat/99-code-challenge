# Currency Exchange Application

A modern, responsive currency exchange application built with React, TypeScript, and Vite. This application provides real-time currency conversion with a beautiful, animated user interface that supports multiple languages and themes.

## 🚀 Features

- **Currency Exchange**: Convert between 400+ cryptocurrencies and traditional currencies
- **Real-time Pricing**: Live currency rates with visual indicators
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between dark and light modes
- **Multi-language Support**: Available in multiple languages with i18n
- **Animated UI**: Smooth animations and transitions using Framer Motion
- **Form Validation**: Robust form validation with Zod schema
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Component Library**: Comprehensive Storybook documentation
- **Testing**: Unit and integration tests with Vitest

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Hook Form** - Form state management
- **Zod** - Schema validation

### UI Components
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Class Variance Authority** - Component variant management
- **Tailwind Merge** - Conditional class merging

### Internationalization
- **i18next** - Internationalization framework
- **react-i18next** - React bindings for i18next
- **i18next-browser-languagedetector** - Language detection

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting
- **Storybook** - Component documentation and testing
- **Vitest** - Unit testing framework
- **Testing Library** - React component testing
- **Playwright** - End-to-end testing

### Build & Deployment
- **Docker** - Containerization
- **Nginx** - Production web server
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Docker (optional, for containerized deployment)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Problem2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🐳 Docker Setup

### Development with Docker

1. **Build and run the development container**
   ```bash
   docker-compose up app-dev
   ```

2. **Access the application**
   Navigate to `http://localhost:5173`

The development container includes:
- Hot reload functionality
- Volume mounting for live code changes
- Node.js 18 Alpine base image

### Production with Docker

1. **Build and run the production container**
   ```bash
   docker-compose up app-prod
   ```

2. **Access the application**
   Navigate to `http://localhost:80`

The production container includes:
- Optimized build with Vite
- Nginx web server
- Gzip compression
- Security headers
- Static asset caching

### Manual Docker Commands

**Development:**
```bash
# Build development image
docker build -f Dockerfile.dev -t currency-exchange-dev .

# Run development container
docker run -p 5173:5173 -v $(pwd):/app -v /app/node_modules currency-exchange-dev
```

**Production:**
```bash
# Build production image
docker build -t currency-exchange-prod .

# Run production container
docker run -p 80:80 currency-exchange-prod
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 5173 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint code analysis |
| `npm run test` | Run tests in watch mode |
| `npm run test:ui` | Run tests with UI interface |
| `npm run test:run` | Run tests once |
| `npm run storybook` | Start Storybook on port 6006 |
| `npm run build-storybook` | Build Storybook for production |

## 🏗️ Project Structure

```
Problem2/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── atoms/         # Basic UI components
│   │   ├── molecules/     # Composite components
│   │   ├── organisms/     # Complex components
│   │   └── ui/           # Utility components
│   ├── contexts/          # React contexts
│   ├── data/             # Static data and constants
│   ├── i18n/             # Internationalization
│   ├── lib/              # Utility libraries
│   ├── stories/          # Storybook stories
│   ├── test/             # Test utilities
│   └── utils/            # Helper functions
├── .storybook/            # Storybook configuration
├── docker-compose.yml     # Docker services
├── Dockerfile            # Production Docker image
├── Dockerfile.dev        # Development Docker image
├── nginx.conf            # Nginx configuration
└── package.json          # Dependencies and scripts
```

## 🧪 Testing

### Unit Tests
```bash
# Run tests in watch mode
npm run test

# Run tests once
npm run test:run

# Run tests with UI
npm run test:ui
```

### Storybook
```bash
# Start Storybook
npm run storybook

# Build Storybook
npm run build-storybook
```

Storybook provides:
- Component documentation
- Interactive component playground
- Accessibility testing
- Visual regression testing
- Design system documentation

## 🌍 Internationalization

The application supports multiple languages:
- English (default)
- Additional languages can be added in `src/i18n/`

Language detection is automatic based on browser settings, with manual override available.

## 🎨 Theming

The application includes:
- **Light Theme**: Clean, modern light interface
- **Dark Theme**: Eye-friendly dark interface
- **System Theme**: Automatically matches system preference

Themes are managed through React Context and persist across sessions.

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
# Add any environment-specific variables here
VITE_API_URL=your_api_url
```

### Tailwind Configuration
Customize the design system in `tailwind.config.js`:
- Colors
- Typography
- Spacing
- Breakpoints
- Animations

## 🚀 Deployment

### Production Build
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Docker Production Deployment
```bash
# Build production image
docker build -t currency-exchange .

# Run production container
docker run -p 80:80 currency-exchange
```

### Static Hosting
The built application can be deployed to any static hosting service:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new features
- Update Storybook documentation
- Follow the existing code style
- Ensure accessibility compliance

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

**Docker build fails:**
```bash
# Clean Docker cache
docker system prune -a
```

**Dependencies issues:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Performance Optimization
- Use React.memo for expensive components
- Implement code splitting with React.lazy
- Optimize images and assets
- Use Lighthouse for performance auditing

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review Storybook components

---

**Built with ❤️ using modern web technologies**
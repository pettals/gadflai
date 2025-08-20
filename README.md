# Gadflai Marketing Dashboard

A modern, responsive marketing dashboard built with Next.js 14, TypeScript, and Tailwind CSS. This frontend application provides tools for template management, automation rule building, and analytics visualization.

## 🚀 Features

- **Template Manager**: Upload, version, and preview ad templates
- **Rule Builder**: Create automation rules with YAML validation
- **Analytics Dashboard**: View performance metrics and insights
- **Accessibility**: WCAG AA compliant with full keyboard navigation
- **Responsive Design**: Modern UI built with shadcn/ui components

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Testing**: Jest + React Testing Library
- **E2E Testing**: Playwright
- **Code Quality**: ESLint + Prettier

## 📁 Project Structure

```
src/
├── app/                    # App Router pages
│   ├── layout.tsx         # Root layout with sidebar
│   ├── page.tsx           # Dashboard home
│   ├── templates/         # Template management
│   ├── rules/             # Rule builder
│   └── analytics/         # Analytics dashboard
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── icons/            # Icon components
│   ├── Sidebar.tsx       # Navigation sidebar
│   └── TopBar.tsx        # Top navigation bar
├── lib/                  # Utilities and configurations
└── __tests__/           # Unit tests
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 20.x or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gadflai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate coverage report |
| `npm run type-check` | TypeScript type checking |

## 🧪 Testing

### Unit Tests
```bash
npm run test              # Run all tests
npm run test:watch        # Watch mode
npm run test:coverage     # With coverage
```

### E2E Tests
```bash
npx playwright test       # Run Playwright tests
```

## 🎨 Component Development

### Adding New Components

1. Create component in `src/components/`
2. Add corresponding test in `src/__tests__/`
3. Export from component directory if needed

### Using shadcn/ui Components

```bash
npx shadcn@latest add [component-name]
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` for local development:

```env
# API Base URL (when backend is ready)
NEXT_PUBLIC_API_URL=http://localhost:8000

# Other environment variables...
```

### Tailwind CSS

Configuration in `tailwind.config.ts` includes:
- Custom color scheme
- Typography settings
- Component variants
- Animation utilities

## 📈 Performance

- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Dynamic imports for heavy components
- **Memoization**: React.memo for expensive components
- **Image Optimization**: Next.js Image component

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: ARIA labels and semantic HTML
- **Color Contrast**: WCAG AA compliant
- **Focus Management**: Visible focus indicators

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm run start
```

### CI/CD Pipeline

GitHub Actions workflow (`.github/workflows/ci.yml`):
- Runs on push to main/develop
- Type checking
- Linting
- Testing
- Build verification

## 📝 Development Guidelines

### Code Style

- Use TypeScript strict mode
- Follow ESLint + Prettier configuration
- Prefer functional components with hooks
- Use descriptive variable and function names

### Git Workflow

1. Create feature branch from `develop`
2. Make changes with descriptive commits
3. Run tests and linting locally
4. Create pull request to `develop`
5. Merge to `main` for releases

### Component Guidelines

- Use TypeScript interfaces for props
- Include accessibility attributes
- Add unit tests for new components
- Document complex logic with comments

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For questions or issues:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include steps to reproduce for bugs

---

Built with ❤️ for efficient marketing campaign management.
# Taoke

A modern Next.js 13+ application built with App Router, TypeScript, Tailwind CSS, and glassmorphism design inspired by Apple aesthetics.

## 🚀 Features

- **Next.js 13+ App Router**: Latest React Server Components architecture
- **TypeScript**: Full type safety and excellent developer experience
- **Tailwind CSS**: Utility-first CSS with custom design tokens
- **Glassmorphism Design**: Beautiful glass effects with backdrop blur and transparency
- **Apple-Inspired Theme**: Neutral grays, soft gradients, and elegant aesthetics
- **ESLint & Prettier**: Consistent code formatting and linting
- **Smooth Scrolling**: Enhanced user experience with smooth scroll behavior

## 📦 Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

## 🛠️ Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd taoke
```

2. Install dependencies:

```bash
npm install
```

## 🏃 Available Scripts

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Production Build

Build the application for production:

```bash
npm run build
```

### Start Production Server

After building, start the production server:

```bash
npm start
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

### Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

### Formatting

Format code with Prettier:

```bash
npm run format
```

## 🎨 Design System

### Color Palette

The project uses an Apple-inspired color palette with neutral grays and soft accent colors:

- **Glass Colors**: Neutral grays from 50 to 900
- **Accent Colors**: Blue, Purple, Pink, Orange, Green

### Glassmorphism Utilities

Custom CSS classes for glassmorphism effects:

- `.glass` - Standard glass effect with medium blur
- `.glass-dark` - Dark glass effect for dark backgrounds
- `.glass-strong` - Strong glass effect with more opacity
- `.glass-subtle` - Subtle glass effect with light blur

### CSS Variables

Available CSS variables in `:root`:

```css
--glass-bg: rgba(255, 255, 255, 0.7)
--glass-bg-dark: rgba(0, 0, 0, 0.3)
--glass-border: rgba(255, 255, 255, 0.18)
--glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07)
--content-padding: 2rem
--section-spacing: 4rem
--foreground: #171717
--background: #fafafa
```

## 📁 Project Structure

```
taoke/
├── src/
│   └── app/
│       ├── layout.tsx       # Root layout with fonts and metadata
│       ├── page.tsx         # Home page
│       └── globals.css      # Global styles and glassmorphism utilities
├── public/                  # Static assets
├── .eslintrc.json          # ESLint configuration
├── .prettierrc             # Prettier configuration
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies and scripts
```

## 🔧 Configuration

### Tailwind CSS

The Tailwind configuration extends the default theme with:

- Custom color palette (glass colors and accent colors)
- Glassmorphism utilities (backdrop blur, shadows)
- Custom animations (fade-in, slide-up)
- Extended spacing and border utilities

### TypeScript

Strict mode is enabled with path aliases configured:

- `@/*` maps to `./src/*`

### Fonts

The project uses Inter font from Google Fonts via `next/font` for optimal performance.

## 📝 Development Guidelines

1. **Component Structure**: Place reusable components in `src/components/`
2. **Styling**: Use Tailwind utility classes and custom glassmorphism utilities
3. **Type Safety**: Ensure all components and functions are properly typed
4. **Code Quality**: Run `npm run lint` and `npm run type-check` before committing
5. **Formatting**: Use `npm run format` to maintain consistent code style

## 🌐 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build

Alternatively, you can deploy to any platform that supports Node.js:

```bash
npm run build
npm start
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

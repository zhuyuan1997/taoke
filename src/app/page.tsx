export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-glass-50 via-glass-100 to-glass-200">
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="glass max-w-2xl rounded-3xl p-8 sm:p-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-glass-900 sm:text-5xl mb-4">Welcome to Taoke</h1>
          <p className="text-lg text-glass-600 mb-8">
            A modern Next.js 13+ application with App Router, TypeScript, and glassmorphism design
            inspired by Apple aesthetics.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 mb-8">
            <div className="glass-subtle rounded-xl p-6 hover:glass-strong transition-all duration-300">
              <h3 className="font-semibold text-glass-900 mb-2">🎨 Glassmorphism</h3>
              <p className="text-sm text-glass-600">
                Beautiful glass effects with backdrop blur and transparency
              </p>
            </div>

            <div className="glass-subtle rounded-xl p-6 hover:glass-strong transition-all duration-300">
              <h3 className="font-semibold text-glass-900 mb-2">⚡ App Router</h3>
              <p className="text-sm text-glass-600">
                Next.js 13+ with the latest App Router architecture
              </p>
            </div>

            <div className="glass-subtle rounded-xl p-6 hover:glass-strong transition-all duration-300">
              <h3 className="font-semibold text-glass-900 mb-2">🔷 TypeScript</h3>
              <p className="text-sm text-glass-600">
                Full type safety and excellent developer experience
              </p>
            </div>

            <div className="glass-subtle rounded-xl p-6 hover:glass-strong transition-all duration-300">
              <h3 className="font-semibold text-glass-900 mb-2">🎯 Tailwind CSS</h3>
              <p className="text-sm text-glass-600">Utility-first CSS with custom design tokens</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-dark text-white px-6 py-3 rounded-full font-medium hover:bg-accent-blue transition-colors duration-200"
            >
              Read the Docs
            </a>
            <button className="glass-subtle px-6 py-3 rounded-full font-medium text-glass-900 hover:glass-strong transition-all duration-200">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

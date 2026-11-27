import Image from "next/image";

// Troque pelos seus links reais
const PROJECTS_URL = "https://github.com/seu-usuario?tab=repositories";
const FACEBOOK_URL = "https://facebook.com/seu-usuario";
const INSTAGRAM_URL = "https://instagram.com/seu-usuario";
const GITHUB_URL = "https://github.com/seu-usuario";

const glass = "bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-5 shadow-lg";
const button = "inline-block bg-white/20 hover:bg-white/30 rounded-lg px-4 py-2 mt-4 transition-colors";
const icon = "w-7 h-7 fill-gray-300 hover:fill-white hover:scale-110 transition";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white scroll-smooth">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
        <div className="flex justify-between items-center px-8 py-3">
          <a href="#home" className="font-black text-xl">Desenvolvedor</a>
          <nav className="flex gap-6 text-gray-300">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#portfolio" className="hover:text-white">Portfólio</a>
          </nav>
        </div>
      </header>

      {/* Home */}
      <section
        id="home"
        className="min-h-[calc(100vh-56px)] grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8 px-8 py-10 max-w-7xl mx-auto"
      >
        <div className={`${glass} lg:justify-self-end max-w-xs`}>
          <h1 className="font-bold text-3xl">Mário Eduardo</h1>
          <p className="font-bold text-3xl">Desenvolvedor WEB</p>
          <p className="text-sm text-gray-300 mt-2">JS, REACT, NEXT.JS</p>
        </div>

        <div className="relative w-[280px] h-[380px] sm:w-[340px] sm:h-[460px] mx-auto">
          <Image
            src="/assets/eu.png"
            alt="Minha foto"
            fill
            priority
            className="object-cover rounded-2xl"
          />
        </div>

        <div className="flex flex-col gap-6 max-w-xs lg:justify-self-start">
          <div className={glass}>
            <h2 className="font-bold text-xl mb-2">Sobre mim</h2>
            <p className="text-sm text-gray-200">
              Desde criança sempre gostei muito de tecnologia e de tentar entender como os
              sistemas funcionavam, desmontando e montando as coisas.
            </p>
            <a href="#about" className={button}>Sobre</a>
          </div>

          <div className={glass}>
            <h2 className="font-bold text-xl mb-2">Meu Trabalho</h2>
            <p className="text-sm text-gray-200">
              Tenho alguns projetos pessoais feitos com JS, dá uma olhada:
            </p>
            <a href={PROJECTS_URL} target="_blank" rel="noopener noreferrer" className={button}>
              Projetos ↗
            </a>
          </div>

          <div className={glass}>
            <h2 className="font-bold text-xl mb-3">Me siga:</h2>
            <div className="flex gap-4">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" className={icon}>
                  <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z" />
                </svg>
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" className={icon}>
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
                </svg>
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 24 24" className={icon}>
                  <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-3xl mx-auto px-8 py-20 scroll-mt-16">
        <div className={glass}>
          <h2 className="font-bold text-3xl mb-4">Sobre mim</h2>
          <p className="text-gray-200">
            Desde criança sempre gostei muito de tecnologia e de tentar entender como os
            sistemas funcionavam, desmontando e montando as coisas. Seguindo esse caminho, me
            encontrei na programação, e neste portfólio vou mostrar um pouco do que aprendi e
            sei fazer até aqui.
          </p>
        </div>
      </section>

      {/* Portfólio */}
      <section id="portfolio" className="max-w-5xl mx-auto px-8 py-20 scroll-mt-16">
        <h2 className="font-bold text-3xl mb-8">Portfólio</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <a href="https://github.com/seu-usuario/projeto-1" target="_blank" rel="noopener noreferrer" className={`${glass} hover:bg-white/20 transition-colors`}>
            <h3 className="font-bold text-xl mb-2">Projeto 1 ↗</h3>
            <p className="text-sm text-gray-300">Descrição curta do projeto.</p>
          </a>
          <a href="https://github.com/seu-usuario/projeto-2" target="_blank" rel="noopener noreferrer" className={`${glass} hover:bg-white/20 transition-colors`}>
            <h3 className="font-bold text-xl mb-2">Projeto 2 ↗</h3>
            <p className="text-sm text-gray-300">Descrição curta do projeto.</p>
          </a>
          <a href="https://github.com/seu-usuario/projeto-3" target="_blank" rel="noopener noreferrer" className={`${glass} hover:bg-white/20 transition-colors`}>
            <h3 className="font-bold text-xl mb-2">Projeto 3 ↗</h3>
            <p className="text-sm text-gray-300">Descrição curta do projeto.</p>
          </a>
        </div>
      </section>
    </main>
  );
}

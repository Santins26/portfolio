import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";

// Troque pelos seus links reais
const PROJECTS_URL = "https://github.com/seu-usuario?tab=repositories";

const socials = [
  { href: "https://facebook.com/seu-usuario", label: "Facebook", icon: FaFacebook },
  { href: "https://instagram.com/seu-usuario", label: "Instagram", icon: FaInstagram },
  { href: "https://github.com/seu-usuario", label: "GitHub", icon: FaGithub },
  { href: "https://linkedin.com/in/seu-usuario", label: "LinkedIn", icon: FaLinkedin },
];

// Estilo "vidro" reutilizado nas caixas de texto
const glass = "bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-5 shadow-lg";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="min-h-[calc(100vh-56px)] grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8 px-8 py-10 max-w-7xl mx-auto">
        {/* Esquerda: nome */}
        <div className={`${glass} lg:justify-self-end max-w-xs`}>
          <h1 className="font-bold text-3xl">Mário Eduardo</h1>
          <p className="font-bold text-3xl">Desenvolvedor WEB</p>
          <p className="text-sm text-gray-300 mt-2">JS, REACT, NEXT.JS</p>
        </div>

        {/* Centro: foto */}
        <div className="relative w-[280px] h-[380px] sm:w-[340px] sm:h-[460px] mx-auto">
          <Image
            src="/assets/eu.png"
            alt="Minha foto"
            fill
            priority
            sizes="(max-width: 640px) 280px, 340px"
            className="object-cover rounded-2xl"
          />
        </div>

        {/* Direita: cards */}
        <div className="flex flex-col gap-6 max-w-xs lg:justify-self-start">
          <div className={glass}>
            <h2 className="font-bold text-xl mb-2">Sobre mim</h2>
            <p className="text-sm text-gray-200">
              Desde criança sempre gostei muito de tecnologia e de tentar entender como os
              sistemas funcionavam, desmontando e montando as coisas.
              <br />
              Seguindo esse caminho, me encontrei na programação, e neste portfólio vou mostrar
              um pouco do que aprendi e sei fazer até aqui.
            </p>
            <Link
              href="/about"
              className="inline-block bg-white/20 hover:bg-white/30 rounded-lg px-4 py-2 mt-4 transition-colors"
            >
              Sobre
            </Link>
          </div>

          <div className={glass}>
            <h2 className="font-bold text-xl mb-2">Meu Trabalho</h2>
            <p className="text-sm text-gray-200">
              Tenho alguns projetos pessoais feitos com JS, dá uma olhada:
            </p>
            <a
              href={PROJECTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white/20 hover:bg-white/30 rounded-lg px-4 py-2 mt-4 transition-colors"
            >
              Projetos ↗
            </a>
          </div>

          <div className={glass}>
            <h2 className="font-bold text-xl mb-3">Me siga:</h2>
            <div className="flex gap-4">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-2xl text-gray-300 hover:text-white hover:scale-110 transition"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

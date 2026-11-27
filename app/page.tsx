
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="bg-black flex justify-between px-8 py-3">
        <h1 className="font-black text-xl">Desenvolvedor</h1>

        <nav className="flex gap-4">
          <button className="text-white hover:text-gray-600 cursor-pointer">Home</button>
          <button className="text-white hover:text-gray-600 cursor-pointer">About</button>
          <button className="text-white hover:text-gray-600 cursor-pointer">Portfólio</button>
        </nav>
      </div>

      
<div className="min-h-[calc(100vh-56px)] flex justify-center items-end">

  <div className="relative w-300 h-300">

    <img
      src="/assets/eu.png"
      alt="Minha foto"
      className="w-full h-full object-cover"
    />

    <div className="absolute top-[100px] left-[-150px] text-white w-[320px] bg-black/60 p-2">
  <h1 className="font-bold text-3xl">
    Mário Eduardo
  </h1>

  <p className="font-bold text-3xl">
    Desenvolvedor WEB
  </p>

  <p className="text-sm">
    JS, REACT, NEXT.JS
  </p>
</div>

<div className="absolute top-[30px] right-[-200px] text-white w-[300px] bg-black/60 p-2">
  <h1 className="font-bold text-xl mb-2">
    Sobre mim
  </h1>

  <p className="text-sm">
    Desde que eu era criança, sempre gostei muito de tecnologia, gostava de tentar entender como aqueles sistemas funcionavam, através de desmontar e montar. <br/>
    Seguindo esse caminho no qual eu gostava, foi então onde me encontrei na programção, e através desse portfólio, irei demonstrar um pouco do que aprendi e sei fazer até aki.
  </p>

  <button className="bg-gray-600 p-2 mt-4 hover:text-gray-900 cursor-pointer">Sobre</button>
</div>

<div className="absolute top-[400px] right-[-200px] text-white w-[300px] bg-black/60 p-2">
  <h1 className="font-bold text-xl mb-2">
    Meu Trabalho
  </h1>

  <p className="text-sm">
    Possuo alguns projetos pessoais feitos com JS, da uma olhada:
  </p>

  <button className="bg-gray-600 p-2 mt-4 hover:text-gray-900 cursor-pointer">Projetos</button>
</div>

<div className="absolute top-[700px] right-[10px] text-white bg-black/60 p-2">
  <h1 className="font-bold text-xl">
    Me siga:
  </h1>
</div>

  </div>

</div>

    </main>
  );
}



'use client'

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const headerOptions = [
  { text: "Início", href: "#inicio" },
  { text: "Descrição", href: "#descricao" },
  { text: "Perfil", href: "#perfil" },
  { text: "Disciplinas", href: "#disciplinas" },
]

export default function Home() {

  const [vh, setVh] = useState("100vh");
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const updateVh = () => setVh(`${window.innerHeight}px`);
    updateVh();
    window.addEventListener("resize", updateVh);

    return () => window.removeEventListener("resize", updateVh);
  }, [])

  function handleMenu() {
    setShowMenu(!showMenu);
  }

  return (
    <main style={{ height: vh }} className="w-full bg-zinc-900">
      <header className="absolute w-full h-20 lg:h-30 top-0 left-0 flex justify-between items-center px-6 lg:px-10">
        <div className="w-10 lg:w-20">
          <Image src={'/images/logo-ads-black.png'} alt="logo-ads-ifma" width={100} height={100} className="w-full invert" />
        </div>
        <nav className="w-full h-full hidden lg:flex">
          <ul className="w-full h-full flex justify-end items-center gap-4 lg:gap-10">
            {headerOptions.map((option, index) => (
              <li key={index}><Link href={option.href} className="text-zinc-100 text-sm cursor-pointer">{option.text}</Link></li>
            ))}
          </ul>
        </nav>
        <button onClick={handleMenu} className="flex w-full justify-end lg:hidden"><Menu size={20} className="text-zinc-100 font-bold" /></button>
        <nav style={{ height: vh }} className={`${showMenu ? "block" : "hidden"} lg:hidden w-1/3 absolute top-0 right-0 bg-zinc-800`}>
          <ul className="w-full h-full flex flex-col items-end gap-10 py-4 px-2">
            {headerOptions.map((option, index) => (
              <li key={index}><Link href={option.href} className="text-zinc-100 text-sm cursor-pointer">{option.text}</Link></li>
            ))}
          </ul>
        </nav>
        <div style={{height: vh}} onClick={handleMenu} className={`w-full absolute top-0 left-0 ${showMenu ? "block" : "hidden"} bg-zinc-900/20 z-10`}></div>
      </header>

      <section style={{ height: vh }} id="inicio" className="w-full"></section>
      <section style={{ height: vh }} id="inicio" className="w-full bg-zinc-700"></section>
    </main>
  );
}

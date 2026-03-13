'use client'

import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowBigUp, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const headerOptions = [
  { text: "Início", href: "#inicio" },
  { text: "Descrição", href: "#descricao" },
  { text: "Perfil", href: "#perfil" },
  { text: "Disciplinas", href: "#disciplinas" },
]

const alunos = [
  "Nícolas Lima De Araújo",
  "Keliane Bandeira Barbosa",
  "Ihorrana Morais Cardoso",
  "Daniel Oliveira Carvalho",
  "Júlia Êmily Araújo Carvalho",
  "Thiago Silva Costa",
  "Ruan Carlos Carvalho Gama",
  "José Fabrício Bento Alvarenga Guajajara",
  "Cristiano Caragiu Viana Guajajara Júnior",
  "Evandro Lucas Cunha Lima",
  "Felipe Da Costa Mota",
  "Paulo Alves Dos Reis Neto",
  "Luis Davi Santos Paz",
  "Carlos Eduardo Santos Reis",
  "Renan Cardoso Da Rocha",
  "Vitor Sâmile Silva Santos",
  "Lucas Almeida Da Silva",
  "Maria De Jesus Lima Silva",
  "Paulo André Ferreira Da Silva",
  "Ricardo Alves Silva",
  "Kauã De Oliveira Sosa",
  "Luan Lucas Oliveira Sousa",
  "Luis Felype Monteiro Da Silva Sousa",
  "Thaisa Venancio De Sousa",
  "Denilson Silva De Vasconcelos",
  "João Gabriel Castro Silva"
]

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, ScrollSmoother)

export default function Home() {

  const [vh, setVh] = useState("100vh");
  const [showMenu, setShowMenu] = useState(false);

  /* Referências de Elementos para GSAP */
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLUListElement | null>(null)
  const headerRef = useRef<HTMLElement | null>(null)
  const topButtonRef = useRef<HTMLAnchorElement | null>(null)

  const alunosOrdenados = alunos.sort((a, b) =>
    a.localeCompare(b, "pt-BR")
  )

  useLayoutEffect(() => {

    const ctx = gsap.context(() => {

      ScrollSmoother.create({
        smooth: 2,
        effects: true,
        normalizeScroll: true
      });

      if (panelRef.current) {
        gsap.set(panelRef.current, { xPercent: 100 })
      }

      if (!headerRef.current || !topButtonRef.current) return

      gsap.set(topButtonRef.current, {
        opacity: 0,
        y: 50,
        pointerEvents: "none"
      })

      ScrollTrigger.create({
        trigger: headerRef.current,
        start: "bottom top",

        onEnter: () => {
          gsap.to(topButtonRef.current, {
            opacity: 1,
            y: 0,
            pointerEvents: "auto",
            duration: 0.4,
            ease: "power3.out"
          })
        },

        onLeaveBack: () => {
          gsap.to(topButtonRef.current, {
            opacity: 0,
            y: 50,
            pointerEvents: "none",
            duration: 0.3
          })
        }
      })

    }, containerRef)

    return () => ctx.revert()

  }, [])

  const openMenu = () => {
    if (panelRef.current) {
      gsap.to(panelRef.current, {
        xPercent: 0,
        duration: 0.5,
        ease: "power3.out",
      })
    }
  }

  const closeMenu = () => {
    if (panelRef.current) {
      gsap.to(panelRef.current, {
        xPercent: 100,
        duration: 0.5,
        ease: "power3.inOut",
      })
    }
  }

  useEffect(() => {
    if (showMenu) {
      openMenu()
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
      closeMenu()
    }
  }, [showMenu])

  useEffect(() => {
    const updateVh = () => setVh(`${window.innerHeight}px`);
    updateVh();
    window.addEventListener("resize", updateVh);

    return () => window.removeEventListener("resize", updateVh);
  }, [])

  function handleMenu() {
    console.log(showMenu)
    setShowMenu(prev => !prev)
  }

  return (
    <main ref={containerRef} id="smooth-wrapper">
      <div id="smooth-content" className="w-full bg-zinc-950 font-inter">
        <header ref={headerRef} id="header" className="absolute w-full h-20 lg:h-30 top-0 left-0 flex justify-between items-center px-6 lg:px-10">
          <div className="w-10 lg:w-20">
            <Image src={'/images/logo-ads-white.png'} alt="logo-ads-ifma" width={100} height={100} className="w-full" />
          </div>
          <nav className="w-full h-full hidden lg:flex">
            <ul className="w-full h-full flex justify-end items-center gap-4 lg:gap-12">
              {headerOptions.map((option, index) => (
                <li key={index} className="text-zinc-100 hover:scale-110 transition-all cursor-pointer"><Link href={option.href} onClick={(e) => {
                  e.preventDefault()

                  gsap.to(window, {
                    scrollTo: { y: option.href },
                    duration: 0.5,
                    ease: "power3.out"
                  })
                }}>{option.text}</Link></li>
              ))}
            </ul>
          </nav>
          <button onClick={handleMenu} className="flex w-full justify-end lg:hidden"><Menu size={20} className="text-zinc-100 font-bold" /></button>

          {/* Menu Mobile */}
          <nav
            ref={menuRef}
            className={`lg:hidden fixed inset-0 z-50 flex justify-end ${showMenu ? "pointer-events-auto" : "pointer-events-none"}`}
          >

            {/* Overlay */}
            <div
              onClick={handleMenu}
              className={`fixed inset-0 bg-zinc-900/20 backdrop-blur-[3px] transition-opacity duration-300 ${showMenu ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
            />

            {/* Painel */}
            <ul
              ref={panelRef}
              className="w-64 h-full flex flex-col items-end gap-10 py-4 pr-4 bg-zinc-800 relative z-10"
            >
              {headerOptions.map((option, index) => (
                <li key={index}>
                  <Link
                    href={option.href}
                    onClick={() => setShowMenu(false)}
                    className="text-zinc-100 text-sm"
                  >
                    {option.text}
                  </Link>
                </li>
              ))}
            </ul>

          </nav>
        </header>

        <section style={{ height: vh }} id="inicio" className="w-full flex flex-col lg:flex-row justify-center lg:justify-between items-center px-4 gap-10 lg:gap-1 lg:px-20">

          <div className="w-full lg:w-200 flex flex-col gap-4">
            <h1 className="text-3xl lg:text-6xl/20 text-zinc-100 text-center lg:text-left font-bold">Conheça a turma de ADS do IFMA Grajaú!</h1>
            <p className="text-sm lg:text-[18px] font-light text-zinc-100/80 text-center lg:text-left">Conheça um pouco mais sobre a primeira turma do curso de Análise e Desenvolvimento de Sistemas do IFMA Grajaú.</p>
          </div>

          <div className="w-3/5 lg:w-1/5">
            <Image src={'/images/turma-ads.jpeg'} alt="foto-alunos-ifma-ads" width={200} height={200} className="w-full rounded-xl shadow-lg shadow-zinc-50/40 ring-3 ring-zinc-100" />
          </div>



        </section>

        <section id="descricao" className="relative w-full bg-zinc-700 pt-30 pb-8 px-4 lg:px-10">

          <h1 className="text-2xl lg:text-3xl font-bold text-zinc-100">Descrição da Turma</h1>

          <p className="mt-8 text-zinc-100/80 text-justify">A turma ingressante do segundo semestre de 2025 do Instituto Federal do Maranhão — Instituto Federal do Maranhão, campus IFMA Campus Grajaú — representa um marco histórico para a instituição e para a região. Formada no período em que o campus iniciava sua oferta de cursos de graduação, esta turma tornou-se a primeira geração de estudantes do curso, participando diretamente do início de uma nova etapa na trajetória acadêmica do campus.</p>

          <p className="mt-6 text-zinc-100/80 text-justify">Mais do que alunos, os integrantes dessa turma assumiram o papel de pioneiros, contribuindo para a construção da identidade do curso e abrindo caminhos para as futuras gerações de estudantes que ingressarão na instituição. Ao iniciarem sua jornada acadêmica em um momento de expansão e consolidação do ensino superior no campus, esses estudantes passaram a fazer parte de um capítulo fundamental da história do IFMA em Grajaú.</p>

          <p className="mt-6 text-zinc-100/80 text-justify">A Turma é composta pelos seguintes alunos: </p>
          <ul className="mt-2 ml-4 text-zinc-100/80 text-justify list-disc">
            {alunosOrdenados.map((aluno, index) => {
              return (
                <li key={index}>{aluno}</li>
              )
            })}
          </ul>

          <p className="mt-6 text-zinc-100/80 text-justify">Cada estudante traz consigo histórias, origens e sonhos diferentes, mas todos compartilham o mesmo propósito: construir conhecimento, transformar suas trajetórias e contribuir para o desenvolvimento da sociedade por meio da educação pública, gratuita e de qualidade.</p>

          <p className="mt-6 text-zinc-100/80 text-justify">Assim, essa turma não representa apenas o início de um curso, mas também o nascimento de uma tradição acadêmica, marcada pelo compromisso com o aprendizado, a colaboração e a construção coletiva do futuro.</p>

          <div className="absolute top-0 left-0 w-full h-20 lg:h-30 bg-linear-to-t from-zinc-700/0 to-zinc-950 z-20" />
        </section>

        <section style={{ height: vh }} id="perfil" className="relative w-full">
          <div className="absolute top-0 left-0 w-full h-20 lg:h-30 bg-linear-to-t from-zinc-700/0 to-zinc-700 z-20" />
        </section>

      </div>
      {/* Botão de auxílio */}
      <Link
        ref={topButtonRef}
        href="#header"
        onClick={(e) => {
          e.preventDefault()

          gsap.to(window, {
            scrollTo: "#header",
            duration: 1,
            ease: "power3.out"
          })
        }}
        className="w-12 h-12 bg-zinc-100 rounded-full fixed bottom-6 right-6 flex justify-center items-center z-50 shadow-sm shadow-zinc-900/60"
      >
        <ArrowBigUp className="w-6 h-6" />
      </Link>
    </main>
  );
}

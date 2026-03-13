'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from "@/components/ui/table";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowBigUp, Copyright, Menu } from "lucide-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons'
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const headerOptions = [
  { text: "Início", href: "#inicio" },
  { text: "Descrição", href: "#descricao" },
  { text: "Perfil", href: "#perfil" },
  { text: "Disciplinas", href: "#disciplinas" },
]

const semestres = [
  {
    "periodo": 1,
    "disciplinas": [
      {
        "nome": "Algoritmos e Lógica de programação",
        "componente": "SUP.08027",
        "carga_horaria": 80
      },
      {
        "nome": "Inglês Instrumental",
        "componente": "SUP.08029",
        "carga_horaria": 40
      },
      {
        "nome": "Introdução a Administração",
        "componente": "SUP.08023",
        "carga_horaria": 40
      },
      {
        "nome": "Introdução à Computação",
        "componente": "SUP.08026",
        "carga_horaria": 60
      },
      {
        "nome": "Linguagens de Programação",
        "componente": "SUP.08028",
        "carga_horaria": 80
      },
      {
        "nome": "Metodologia Científica",
        "componente": "SUP.08025",
        "carga_horaria": 40
      },
      {
        "nome": "Sistemas Operacionais",
        "componente": "SUP.08030",
        "carga_horaria": 80
      }
    ]
  },
  {
    "periodo": 2,
    "disciplinas": [
      {
        "nome": "Atividade Específica de Extensão I",
        "componente": "SUP.08031",
        "carga_horaria": 80
      },
      {
        "nome": "Empreendedorismo",
        "componente": "SUP.08042",
        "carga_horaria": 40
      },
      {
        "nome": "Engenharia de Software",
        "componente": "SUP.08037",
        "carga_horaria": 80
      },
      {
        "nome": "Estrutura de Dados",
        "componente": "SUP.08032",
        "carga_horaria": 80
      },
      {
        "nome": "Programação Orientada a Objetos",
        "componente": "SUP.08043",
        "carga_horaria": 80
      },
      {
        "nome": "Programação Web I",
        "componente": "SUP.08040",
        "carga_horaria": 80
      },
      {
        "nome": "Sociedade, Ciência e Tecnologia",
        "componente": "SUP.08046",
        "carga_horaria": 40
      }
    ]
  }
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

const footerOptions = [
  {text: "Início", url: "#header"},
  {text: "Descrição", url: "#descricao"},
  {text: "Perfil", url: "#perfil"},
  {text: "Disciplinas", url: "#disciplinas"}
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
      <div id="smooth-content" className={`w-full bg-zinc-950 font-inter ${showMenu ? "overflow-hidden" : "overflow-auto"}`}>
        <header ref={headerRef} id="header" className="absolute w-full h-20 lg:h-30 top-0 left-0 flex justify-between items-center px-6 lg:px-10 z-50">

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

          <button className="flex w-full justify-end lg:hidden">
            <Menu onClick={handleMenu} size={20} className="text-zinc-100 font-bold" />
          </button>

          {/* Menu Mobile */}
          <nav
            ref={menuRef}
            style={{ height: vh }}
            className={`lg:hidden fixed w-64 top-0 right-0 z-999 flex justify-end ${showMenu ? "overflow-hidden pointer-events-auto" : "pointer-events-none overflow-auto"}`}
          >

            {/* Painel */}
            <ul
              ref={panelRef}
              className={`w-full h-full flex flex-col items-end gap-10 py-4 pr-4 bg-zinc-800 relative z-50 ${showMenu ? "overflow-hidden pointer-events-auto" : "pointer-events-none overflow-auto"}`}
            >
              {headerOptions.map((option, index) => (
                <li key={index} className="text-zinc-100 hover:scale-110 transition-all cursor-pointer">
                  <Link href={option.href} onClick={(e) => {
                    e.preventDefault()

                    gsap.to(window, {
                      scrollTo: { y: option.href },
                      duration: 0.5,
                      ease: "power3.out"
                    })

                    setShowMenu(false)
                  }}>{option.text}</Link>
                </li>
              ))}
            </ul>

          </nav>

          {/* Overlay */}
          <div
            onClick={handleMenu}
            className={`fixed inset-0 bg-zinc-900/20 backdrop-blur-[3px] transition-opacity duration-300 z-50 ${showMenu ? "opacity-100" : "opacity-0 pointer-events-none"
              } ${showMenu ? "overflow-hidden" : "overflow-auto"}`}
          />
        </header>

        <section style={{ height: vh }} id="inicio" className="relative w-full flex flex-col lg:flex-row justify-center lg:justify-between items-center px-4 gap-10 lg:gap-1 lg:px-20 bg-[url('/images/background-starry-sky.jpg')] bg-cover bg-top bg-no-repeat">

          <div className="w-full lg:w-200 flex flex-col gap-4 z-20">
            <h1 className="text-3xl lg:text-6xl/20 text-zinc-100 text-center lg:text-left font-bold">Conheça a turma de ADS do IFMA Grajaú!</h1>
            <p className="text-sm lg:text-[18px] font-light text-zinc-100/80 text-center lg:text-left">Conheça um pouco mais sobre a primeira turma do curso de Análise e Desenvolvimento de Sistemas do IFMA Grajaú.</p>
          </div>

          <div className="w-3/5 lg:w-1/5 z-20">
            <Image src={'/images/turma-ads.jpeg'} alt="foto-alunos-ifma-ads" width={200} height={200} className="w-full rounded-xl shadow-[0px_0px_20px] shadow-zinc-100/60 ring-3 ring-zinc-100" />
          </div>

          <div className="w-full h-full absolute top-0 left-0 bg-black/30 z-1"></div>
          <div className="absolute w-full h-20 bottom-0 left-0 z-2 bg-linear-to-b from-zinc-950/0 to-zinc-950"></div>

        </section>

        <section id="descricao" className="relative w-full bg-zinc-950 pt-30 pb-8 px-8 lg:px-20">

          <h1 className="text-2xl lg:text-3xl font-bold text-zinc-100">Descrição da Turma</h1>

          <p className="mt-8 text-zinc-100/80 lg:text-lg/8 font-light text-justify">A turma ingressante do segundo semestre de 2025 do Instituto Federal do Maranhão — Instituto Federal do Maranhão, campus IFMA Campus Grajaú — representa um marco histórico para a instituição e para a região. Formada no período em que o campus iniciava sua oferta de cursos de graduação, esta turma tornou-se a primeira geração de estudantes do curso, participando diretamente do início de uma nova etapa na trajetória acadêmica do campus.</p>

          <p className="mt-6 text-zinc-100/80 lg:text-lg/8 font-light text-justify">Mais do que alunos, os integrantes dessa turma assumiram o papel de pioneiros, contribuindo para a construção da identidade do curso e abrindo caminhos para as futuras gerações de estudantes que ingressarão na instituição. Ao iniciarem sua jornada acadêmica em um momento de expansão e consolidação do ensino superior no campus, esses estudantes passaram a fazer parte de um capítulo fundamental da história do IFMA em Grajaú.</p>

          <p className="mt-6 text-zinc-100/80 lg:text-lg/8 font-light text-justify">A Turma é composta pelos seguintes alunos: </p>
          <ul className="mt-2 text-zinc-100/80 text-justify">
            {alunosOrdenados.map((aluno, index) => {
              return (
                <li key={index} className="lg:text-lg/8 font-light">{index + 1}. {aluno}</li>
              )
            })}
          </ul>

          <p className="mt-6 text-zinc-100/80 lg:text-lg/8 font-light text-justify">Cada estudante traz consigo histórias, origens e sonhos diferentes, mas todos compartilham o mesmo propósito: construir conhecimento, transformar suas trajetórias e contribuir para o desenvolvimento da sociedade por meio da educação pública, gratuita e de qualidade.</p>

          <p className="mt-6 text-zinc-100/80 lg:text-lg/8 font-light text-justify">Assim, essa turma não representa apenas o início de um curso, mas também o nascimento de uma tradição acadêmica, marcada pelo compromisso com o aprendizado, a colaboração e a construção coletiva do futuro.</p>

        </section>

        <section id="perfil" className="relative w-full bg-zinc-100 pt-30 pb-8 px-8 lg:px-20">

          <h1 className="text-2xl lg:text-3xl font-bold text-zinc-950">Perfil do Profissional de Análise e Desenvolvimento de Sistemas</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 lg:mt-20">

            <div className="lg:text-lg/8 text-zinc-900/80 text-justify font-light lg:pr-6 order-2 lg:order-1">
              <p className="">O profissional formado em Análise e Desenvolvimento de Sistemas atua no planejamento, desenvolvimento, implementação e manutenção de sistemas computacionais. Sua formação combina conhecimentos técnicos de programação, engenharia de software e banco de dados com habilidades analíticas voltadas para a resolução de problemas e criação de soluções tecnológicas.</p>

              <p className="mt-6">Esse profissional é responsável por compreender necessidades organizacionais e transformá-las em sistemas digitais eficientes, seguros e escaláveis, contribuindo para a inovação tecnológica em diferentes setores da sociedade.</p>

              <p className="mt-6">Durante sua formação, o estudante desenvolve competências relacionadas à lógica de programação, desenvolvimento web, arquitetura de software, análise de requisitos e gerenciamento de projetos, além de habilidades importantes como pensamento crítico, trabalho em equipe e adaptação às constantes mudanças tecnológicas.</p>
            </div>

            <div className="flex justify-end order-1 lg:order-2">
              <Image src={'/images/programador-ads.webp'} alt="usuario-ads" width={400} height={400} className="w-full lg:w-4/5 rounded-md ring-4 ring-zinc-950 shadow-[0px_0px_20px] shadow-zinc-100/60" />
            </div>

          </div>

          <div className="absolute top-0 left-0 w-full h-20 lg:h-30 bg-linear-to-t from-zinc-950/0 to-zinc-950 z-20" />
        </section>

        <section className="relative w-full bg-zinc-950 pt-30 pb-8 px-8 lg:px-20">

          <h1 className="text-2xl lg:text-3xl font-bold text-zinc-50">Disciplinas do 1° e 2° Semestre</h1>

          <div className="w-full mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="w-full border border-zinc-700 rounded-md lg:overflow-hidden">
              <Table className="w-full text-zinc-100">
                <TableCaption>Disciplinas do 1° Semestre.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-25 text-zinc-100 font-bold">Nome</TableHead>
                    <TableHead className="text-zinc-100 font-bold">Componente</TableHead>
                    <TableHead className="text-right text-zinc-100 font-bold">Carga Horária</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {semestres[0].disciplinas.map((disciplina, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{disciplina.nome}</TableCell>
                      <TableCell>{disciplina.componente}</TableCell>
                      <TableCell className="text-right">{disciplina.carga_horaria}</TableCell>
                    </TableRow>
                  ))
                  }
                </TableBody>
              </Table>
            </div>

            <div className="w-full border border-zinc-700 rounded-md overflow-hidden">
              <Table className="w-full text-zinc-100">
                <TableCaption>Disciplinas do 2° Semestre.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-25 text-zinc-100 font-bold">Nome</TableHead>
                    <TableHead className="text-zinc-100 font-bold">Componente</TableHead>
                    <TableHead className="text-right text-zinc-100 font-bold">Carga Horária</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {semestres[1].disciplinas.map((disciplina, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{disciplina.nome}</TableCell>
                      <TableCell>{disciplina.componente}</TableCell>
                      <TableCell className="text-right">{disciplina.carga_horaria}</TableCell>
                    </TableRow>
                  ))
                  }
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-full h-20 lg:h-30 bg-linear-to-t from-zinc-100/0 to-zinc-100 z-20" />
        </section>

        <footer className="w-full h-50 lg:h-60 flex flex-col justify-center items-center gap-4 bg-zinc-950 border-t border-zinc-700 shadow-[0px_-4px_10px_#00000040] z-1">
          <ul className="w-full flex justify-center items-center gap-4 lg:gap-10 text-sm text-zinc-100/60 font-montserrat">
            {
              footerOptions.map((link, index) => (
                <li key={index}><Link href={link.url} onClick={(e) => {
                  e.preventDefault()

                  gsap.to(window, {
                    scrollTo: { y: link.url },
                    duration: 0.5,
                    ease: "power3.out"
                  })

                  setShowMenu(false)
                }} className="hover:font-bold transition-all">{link.text}</Link></li>
              ))
            }
          </ul>
          <ul className="w-full flex justify-center items-center gap-4 lg:gap-10 text-2xl text-zinc-100/60">
            <li className="cursor-pointer"><FontAwesomeIcon icon={faFacebook} /></li>
            <li className="cursor-pointer"><FontAwesomeIcon icon={faInstagram} /></li>
            <li className="cursor-pointer"><FontAwesomeIcon icon={faYoutube} /></li>
            <li className="cursor-pointer"><FontAwesomeIcon icon={faWhatsapp} /></li>
          </ul>
          <div className="w-full flex justify-center items-center mt-4">
            <span className="flex justify-center items-center gap-2 text-zinc-100/60 text-xs font-light"><Copyright size={15} /> 2026 Site Ads, Inc. All rights reserved.</span>
          </div>
        </footer>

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
    </main >
  );
}

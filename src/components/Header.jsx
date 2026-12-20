import { useState, useEffect } from 'react'
import '../App.css'

function Header() {
    const [tema, setTema] = useState(() => {
        return localStorage.getItem("theme") || "light"
    });
    useEffect(() => {
        localStorage.setItem("theme", tema)
        document.documentElement.classList.toggle(
            "dark",
            tema === "dark"
        )

    }, [tema])
    function cambiarTema() {
        setTema(tema === "light" ? "dark" : "light")
    }

    return (
        <>
            <header>
                <div className="
        py-6
        flex flex-col
        items-center
        gap-6
        md:flex-row
        md:justify-between
    ">
                    {/* Logo */}
                    <div>
                        <a
                            className="font-mono text-2xl md:text-3xl cursor-pointer dark:text-white"
                            target="_blank"
                            rel="noreferrer"
                            href="https://www.linkedin.com/in/leonardo-favio-jimenez-layme-b99812343/"
                        >
                            &lt;Leonardo-JL/&gt;
                        </a>
                    </div>

                    {/* Navegación */}
                    <nav>
                        <ol className="
                flex flex-wrap
                justify-center
                gap-4
                font-mono
                text-base
                md:gap-8
                md:text-xl
                dark:text-white
            ">
                            <li><a href="#about" className="hover:text-regal-blue">Sobre mí</a></li>
                            <li><a href="#statistics" className="hover:text-regal-blue">Estadísticas</a></li>
                            <li><a href="#projects" className="hover:text-regal-blue">Proyectos</a></li>
                            <li><a href="#skills" className="hover:text-regal-blue">Habilidades</a></li>
                            <li>
                                <button onClick={cambiarTema}>
                                    {tema === "light" ? "🌙" : "☀️"}
                                </button>
                            </li>
                        </ol>
                    </nav>
                </div>
            </header>
        </>
    )
}
export default Header
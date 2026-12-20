
import '../App.css'

// Reemplaza las rutas por tus propios logos SVG o PNG
import python from '../assets/skills/python.svg'
import cpp from '../assets/skills/cpp.svg'
import java from '../assets/skills/java.svg'
import javascript from '../assets/skills/javascript.svg'
import spring from '../assets/skills/html.svg'
import tailwind from '../assets/skills/tailwind.svg'
import sqlserver from '../assets/skills/sqlserver.svg'
import mysql from '../assets/skills/postgresql.svg'
import react from '../assets/skills/react.svg'
import fastapi from '../assets/skills/fastapi.svg'
import git from '../assets/skills/git.svg'
import docker from '../assets/skills/docker.svg'

const skills = [
    { nombre: 'Python', logo: python },
    { nombre: 'C++', logo: cpp },
    { nombre: 'Java', logo: java },
    { nombre: 'JavaScript', logo: javascript },
    { nombre: 'Spring boot', logo: spring },
    { nombre: 'Tailwind CSS', logo: tailwind },
    { nombre: 'React', logo: react },
    { nombre: 'SqlServer', logo: sqlserver },
    { nombre: 'MySql', logo: mysql },
    { nombre: 'FastAPI', logo: fastapi },
    { nombre: 'Git', logo: git },
    { nombre: 'Docker', logo: docker },
]

function HeroSkills() {
    return (
        <section
            id="skills"
            className="
                scroll-mt-24
                py-20
                border-b border-neutral-200
                dark:border-neutral-800
            "
        >
            {/* Encabezado */}
            <div className="mb-12">
                <p className="font-code text-sm text-regal-blue mb-2">
                    TECNOLOGÍAS
                </p>

                <h2 className="
                    font-Karla font-bold
                    text-3xl md:text-5xl
                    dark:text-white
                ">
                    Mi stack tecnológico
                </h2>

                <p className="
                    font-Karla mt-3
                    text-neutral-600 dark:text-neutral-300
                    max-w-xl
                ">
                    Herramientas y tecnologías que utilizo
                    para desarrollar proyectos y resolver problemas.
                </p>
            </div>

            {/* Cuadrícula */}
            <div className="
                grid grid-cols-2
                sm:grid-cols-3
                lg:grid-cols-4
                gap-4 md:gap-6
            ">
                {skills.map((skill) => (
                    <article
                        key={skill.nombre}
                        className="
                            group
                            flex flex-col items-center justify-center
                            gap-4
                            py-8 px-4
                            rounded-xl
                            border border-neutral-200
                            bg-neutral-50
                            hover:border-regal-blue
                            hover:-translate-y-1
                            transition-all duration-300
                            dark:bg-neutral-900
                            dark:border-neutral-800
                            dark:hover:border-regal-blue
                        "
                    >
                        <img
                            src={skill.logo}
                            alt={skill.nombre}
                            className="
                                w-12 h-12 md:w-14 md:h-14
                                object-contain
                                transition-transform duration-300
                                group-hover:scale-110
                            "
                        />

                        <h3 className="
                            font-Karla font-semibold
                            text-base md:text-lg
                            text-neutral-800
                            dark:text-neutral-100
                        ">
                            {skill.nombre}
                        </h3>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default HeroSkills


import '../App.css'

import warstrategyImg from '../assets/warstrategy.png'
import paintDiscreto from '../assets/paintDiscreto.png'
import motosPagina from '../assets/motosPagina.png'
import cupones from '../assets/cupones.png'
import plazavea from '../assets/plazavea.png'
import admin from '../assets/admin.png'
import agente from '../assets/agente.png'

const proyectos = [
    {
        nombre: 'Agente Tienda',
        descripcion: 'Chatbot para  tienda',
        imagen: agente,
        tecnologias: ['Python', 'FastApi', 'Gemini IA'],
        github: 'https://github.com/PulseraZ3/FastApiMarketPlace',
        demo: 'https://unymarket-agent.onrender.com/v1',
    },
    {
        nombre: 'Warstrategy',
        descripcion: 'Juego de estrategia por turnos desarrollado en C++.',
        imagen: warstrategyImg,
        tecnologias: ['C++', 'POO', 'Algoritmos'],
        github: 'https://github.com/PulseraZ3/KidneysOfIron',
        demo: null,
    },
    {
        nombre: 'Paint Discreto',
        descripcion: 'Editor grafico parecido a GeoGebra',
        imagen: paintDiscreto,
        tecnologias: ['Python', 'Tkinter', 'Matematica discreta'],
        github: 'https://github.com/PulseraZ3/PaintDiscreto',
        demo: null,
    },
    {
        nombre: 'Pagina Motos',
        descripcion: 'Pagina de ventas de motos',
        imagen: motosPagina,
        tecnologias: ['React', 'JavaScript', 'Proyecto integrador', "2024"],
        github: 'https://proyecto-a2-ql7v.vercel.app/catalogo.html',
        demo: 'https://proyecto-a2-ql7v.vercel.app/',
    },
    {
        nombre: 'Cupones-app',
        descripcion: 'Sistema de cupones para san valentin',
        imagen: cupones,
        tecnologias: ['React', 'Tailwind', 'Proyecto Propio'],
        github: 'https://github.com/PulseraZ3/Cupones-app',
        demo: 'https://cupones-app-rho.vercel.app/',
    },
    {
        nombre: 'Admin Page',
        descripcion: 'Pagina de administrador de una pagina web tipo Plaza vea' ,
        imagen: admin,
        tecnologias: ['Spring boot', 'MYSQL', 'Thymeleaf', 'Render','tidbcloud'],
        github: 'https://github.com/PulseraZ3/PlazaVea-LenguajeProgramacion',
        demo: 'https://plazavea-lenguajeprogramacion.onrender.com/plazavea/',
    },
    {
        nombre: 'Plaza vea Page',
        descripcion: 'Front end conectado con una admin page tipo Plaza vea' ,
        imagen: plazavea,
        tecnologias: ['Spring boot', 'MYSQL', 'Thymeleaf', 'Render','tidbcloud'],
        github: 'https://github.com/PulseraZ3/PlazaVea-LenguajeProgramacion',
        demo: 'https://plazavea-lenguajeprogramacion.onrender.com/plazavea/',
    }
]

function HeroProyectos() {
    return (
        <section
            id="projects"
            className="scroll-mt-24 px-6 py-16 md:px-12 md:py-24 md:my-4  min-h-screen
            
            border-b border-neutral-200
            dark:border-neutral-800"
        >
            {/* Encabezado */}
            <div className="mb-10">
                <p className="font-code text-sm text-regal-blue mb-2">
                    PORTAFOLIO
                </p>

                <h2 className="font-Karla font-bold text-3xl md:text-5xl dark:text-white">
                    Mis proyectos
                </h2>

                <p className="font-Karla mt-3 text-neutral-600 dark:text-neutral-300 max-w-xl">
                    Algunos proyectos en los que he trabajado,
                    aplicando mis conocimientos de programación
                    y desarrollo de software.
                </p>
            </div>

            {/* Carrusel de proyectos */}
            <div className="
                flex gap-5
                overflow-x-auto
                snap-x snap-mandatory
                pb-5
                scrollbar-custom
            ">
                {proyectos.map((proyecto) => (
                    <article
                        key={proyecto.nombre}
                        className="
                            min-w-[85%]
                            sm:min-w-[60%]
                            md:min-w-[45%]
                            lg:min-w-[35%]
                            snap-center
                            rounded-xl overflow-hidden
                            border border-neutral-200
                            dark:border-neutral-700
                            bg-neutral-50 dark:bg-neutral-900
                            flex flex-col
                        "
                    >
                        {/* Imagen */}
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={proyecto.imagen}
                                alt={`Captura de ${proyecto.nombre}`}
                                className="
                                    w-full h-full
                                    object-cover
                                    transition-transform duration-300
                                    hover:scale-105
                                "
                            />
                        </div>

                        {/* Información */}
                        <div className="p-5 flex flex-col gap-4 flex-1">
                            <div>
                                <h3 className="font-Karla font-bold text-xl md:text-2xl dark:text-white">
                                    {proyecto.nombre}
                                </h3>

                                <p className="
                                    font-Karla mt-2
                                    text-sm md:text-base
                                    text-neutral-600 dark:text-neutral-300
                                    leading-relaxed
                                ">
                                    {proyecto.descripcion}
                                </p>
                            </div>

                            {/* Tecnologías */}
                            <div className="flex flex-wrap gap-2 ">
                                {proyecto.tecnologias.map((tech) => (
                                    <span
                                        key={tech}
                                        className="
                                            text-xs font-code
                                            px-3 py-1 rounded-full
                                            bg-neutral-200 dark:bg-green-500
                                        "
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Enlaces */}
                            <div className="flex gap-4 mt-auto pt-2">
                                <a
                                    href={proyecto.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-Karla font-semibold text-regal-blue hover:underline"
                                >
                                    GitHub ↗
                                </a>

                                {proyecto.demo && (
                                    <a
                                        href={proyecto.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="font-Karla font-semibold text-regal-blue hover:underline"
                                    >
                                        Demo ↗
                                    </a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <p className="text-center text-xs text-neutral-500 mt-3 font-code">
                ← Desliza para ver más proyectos →
            </p>
        </section>
    )
}

export default HeroProyectos

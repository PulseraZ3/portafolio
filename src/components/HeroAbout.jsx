
import '../App.css'
import developer from '../assets/image.svg'

function HeroAbout() {
    return (
        <section
            id="about"
            className="
                scroll-mt-24
        flex flex-col items-center
        px-6 py-12
        text-center
        gap-5
        md:flex-row md:text-left
        md:justify-center
        md:gap-16
        md:py-24
        min-h-[80vh]
        border-b border-neutral-200
        dark:border-neutral-800
            "
        >
            {/* Avatar */}
            <div className="
                w-52 h-52
                md:w-72 md:h-72
                shrink-0
                rounded-full
                overflow-hidden
                bg-neutral-800
                border border-neutral-700
                shadow-xl
            ">
                <img
                    src={developer}
                    alt="Avatar ilustrado de Leonardo"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Presentación */}
            <div className="max-w-xl flex flex-col items-center md:items-start">

                <p className="font-code text-sm text-regal-blue mb-2">
                    Hola 👋, mi nombre es
                </p>

                <h1 className="
                    font-Karla
                    text-4xl
                    md:text-6xl
                    font-bold
                    tracking-tight
                    dark:text-white
                ">
                    Leonardo Jimenez
                </h1>

                <h2 className="
                    font-Karla
                    text-lg
                    md:text-2xl
                    font-semibold
                    mt-2
                    text-neutral-500
                ">
                    Estudiante de Ciencias de la Computación
                </h2>

                <p className="
                    font-Karla
                    text-base
                    md:text-lg
                    leading-relaxed
                    mt-5
                    text-neutral-600
                    dark:text-neutral-300
                ">
                    Tengo experiencia académica en el desarrollo de
                    aplicaciones web Full Stack. Me interesa la ingeniería
                    de software, la resolución de problemas y la creación
                    de soluciones tecnológicas eficientes.
                </p>

                {/* Acciones */}
                <div className="
                    flex flex-wrap justify-center
                    md:justify-start
                    gap-3 mt-7
                ">
                    <a
                        href="https://github.com/PulseraZ3"
                        target='blank'
                        className="
                            px-5 py-3 rounded-lg
                            bg-regal-blue text-white
                            font-Karla font-semibold
                            hover:opacity-90 transition
                        "
                    >
                        Ver proyectos →
                    </a>

                    <a
                        href="/cv.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="
                            px-5 py-3 rounded-lg
                            border border-neutral-500
                            font-Karla font-semibold
                            hover:bg-neutral-500/10 transition
                            dark:text-white
                        "
                    >
                        Mas de mi
                    </a>
                </div>
            </div>
        </section>
    )
}

export default HeroAbout

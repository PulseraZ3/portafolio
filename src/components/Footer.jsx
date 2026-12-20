import '../App.css'
import github from '../assets/github.svg'
import linkedin from '../assets/linkedin.svg'

function Footer() {
    return (
        <>
            <nav>
                <ol className="
                flex flex-wrap
                justify-center
                gap-8
                font-mono
                text-base
                my-3
                md:gap-16
                md:text-xl
                dark:text-white
            ">
                    <li><a href="https://github.com/PulseraZ3"  target='blank'><img className='w-8 h-8 dark:invert' src={github}/></a></li>
                    <li><a href="https://www.linkedin.com/in/leonardo-favio-jimenez-layme-b99812343/" target='blank'><img className='w-8 h-8 rounded-lg dark:invert' src={linkedin}/></a></li>

                </ol>
            </nav>
            <p className='flex justify-center  py-4 text-sm font-Ital text-regal-blue'>Desarrollado en React y Tailwind por PulseraZ3</p>
        </>
    )
}
export default Footer
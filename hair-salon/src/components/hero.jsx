import hero from '../assets/hero/hero.webp'

function Hero() {
    return (
        <section
            id="home"
            style={{ backgroundImage: `url(${hero})` }}
            className="relative flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat pt-20"
            data-aos="fade-in"
        >
            <div className="absolute inset-0 bg-[#241711]/60" aria-hidden="true" />

            <div 
                  data-aos="fade-up"
                className="relative z-10 mx-auto flex min-h-screen w-[90%] max-w-[1200px] flex-col items-center justify-center gap-5 py-20 text-center text-white
            ">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E4C79F] sm:text-sm">Welcome to Veloura</p>
                <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFCFA]">
                    Healthy Hair, <span className="text-[#D9B783]">Beautifully Styled</span>
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                    Specializing in natural hair care, silk presses, braids, and custom installs. We prioritize the health and integrity of your strands at every appointment.
                </p>
                <div data-aos="fade-up" data-aos-delay={20} className="mt-3 flex flex-wrap justify-center gap-3">
                    <a href="#booking" className="rounded-md bg-[#4A2C20] px-6 py-3 font-medium text-white transition-colors hover:bg-[#B68B55]">
                        Book an Appointment
                    </a>
                    <a href="#services" className="rounded-md border border-[#FFFCFA]/80 px-6 py-3 font-medium text-white transition-colors hover:bg-[#FFFCFA] hover:text-[#4A2C20]">
                        Explore Services
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Hero

import aboutUs from '../assets/about/about-us.webp'

function About() {
    return (
        <section className="mx-auto my-16 w-[90%] max-w-[1200px] text-[#302A2B] lg:my-24" id="about">
            <div className="mb-8" data-aos="fade-up">
                {/* <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B36]">A little about us</p> */}
                <h2 className="text-3xl font-semibold md:text-4xl">About Veloura</h2>
            </div>
            
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className="max-w-xl" data-aos="fade-right">
                    <h3 className="mb-4 text-2xl font-medium leading-snug text-[#4A2C20]">Hair care that makes you feel like yourself.</h3>
                    <p className="leading-8 text-[#756B69]">
                        At Veloura, we believe great hair is about more than just appearance.
                        It's about feeling confident, comfortable, and completely yourself.
                        We take the time to understand your style, preferences, and hair needs
                        so every visit feels personal. From everyday styling to a fresh new
                        look, our goal is to give you a welcoming experience and results
                        you'll love walking out with.
                    </p>
                </div>
                <img data-aos="fade-left" src={aboutUs} alt="Hair care and styling at Veloura" className="aspect-[4/3] w-full rounded-xl object-cover shadow-md" loading="lazy" />
            </div>
        </section>
    )
}

export default About

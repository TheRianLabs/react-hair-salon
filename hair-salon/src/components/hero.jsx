import hero from '../assets/hero/newt.jpeg'

function Hero() {
    return (
        // <section id='home' className='grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 py-10 lg:py-24'>
        //     <div>

        //         <h1 className='text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight mb-6'>Have a taste of elegance</h1>

        //         <p className='max-w-[50ch] text-base sm:text-lg leading-7 text-[#5B514B] mb-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse nesciunt nam nisi, quae dolores ipsam voluptates at minus harum voluptatem voluptatum tempore optio debitis quo deserunt perferendis, soluta quas natus.</p>

        //         <div className='flex flex-wrap items-center gap-5'>

        //             <a href="#booking" className='whitespace-nowrap text-sm font-medium px-5 py-3 bg-[#8B5E3C] text-white rounded-full transition-colors duration-200 hover:bg-[#70482F]'>Book Appointment</a>

        //             <a href="#services" className='whitespace-nowrap text-sm font-medium px-5 py-3 bg-transparent border-2 border-[#8B5E3C] text-[#8B5E3C] rounded-full transition-colors duration-200 hover:bg-[#8B5E3C] hover:text-white'>Explore Services</a>
        //         </div>

        //     </div>

        //     <img src={hero} alt="Professional hairstyling at Veloura salon" className='w-full aspect-[4/5] object-cover rounded-xl'/>
        // </section>


        <section style={{ backgroundImage: `url(${hero})` }} className='min-h-screen bg-cover bg-center bg-no-repeat' id='home'>

            {/* Dark overlay */}
            <div className='absolute inset-0 bg-black/65'></div>

            {/* Content */}
            <div className='w-[90%] max-w-[1200px] mx-auto min-h-screen relative z-10 text-white flex justify-center items-center flex-col gap-4 text-center'>

                <h1 className='text-[clamp(2.5rem,4vw,3.5rem)] text-[#FFFCFA] font-semibold leading-tight'>Healthy Hair, <span className='text-[#C98F9B]'>Beautifully Styled</span></h1>

                <p className='max-w-[100ch] text-base'>Specializing in natural hair care, silk presses, braids, and custom installs. We prioritize the health and integrity of your strands at every appointment.</p>

                <button className='whitespace-nowrap bg-[#C98F9B] py-3 px-5 border-none mt-3 transition-colors duration-200 hover:bg-[#A96F7C]'>Book an Appointment</button>

            </div>
        </section>
    )
}

export default Hero
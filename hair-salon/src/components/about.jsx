import aboutUs from '../assets/about/about-us.jpg'

function About() {
    return (
        <section className='w-[90%] max-w-[1200px] mx-auto my-12 lg:my-24 text-[#302A2B]' id='about'>
            <h2 className='text-3xl font-semibold pb-8 '>About Us</h2>
            <div className='grid grid-cols-1 lg:grid-cols-2 items-center  gap-8'>
                <div>
                    <h2></h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique nemo nostrum eveniet soluta consequuntur, cum totam incidunt, earum quod excepturi sed voluptate. Illo dicta in asperiores distinctio! Dignissimos amet vitae eum voluptates, placeat iure quam iusto! Cum consectetur facere quibusdam.</p>
                </div>
                <img src={aboutUs} alt="" className='w-full object-cover'/>
            </div>
        </section>
    )
}

export default About
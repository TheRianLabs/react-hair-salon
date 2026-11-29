import img1 from '../assets/service/first-service.jpg'

function Services() {
    const services = [
        {
            image: img1,
            name: 'Curly Bulb',
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique nemo nostrum eveniet soluta consequuntur, cum totam incidunt, earum quod excepturi sed voluptate. Illo dicta in asperiores distinctio!',
            pricing: '10,000',
            id: crypto.randomUUID()
        },
        {
            image: img1,
            name: 'Curly Bulb',
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique nemo nostrum eveniet soluta consequuntur, cum totam incidunt, earum quod excepturi sed voluptate. Illo dicta in asperiores distinctio!',
            pricing: '10,000',
            id: crypto.randomUUID()
        },
        {
            image: img1,
            name: 'Curly Bulb',
            description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Similique nemo nostrum eveniet soluta consequuntur, cum totam incidunt, earum quod excepturi sed voluptate. Illo dicta in asperiores distinctio!',
            pricing: '10,000',
            id: crypto.randomUUID()
        },
    ]

    return (
        <section className='bg-[#F8F4F0] py-12 lg:py-24 text-[#302A2B]' id='services'>
            <h2 className='w-[90%] max-w-[1200px] mx-auto text-3xl font-semibold pb-8'>Services</h2>
            <div className='w-[90%] max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-5'>
                {services.map((service) => (
                    <div key={service.id} className='rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-lg'>
                        <img src={service.image} alt="" className='w-full rounded-t-lg'/>
                        <div className='my-6 ml-5'>
                            <h3 className='text-2xl font-semibold pb-4'>{service.name}</h3>
                            <p className='text-base leading-tight'>{service.description}</p>
                            {/* <p>{service.pricing}</p> */}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Services
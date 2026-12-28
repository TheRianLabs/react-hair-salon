// import img1 from '../assets/service/first-service.webp'
// import img2 from '../assets/service/second-service.webp'
// import img3 from '../assets/service/images (7).webp'
import { useState } from "react";
import services from "../data/services"
import ServiceModal from "./service-modal";

function Services({ selectedServices, setSelectedServices }) {
    // const services = [
    //     {
    //         image: img1,
    //         title: 'Curly Bob',
    //         description: 'A beautifully shaped curly style with definition, movement and a polished finish.',
    //         pricing: '10,000',
    //         id: 1,
    //     },
    //     {
    //         image: img2,
    //         title: 'Protective Styling',
    //         description: 'A thoughtful protective style designed to keep your hair comfortable and looking its best.',
    //         pricing: '10,000',
    //         id: 2,
    //     },
    //     {
    //         image: img3,
    //         title: 'Hair Treatment',
    //         description: 'Give your hair some care with a nourishing treatment focused on softness and manageability.',
    //         pricing: '10,000',
    //         id: 3,
    //     },
    // ];
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedServiceId, setSelectedServiceId] = useState(null);

    function handleBookService(subServices) {
        const servicesToBook = Array.isArray(subServices)
            ? subServices
            : [subServices];

        setSelectedServices(servicesToBook);
        setIsModalOpen(false);

        document.getElementById("appointment")?.scrollIntoView({
            behavior: "smooth"
        });
    }

    return (
        <section className="bg-[#F8F4F0] py-16 text-[#302A2B] lg:py-24" id="services">
            <div className="mx-auto w-[90%] max-w-[1200px]">
                <div className="mb-10 lg:mb-14" >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B36]">What we do</p>
                    <h2 className="text-3xl font-semibold md:text-4xl">Our Services</h2>
                    <p className="mt-3 max-w-xl leading-relaxed text-[#756B69]">
                        Discover our range of hair services, carefully tailored to help you look and feel your best.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <article key={service.id} data-aos="fade-up" data-aos-delay={150} className="group overflow-hidden rounded-xl bg-white shadow-[0_4px_20px_rgba(48,42,43,0.06)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(48,42,43,0.12)]">
                            <div className="overflow-hidden">
                                <img src={service.image} alt={service.title} loading="lazy" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            </div>
                            <div className="p-6">
                                <h3 className="mb-3 text-xl font-semibold text-[#4A2C20]">{service.title}</h3>
                                <p className="leading-relaxed text-[#756B69]">{service.description}</p>
                                {/* Replace demo prices with the salon's confirmed prices before launch. */}
                                {/* <p className="mt-5 font-semibold text-[#4A2C20]">From ₦{service.pricing}</p> */}

                                <button 
                                    onClick={() => {
                                        setSelectedServiceId(service.id);
                                        setIsModalOpen(true);
                                    }}
                                    className="mt-4 text-xl font-bold text-[#4A2C20]"
                                >
                                    View more
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <ServiceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                initialServiceId={selectedServiceId}
                selectedServices={selectedServices}
                setSelectedServices={setSelectedServices}
                onBookService={handleBookService}
            />
        </section>
    )
}

export default Services

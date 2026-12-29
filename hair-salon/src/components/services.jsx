import { useState } from "react";
import services from "../data/services"
import ServiceModal from "./service-modal";

function Services({ selectedServices, setSelectedServices }) {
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

                <div className="flex snap-x snap-mandatory gap-7 overflow-x-auto pb-4 scrollbar-hide sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
                    {services.map((service) => (
                        <article 
                            key={service.id} 
                            data-aos="fade-up" 
                            data-aos-delay={150} 
                            className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-xl bg-white shadow-[0_4px_20px_rgba(48,42,43,0.06)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(48,42,43,0.12)] sm:w-auto"
                        >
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
                                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#4A2C20] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6B4030] active:scale-95"
                                >
                                    View Services
                                    <span aria-hidden="true">→</span>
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

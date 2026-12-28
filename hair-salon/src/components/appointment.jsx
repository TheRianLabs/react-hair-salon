import { useState } from "react"
import ServiceModal from "./service-modal";

function Appointment({ selectedServices, setSelectedServices }) {
    const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        services: [],
        date: "",
        time: "",
        description: ""
    });

    function handleConfirmServices() {
        setIsServiceModalOpen(false);
    }

    function handleChange(e) {
        const {name, value} = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }))
    }

    function handleServiceChange(e) {
        const { value, checked } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            services: checked
                ? [...prevData.services, value]
                : prevData.services.filter((service) => service !== value)
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const servicesList = selectedServices
            .map((service) => 
                `- ${service.name}: ₦${service.price.toLocaleString("en-NG")}`
            )
            .join("\n");

        const totalPrice = selectedServices.reduce(
            (total, service) => total + service.price,
            0
        );

        const message = `
Hello, I would like to book an appointment.

Name: ${formData.name}
Phone: ${formData.phone}

Selected Services:
${servicesList}

Estimated Total: ₦${totalPrice.toLocaleString("en-NG")}

Preferred Date: ${formData.date}
Preferred Time: ${formData.time}
Description: ${formData.description}
        `;

        const encodedMessage = encodeURIComponent(message)

        const phoneNumber = "2347069960293";

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

        window.open(whatsappURL, "_blank");
    }

    return(
        <>
            <section id="appointment" className="bg-[#FFFCFA] text-[#302A2B]">
                <div id="booking" data-aos="fade-right" className="mx-auto w-[90%] max-w-[1200px] py-16 lg:py-24">
                    <div className="flex flex-col mb-6">
                        <h3 className="text-3xl font-semibold text-[#302A2B] pb-4 md:text-4xl">Book Your Appointment</h3>
                        <p className="max-w-[80ch] ">Ready for a fresh look? Get in touch with us to book your appointment. Our team is here to help you find the perfect style.</p>
                    </div>

                    <form action="" onSubmit={handleSubmit} className="flex flex-col gap-5">
                        
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-base font-semibold">Full name</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                autoComplete="name" 
                                required 
                                placeholder="Enter your full name" 
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full max-w-[768px] bg-[#F8F4F0] text-[#302A2B] border border-[#E5DCD5] rounded-md py-2 px-4"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="number" className="text-base font-semibold">Phone number</label>
                            <input 
                                type="tel" 
                                id="number" 
                                name="phone" 
                                autoComplete="tel" 
                                required 
                                placeholder="07069960293" 
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full max-w-[768px] bg-[#F8F4F0] text-[#302A2B] border border-[#E5DCD5] rounded-md py-2 px-4"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            {/* <label htmlFor="service" className="text-base font-semibold">Service</label>
                            <select 
                                name="service" 
                                id="service"
                                required
                                value={formData.service}
                                onChange={handleChange} 
                                className="w-full max-w-[768px] bg-[#F8F4F0] border border-[#E5DCD5] text-[#302A2B] rounded-md py-2 px-4"
                            >
                                <option value="" disabled>Select a service</option>
                                <option value="hair-styling">Hair Styling</option>
                                <option value="hair-treatment">Hair Treatment</option>
                                <option value="hair-colouring">Hair Colouring</option>
                            </select> */}
                            

                            {/* <fieldset className="flex flex-col gap-2">
                                <legend className="text-base font-semibold">Select Services</legend>

                                <div className="flex gap-2 items-center">
                                    <input
                                        type="checkbox"
                                        id="hair-styling"
                                        name="services"
                                        value="Hair Styling"
                                        checked={formData.services.includes("Hair Styling")}
                                        onChange={handleServiceChange}
                                    />
                                    <label htmlFor="hair-styling">Hair Styling</label>
                                </div>

                                <div className="flex gap-2 items-center">
                                    <input
                                        type="checkbox"
                                        id="hair-treatment"
                                        name="services"
                                        value="Hair Treatment"
                                        checked={formData.services.includes("Hair Treatment")}
                                        onChange={handleServiceChange}
                                    />
                                    <label htmlFor="hair-treatment">Hair Treatment</label>
                                </div>

                                <div className="flex gap-2 items-center">
                                    <input
                                        type="checkbox"
                                        id="hair-colouring"
                                        name="services"
                                        value="Hair Colouring"
                                        checked={formData.services.includes("Hair Colouring")}
                                        onChange={handleServiceChange}
                                    />
                                    <label htmlFor="hair-colouring">Hair Colouring</label>
                                </div>
                            </fieldset> */}

                            <div className="flex flex-col gap-3">
                                <label className="text-base font-semibold">
                                    Selected Services
                                </label>

                                <div className="w-full max-w-[768px] rounded-md border border-[#E5DCD5] bg-[#F8F4F0] p-4">
                                    {selectedServices.length > 0 ? (
                                        <div className="flex flex-col gap-3">
                                            {selectedServices.map((service) => (
                                                <div
                                                    key={service.id}
                                                    className="flex items-center justify-between"
                                                >
                                                    <span>{service.name}</span>
                                                    <span className="font-medium">
                                                        ₦{service.price.toLocaleString("en-NG")}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-[#756B69]">
                                            No services selected yet.
                                        </p>
                                    )}

                                    {selectedServices.length > 1 && (
                                        <div className="flex items-center justify-between border-t border-[#E5DAD0] pt-3 font-semibold">
                                            <span>Total Price</span>
                                            <span>
                                                ₦{selectedServices.reduce(
                                                    (total, service) => total + service.price,
                                                    0
                                                ).toLocaleString("en-NG")}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setIsServiceModalOpen(true)}
                                    className="self-start rounded-md bg-[#4A2C20] px-5 py-2 text-white"
                                >
                                    {selectedServices.length > 0
                                        ? "Change Services"
                                        : "Choose Services"}
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="date" className="text-base font-semibold">Preferred date</label>
                            <input 
                                type="date" 
                                min={new Date().toISOString().split("T")[0]}
                                id="date" 
                                name="date" 
                                required
                                placeholder="Choose a date" 
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full max-w-[768px] bg-[#F8F4F0] border border-[#E5DCD5] text-[#302A2B] rounded-md py-2 px-4"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="time" className="text-base font-semibold">Preferred time</label>
                            <input 
                                type="time" 
                                id="time" 
                                name="time" 
                                required
                                placeholder="Choose a preferred time" 
                                value={formData.time}
                                onChange={handleChange}
                                className="w-full max-w-[768px] bg-[#F8F4F0] text-[#302A2B] border border-[#E5DCD5] rounded-md py-2 px-4"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="time" className="text-base font-semibold">Description</label>
                            <textarea
                                rows={5} 
                                type="text" 
                                id="description" 
                                name="description" 
                                required
                                placeholder="Describe your taste..." 
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full max-w-[768px] bg-[#F8F4F0] text-[#302A2B] border border-[#E5DCD5] rounded-md py-2 px-4"
                            />
                        </div>
                        
                        <button type="submit" className="mt-3 self-start rounded-md bg-[#4A2C20] px-6 py-3 font-medium text-white transition-colors duration-300 hover:bg-[#B68B55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A2C20]">Book an Appointment</button>
                    </form>
                </div>
            </section>

            <ServiceModal
                isOpen={isServiceModalOpen}
                onClose={() => setIsServiceModalOpen(false)}
                initialServiceId={null}
                selectedServices={selectedServices}
                setSelectedServices={setSelectedServices}
                onConfirm={handleConfirmServices}
            />
        </>
    )
}

export default Appointment
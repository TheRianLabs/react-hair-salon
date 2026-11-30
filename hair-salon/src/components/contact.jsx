import { useState } from "react"

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: ""
    });

    function handleChange(e) {
        const {name, value} = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault();

        const message = `
        Hello, I would like to book an appointment.

        Name: ${formData.name}
        Phone: ${formData.phone}
        Service: ${formData.service}
        Preferred Date: ${formData.date}
        Preferred Time: ${formData.time}
        `;

        const encodedMessage = encodeURIComponent(message)

        const phoneNumber = "2347069960293";

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

        window.open(whatsappURL, "_blank");
    }

    return(
        <section>
            <div className="w-[90%] max-w-[1200px] mx-auto py-20">
                <div className="flex flex-col gap-3 mb-6">
                    <h3 className="text-3xl font-semibold text-[#302A2B]">Book Your Appointment</h3>
                    <p className="max-w-[80ch] ">Ready for a fresh look? Get in touch with us to book your appointment. Our team is here to help you find the perfect style.</p>
                </div>

                <form action="" onSubmit={handleSubmit} className="flex flex-col gap-5">
                    
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-1xl font-semibold">Full name</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            autoComplete="name" 
                            required 
                            placeholder="Enter your full name" 
                            value={formData.name}
                            onChange={handleChange}
                            className="max-w-[768px] bg-[#F8F4F0] text-[#302A2B] border border-[#E5DCD5] rounded-md py-2 px-4"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="number" className="text-1xl font-semibold">Phone number</label>
                        <input 
                            type="tel" 
                            id="number" 
                            name="phone" 
                            autoComplete="tel" 
                            required 
                            placeholder="07069960293" 
                            value={formData.phone}
                            onChange={handleChange}
                            className="max-w-[768px] bg-[#F8F4F0] text-[#302A2B] border border-[#E5DCD5] rounded-md py-2 px-4"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="service" className="text-1xl font-semibold">Service</label>
                        <select 
                            name="service" 
                            id="service"
                            required
                            value={formData.service}
                            onChange={handleChange} 
                            className="max-w-[768px] bg-[#F8F4F0] border border-[#E5DCD5] text-[#302A2B] rounded-md py-2 px-4"
                        >
                            <option value="" disabled>Select a service</option>
                            <option value="hair-styling">Hair Styling</option>
                            <option value="hair-treatment">Hair Treatment</option>
                            <option value="hair-colouring">Hair Colouring</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="date" className="text-1xl font-semibold">Preferred date</label>
                        <input 
                            type="date" 
                            id="date" 
                            name="date" 
                            required
                            placeholder="Choose a date" 
                            value={formData.date}
                            onChange={handleChange}
                            className="max-w-[768px] bg-[#F8F4F0] border border-[#E5DCD5] text-[#302A2B] rounded-md py-2 px-4"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="time" className="text-1xl font-semibold">Preferred time</label>
                        <input 
                            type="time" 
                            id="time" 
                            name="time" 
                            required
                            placeholder="Choose a preferred time" 
                            value={formData.time}
                            onChange={handleChange}
                            className="max-w-[768px] bg-[#F8F4F0] text-[#302A2B] border border-[#E5DCD5] rounded-md py-2 px-4"
                        />
                    </div>

                    <button type="submit" className="text-[#FFFCFA] self-start whitespace-nowrap bg-[#C98F9B] py-3 px-5 border-none mt-3 transition-colors duration-200 hover:text-white hover:bg-[#A96F7C]">Book an Appointment</button>
                </form>
            </div>
        </section>
    )
}

export default Contact
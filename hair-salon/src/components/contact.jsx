// function Contact() {
//     return (
//         <section className="bg-[#F8F4F0] text-[#302A2B]" id="contact">
//             <div className="mx-auto w-[90%] max-w-[1200px] py-16 lg:py-24">
//                 <div className="mb-8">
//                     {/* <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B36]">Come say hello</p> */}
//                     <h2 className="text-3xl font-semibold md:text-4xl">How to reach us</h2>
//                 </div>

//                 <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
//                     <div className="flex flex-col items-start gap-6">
//                         {/* Visit Our Salon div will be removed so the email, phone and whatsapp will come in*/}
//                         <div>
//                             <h3 className="mb-2 text-xl font-semibold text-[#4A2C20]">Visit Our Salon</h3>
//                             <p className="max-w-lg leading-relaxed text-[#756B69]">We're always happy to welcome you. Visit our salon and let us take care of your beauty needs.</p>
//                         </div>


//                         <div>
//                             <h3 className="mb-2 text-lg font-semibold text-[#4A2C20]">Our Address</h3>
//                             <p className="text-[#756B69]">24 Admiralty Way, Lekki Phase 1, Lagos, Nigeria.</p>
//                         </div>
//                         <div>
//                             <h3 className="mb-2 text-lg font-semibold text-[#4A2C20]">Opening Hours</h3>
//                             <ul className="space-y-1 text-[#756B69]">
//                                 <li>Mon - Fri: 9am - 7pm</li>
//                                 <li>Saturday: 9am - 6pm</li>
//                                 <li>Sunday: Closed</li>
//                             </ul>
//                         </div>
//                         <a
//                             href="https://www.google.com/maps/dir/?api=1&destination=24%20Admiralty%20Way%2C%20Lekki%20Phase%201%2C%20Lagos%2C%20Nigeria"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="rounded-md bg-[#4A2C20] px-6 py-3 font-medium text-white transition-colors duration-300 hover:bg-[#B68B55]"
//                         >
//                             Get Directions
//                         </a>
//                     </div>

//                     <div  data-aos="zoom-in" className="min-h-[300px] overflow-hidden rounded-xl shadow-sm">
//                         <iframe
//                             src="https://www.google.com/maps?q=24%20Admiralty%20Way%2C%20Lekki%20Phase%201%2C%20Lagos%2C%20Nigeria&output=embed"
//                             title="Salon location on Google Maps"
//                             className="h-[350px] w-full border-0"
//                             loading="lazy"
//                             allowFullScreen
//                             referrerPolicy="no-referrer-when-downgrade"
//                         />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Contact



function Contact() {
    const email = "christiananiekwe516@gmail.com";
    const phone = "+2347069960293";

    return (
        <section className="bg-[#F8F4F0] text-[#302A2B]" id="contact">
            <div className="mx-auto w-[90%] max-w-[1200px] py-16 lg:py-24">
                <div className="mb-8">
                    <h2 className="text-3xl font-semibold md:text-4xl">
                        How to reach us
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="flex flex-col items-start gap-6">

                        {/* Contact Options */}
                        <div className="w-full space-y-5">
                            <h3 className="text-xl font-semibold text-[#4A2C20]">
                                Get in Touch
                            </h3>

                            {/* Email */}
                            <div>
                                <h4 className="mb-1 font-semibold text-[#4A2C20]">
                                    Email Us
                                </h4>
                                <a
                                    href={`mailto:${email}`}
                                    className="text-[#756B69] transition-colors hover:text-[#9A6B36]"
                                >
                                    {email}
                                </a>
                            </div>

                            {/* Phone */}
                            <div>
                                <h4 className="mb-1 font-semibold text-[#4A2C20]">
                                    Call Us
                                </h4>
                                <a
                                    href={`tel:${phone}`}
                                    className="text-[#756B69] transition-colors hover:text-[#9A6B36]"
                                >
                                    0706 996 0293
                                </a>
                            </div>

                            {/* WhatsApp */}
                            <div>
                                <h4 className="mb-1 font-semibold text-[#4A2C20]">
                                    WhatsApp
                                </h4>
                                <a
                                    href={`https://wa.me/${phone.replace("+", "")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#756B69] transition-colors hover:text-[#9A6B36]"
                                >
                                    Chat with us on WhatsApp
                                </a>
                            </div>
                        </div>

                        {/* Address */}
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-[#4A2C20]">
                                Our Address
                            </h3>
                            <p className="text-[#756B69]">
                                24 Admiralty Way, Lekki Phase 1, Lagos, Nigeria.
                            </p>
                        </div>

                        {/* Opening Hours */}
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-[#4A2C20]">
                                Opening Hours
                            </h3>
                            <ul className="space-y-1 text-[#756B69]">
                                <li>Mon - Fri: 9am - 7pm</li>
                                <li>Saturday: 9am - 6pm</li>
                                <li>Sunday: Closed</li>
                            </ul>
                        </div>

                        {/* Directions */}
                        <a
                            href="https://www.google.com/maps/dir/?api=1&destination=24%20Admiralty%20Way%2C%20Lekki%20Phase%201%2C%20Lagos%2C%20Nigeria"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-[#4A2C20] px-6 py-3 font-medium text-white transition-colors duration-300 hover:bg-[#B68B55]"
                        >
                            Get Directions
                        </a>
                    </div>

                    {/* Google Maps */}
                    <div
                        data-aos="zoom-in"
                        className="min-h-[300px] overflow-hidden rounded-xl shadow-sm"
                    >
                        <iframe
                            src="https://www.google.com/maps?q=24%20Admiralty%20Way%2C%20Lekki%20Phase%201%2C%20Lagos%2C%20Nigeria&output=embed"
                            title="Salon location on Google Maps"
                            className="h-[350px] w-full border-0"
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
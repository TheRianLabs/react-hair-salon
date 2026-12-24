function Contact() {
    return (
        <section className="bg-[#F8F4F0] text-[#302A2B]" id="contact">
            <div className="mx-auto w-[90%] max-w-[1200px] py-16 lg:py-24">
                <div className="mb-8">
                    {/* <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B36]">Come say hello</p> */}
                    <h2 className="text-3xl font-semibold md:text-4xl">How to reach us</h2>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="flex flex-col items-start gap-6">
                        <div>
                            <h3 className="mb-2 text-xl font-semibold text-[#4A2C20]">Visit Our Salon</h3>
                            <p className="max-w-lg leading-relaxed text-[#756B69]">We're always happy to welcome you. Visit our salon and let us take care of your beauty needs.</p>
                        </div>
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-[#4A2C20]">Our Address</h3>
                            <p className="text-[#756B69]">24 Admiralty Way, Lekki Phase 1, Lagos, Nigeria.</p>
                        </div>
                        <div>
                            <h3 className="mb-2 text-lg font-semibold text-[#4A2C20]">Opening Hours</h3>
                            <ul className="space-y-1 text-[#756B69]">
                                <li>Mon - Fri: 9am - 7pm</li>
                                <li>Saturday: 9am - 6pm</li>
                                <li>Sunday: Closed</li>
                            </ul>
                        </div>
                        <a
                            href="https://www.google.com/maps/dir/?api=1&destination=24%20Admiralty%20Way%2C%20Lekki%20Phase%201%2C%20Lagos%2C%20Nigeria"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-[#4A2C20] px-6 py-3 font-medium text-white transition-colors duration-300 hover:bg-[#B68B55]"
                        >
                            Get Directions
                        </a>
                    </div>

                    <div  data-aos="zoom-in" className="min-h-[300px] overflow-hidden rounded-xl shadow-sm">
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
    )
}

export default Contact

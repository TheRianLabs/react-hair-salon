function Footer() {
    const currentYear = new Date().getFullYear()

    const footerLinks = [
        { label: 'Home', href: '#home' },
        { label: 'About Us', href: '#about' },
        { label: 'Services', href: '#services' },
        { label: 'Gallery', href: '#gallery' },
        { label: 'Reviews', href: '#reviews' },
        { label: 'Contact', href: '#contact' },
        { label: 'Book Appointment', href: '#appointment' },
    ]

    return (
        <footer className="bg-[#4A2C20] text-[#FFFCFA]">
            <div className="mx-auto w-[90%] max-w-[1200px] py-14 lg:py-16">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    <div className="flex flex-col gap-4">
                        <a href="#home" className="w-fit text-2xl font-semibold tracking-wide">Veloura</a>
                        <p className="max-w-xs text-sm leading-7 text-[#E2D3C5]">
                            Your beauty, our passion. Experience hair care and styling in a warm and welcoming environment.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-5 text-lg font-semibold">Opening Hours</h3>
                        <ul className="flex flex-col gap-3 text-sm text-[#E2D3C5]">
                            <li className="flex justify-between gap-3"><span>Monday - Friday</span><span>9am - 6pm</span></li>
                            <li className="flex justify-between gap-3"><span>Saturday</span><span>10am - 5pm</span></li>
                            <li className="flex justify-between gap-3"><span>Sunday</span><span>Closed</span></li>
                        </ul>
                    </div>

                    <nav aria-label="Footer navigation">
                        <h3 className="mb-5 text-lg font-semibold">Explore</h3>
                        <ul className="flex flex-col gap-3 text-sm text-[#E2D3C5]">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className="transition-colors hover:text-white">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h3 className="mb-5 text-lg font-semibold">Follow Us</h3>
                        <ul className="flex flex-col gap-3 text-sm text-[#E2D3C5]">
                            <li><a href="#" className="transition-colors hover:text-white">Instagram</a></li>
                            <li><a href="#" className="transition-colors hover:text-white">Facebook</a></li>
                            <li><a href="#" className="transition-colors hover:text-white">TikTok</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#80695B] pt-6 text-center text-sm text-[#E2D3C5] sm:flex-row sm:text-left">
                    <a href="tel:+2347069960293" className="transition-colors hover:text-white">+234 706 996 0293</a>
                    <p>&copy; {currentYear} Veloura. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer

import { useState, useEffect, useRef } from 'react'
import logo from '../assets/logo-brand/veloura_name.png'

const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
]

function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef(null);
    const buttonRef = useRef(null);

    const closeMenu = () => setMenuOpen(false)

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target)
            ) {
                closeMenu();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E5DCD5] bg-[#FFFCFA]/95 shadow-sm backdrop-blur">
                <div className="mx-auto flex h-20 w-[90%] max-w-[1200px] items-center justify-between">
                    <a href="#home" onClick={closeMenu} className="shrink-0" aria-label="Veloura home">
                        <img src={logo} alt="Veloura" className="w-40 sm:w-48" />
                    </a>

                    <button
                        type="button"
                        className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-md bg-[#4A2C20] transition-colors hover:bg-[#B68B55] lg:hidden"
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMenuOpen((open) => !open)}
                        ref={buttonRef}
                    >
                        <span className={`h-0.5 w-5 rounded-full bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
                        <span className={`h-0.5 w-5 rounded-full bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
                        <span className={`h-0.5 w-5 rounded-full bg-white transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                    </button>

                    <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
                        <ul className="flex items-center gap-5 text-sm font-medium text-[#302A2B] xl:gap-6">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className="transition-colors hover:text-[#9A6B36]">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                        <a href="#booking" className="whitespace-nowrap rounded-full bg-[#4A2C20] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B68B55]">
                            Book Appointment
                        </a>
                    </nav>
                </div>
            </header>

            
            {/* Backdrop */}
            {menuOpen && (
                <div
                    className="fixed inset-x-0 top-20 bottom-0 z-40 bg-black/30"
                    onClick={closeMenu}
                    aria-hidden="true"
                />
            )}

            
            {/* Mobile Navigation */}
            {menuOpen && (
                <nav 
                    id="mobile-navigation" 
                    className="fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col border-t border-[#E5DCD5] bg-[#FFFCFA] px-[5%] py-5 shadow-lg lg:hidden"
                    aria-label="Mobile navigation"
                    ref={menuRef}
                >
                    <ul className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-1">
                        {links.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} onClick={closeMenu} className="block rounded-md px-3 py-3 font-medium text-[#302A2B] transition-colors hover:bg-[#F8F4F0] hover:text-[#9A6B36]">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        <li className="mt-auto pt-6">
                            <a href="#booking" onClick={closeMenu} className="block rounded-md bg-[#4A2C20] px-4 py-3 text-center font-medium text-white transition-colors hover:bg-[#B68B55]">
                                Book Appointment
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </>
    )
}

export default Header

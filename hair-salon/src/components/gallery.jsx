import photo1 from '../assets/gallery/photo1.webp'
import photo2 from '../assets/gallery/photo2.webp'
import photo3 from '../assets/gallery/photo3.webp'
import photo4 from '../assets/gallery/photo4.webp'

function Gallery() {
    const photos = [
        { img: photo1, id: 1, alt: 'Hair styling look from the Veloura gallery' },
        { img: photo2, id: 2, alt: 'Finished hairstyle from the Veloura gallery' },
        { img: photo3, id: 3, alt: 'Hair inspiration from the Veloura gallery' },
        { img: photo4, id: 4, alt: 'Salon hairstyle from the Veloura gallery' },
    ]

    return (
        <section id="gallery" className="bg-[#FFFCFA] py-16 text-[#302A2B] lg:py-24">
            <div className="mx-auto w-[90%] max-w-[1200px]">
                <div className="mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B36]">Our work</p>
                    <h2 className="text-3xl font-semibold md:text-4xl">The Veloura Gallery</h2>
                </div>

                <div className="grid grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4 md:gap-5">
                    {photos.map((photo, index) => (
                        <div
                            key={photo.id}
                            data-aos="zoom-in"
                            data-aos-delay={index * 100}
                            className={`group min-h-36 overflow-hidden rounded-lg md:min-h-0 ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''} ${index === 1 ? 'md:col-span-2' : ''}`}
                        >
                            <img
                                src={photo.img}
                                alt={photo.alt}
                                loading="lazy"
                                className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${index === 0 ? 'aspect-[4/3] md:aspect-auto' : 'aspect-square md:aspect-auto'}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Gallery

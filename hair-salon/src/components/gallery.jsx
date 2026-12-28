import { useEffect, useState } from 'react'
import photo1 from '../assets/gallery/photo1.webp'
import photo2 from '../assets/gallery/photo2.webp'
import photo3 from '../assets/gallery/photo3.webp'
import photo4 from '../assets/gallery/photo4.webp'

function Gallery() {
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    useEffect(() => {
        function handleKeyDown(e) {
            if (!selectedPhoto) return;

            const currentIndex = photos.findIndex(
                (photo) => photo.id === selectedPhoto.id
            );

            if (e.key === "Escape") {
                setSelectedPhoto(null);
            }

            if (e.key === "ArrowRight") {
                const nextIndex = (currentIndex + 1) % photos.length;
                setSelectedPhoto(photos[nextIndex]);
            }

            if (e.key === "ArrowLeft") {
                const previousIndex =
                    (currentIndex - 1 + photos.length) % photos.length;

                setSelectedPhoto(photos[previousIndex]);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedPhoto]);

    const photos = [
        { img: photo1, id: 1, alt: 'Hair styling look from the Veloura gallery' },
        { img: photo2, id: 2, alt: 'Finished hairstyle from the Veloura gallery' },
        { img: photo3, id: 3, alt: 'Hair inspiration from the Veloura gallery' },
        { img: photo4, id: 4, alt: 'Salon hairstyle from the Veloura gallery' },
        { img: photo1, id: 5, alt: 'Hair styling look from the Veloura gallery' },
        { img: photo2, id: 6, alt: 'Finished hairstyle from the Veloura gallery' },
        { img: photo3, id: 7, alt: 'Hair inspiration from the Veloura gallery' },
        { img: photo4, id: 8, alt: 'Salon hairstyle from the Veloura gallery' },
    ]

    return (
        <section id="gallery" className="bg-[#FFFCFA] py-16 text-[#302A2B] lg:py-24">
            <div className="mx-auto w-[90%] max-w-[1200px]">
                <div className="mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B36]">Our work</p>
                    <h2 className="text-3xl font-semibold md:text-4xl">The Veloura Gallery</h2>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
                    {photos.map((photo, index) => (
                        <div
                            key={photo.id}
                            data-aos="zoom-in"
                            data-aos-delay={index * 100}
                            className="group h-[260px] w-[220px] shrink-0 snap-start overflow-hidden rounded-lg sm:h-[320px] sm:w-[280px]"
                        >
                            <img
                                src={photo.img}
                                alt={photo.alt}
                                loading="lazy"
                                onClick={() => setSelectedPhoto(photo)}
                                role="button"
                                className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${index === 0 ? 'aspect-[4/3] md:aspect-auto' : 'aspect-square md:aspect-auto'}`}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {selectedPhoto && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setSelectedPhoto(null)}
                >
                    <button
                        type="button"
                        onClick={() => setSelectedPhoto(null)}
                        className="absolute right-5 top-5 text-3xl text-white"
                        aria-label="Close image preview"
                    >
                        &times;
                    </button>

                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            const currentIndex = photos.findIndex(
                                (photo) => photo.id === selectedPhoto.id
                            );
                            const previousIndex =
                                (currentIndex - 1 + photos.length) % photos.length;

                            setSelectedPhoto(photos[previousIndex]);
                        }}
                        className="absolute left-0 top-1/2 flex h-32 w-20 -translate-y-1/2 items-center justify-center rounded-md text-3xl text-white transition-all duration-200 hover:bg-white/20 active:scale-95"
                        aria-label="Previous image"
                    >
                        &#10094;
                    </button>

                    <img
                        src={selectedPhoto.img}
                        alt={selectedPhoto.alt}
                        className="max-h-[85vh] max-w-full rounded-lg object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />

                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            const currentIndex = photos.findIndex(
                                (photo) => photo.id === selectedPhoto.id
                            );
                            const nextIndex = (currentIndex + 1) % photos.length;

                            setSelectedPhoto(photos[nextIndex]);
                        }}
                        className="absolute right-0 top-1/2 flex h-32 w-20 -translate-y-1/2 items-center justify-center rounded-md text-3xl text-white transition-all duration-200 hover:bg-white/20 active:scale-95"
                        aria-label="Next image"
                    >
                        &#10095;
                    </button>
                </div>
            )}
        </section>
    )
}

export default Gallery

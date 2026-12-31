import { useState, useEffect, useRef } from "react"

function Reviews() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const touchStartX = useRef(null);

    const isPaused = isHovered || isFocused;

    const handleTouchStart = event => {
        touchStartX.current = event.touches[0].clientX;
    }

    const handleTouchEnd = event => {
        const touchEndX = event.changedTouches[0].clientX;

        const difference = touchStartX.current - touchEndX;

        if (difference > 50) {
            nextReview();
        } else if (difference < -50) {
            previousReview();
        }

        touchStartX.current = null;
    }

    useEffect(() => {
        if (isPaused) return;
        
        const timer = setInterval(() => {
            setCurrentIndex(prevIndex => {
                return prevIndex === reviews.length - 1 
                    ? 0 
                    : prevIndex + 1;
            });
        }, 6000);

        return () => {
            clearInterval(timer);
        }

    }, [currentIndex, isPaused]);

    const reviews = [
        {
            id: 1,
            name: 'Victory Benson',
            role: 'Regular Client',
            rating: 5,
            message: 'I absolutely love the experience. The staff were incredibly welcoming, and the service was exceptional.'
        },
        {
            id: 2,
            name: 'Sarah Davison',
            role: 'Regular Client',
            rating: 5,
            message: `Beautiful salon, professional staff and amazing service. I'll definitely be coming back.`
        },
        {
            id: 3,
            name: 'Favor Ani',
            role: 'New Client',
            rating: 5,
            message: 'Every visit is wonderful. I always leave feeling confident and happy with my hair.'
        },
    ]

    function previousReview() {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        } else {
            setCurrentIndex(reviews.length - 1);
        }
    }

    function nextReview() {
        if (currentIndex < reviews.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setCurrentIndex(0)
        }
    }
    

    return(
        <section id="reviews" className="bg-[#F8F4F0] py-16 text-[#302A2B] lg:py-24">
            <div className="mx-auto mb-8 w-[90%] max-w-[1200px]">
                {/* <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B36]">Kind words</p> */}
                <h2 className="text-3xl font-semibold md:text-4xl">What Our Clients Say</h2>
            </div>

            <div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}

                onFocusCapture={() => setIsFocused(true)}
                onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setIsFocused(false);
                    }
                }}

                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >

                <div className="w-[90%] max-w-[1200px] mx-auto flex gap-3">

                    {reviews[currentIndex] && (
                        <div key={reviews[currentIndex].id} className="flex h-[260px] flex-1 flex-col overflow-hidden rounded-xl bg-[#FFFCFA] p-6 shadow-sm sm:h-[220px]">
                            <div className="flex flex-col gap-1 mb-4">
                                <p className="text-xl font-semibold text-[#4A2C20]">{reviews[currentIndex].name}</p>
                                <p className="text-xs font-semibold">{reviews[currentIndex].role}</p>
                            </div>
                            <p className="mb-4 leading-relaxed text-[#756B69]">{reviews[currentIndex].message}</p>
                            <p className="mt-auto tracking-widest text-[#B68B55]" aria-label={`${reviews[currentIndex].rating} out of 5 stars`}>{'★'.repeat(reviews[currentIndex].rating)}</p>
                        </div>
                    )}
                </div>
                
                <div className="w-[90%] max-w-[1200px] mx-auto flex justify-between items-center mt-5">

                    <button 
                        type="button"
                        aria-label="Previous review"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C9BD] bg-[#FFFCFA] text-[#4A2C20] transition-colors hover:bg-[#4A2C20] hover:text-white"
                        onClick={previousReview}
                    >‹</button>

                    <button 
                        type="button"
                        aria-label="Next review"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C9BD] bg-[#FFFCFA] text-[#4A2C20] transition-colors hover:bg-[#4A2C20] hover:text-white"
                        onClick={nextReview}
                    >›</button>
                </div>
            </div>
        </section>
    )
}

export default Reviews
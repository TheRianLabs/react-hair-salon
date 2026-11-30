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
            name: 'Sarah James',
            role: 'Regular Client',
            rating: 5,
            message: `Beautiful salon, professional staff and amazing service. I'll definitely be coming back.`
        },
        {
            id: 3,
            name: 'Ada Gates',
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
        <section id="reviews" className="bg-[#F8F4F0] text-[#302A2B] py-20">
            <h2 className="w-[90%] max-w-[1200px] mx-auto text-3xl font-semibold pb-8">Reviews</h2>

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
                        <div key={reviews[currentIndex].id} className="bg-[#FFFCFA] p-5 rounded-md flex-1 flex flex-col h-[260px] sm:h-[220px] overflow-hidden">
                            <div className="flex flex-col gap-1 mb-4">
                                <p className="text-2xl font-semibold">{reviews[currentIndex].name}</p>
                                <p className="text-xs font-semibold">{reviews[currentIndex].role}</p>
                            </div>
                            <p className="text-sm mb-4">{reviews[currentIndex].message}</p>
                            <p className="mt-auto">{reviews[currentIndex].rating}</p>
                        </div>
                    )}
                </div>
                
                <div className="w-[90%] max-w-[1200px] mx-auto flex justify-between items-center mt-5">

                    <button 
                        className="flex items-center justify-center w-10 h-10 p-3 border-2 rounded-[50%] border-[#a7a1a2] text-[#302A2B] bg-[#FFFCFA]"
                        onClick={previousReview}
                    >L</button>

                    <button 
                        className="flex items-center justify-center w-10 h-10 p-3 border-2 rounded-[50%] border-[#a7a1a2] text-[#302A2B] bg-[#FFFCFA]" 
                        onClick={nextReview}
                    >R</button>
                </div>
            </div>
        </section>
    )
}

export default Reviews
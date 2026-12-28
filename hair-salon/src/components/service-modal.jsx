import { useEffect, useState } from "react";
import services from "../data/services";

function ServiceModal({
    isOpen,
    onClose,
    initialServiceId,
    selectedServices,
    setSelectedServices,
    onConfirm,
    onBookService,
    startInMultiSelect = false
}) {
    const [activeCategory, setActiveCategory] = useState("");
    const [isMultiSelect, setIsMultiSelect] = useState(false);

    // Set the initially selected category when the modal opens
    useEffect(() => {
        if (isOpen) {
            const initialService = services.find(
                (service) => service.id === initialServiceId
            );

            setActiveCategory(initialService?.title || "All");
            setIsMultiSelect(startInMultiSelect);
        }
    }, [isOpen, initialServiceId]);

    // Prevent background scrolling while the modal is open
    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = "hidden";

        return () => {
        document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const categories = [
        "All",
        ...services.map((service) => service.title),
    ];

    const displayedServices =
        activeCategory === "All"
        ? services
        : services.filter(
            (service) => service.title === activeCategory
        );

    const handleServiceSelection = (subService) => {
        setSelectedServices((prev) => {
            const alreadySelected = prev.some(
                (service) => service.id === subService.id
            );

            if (alreadySelected) {
                return prev.filter(
                    (service) => service.id !== subService.id
                );
            }

            return [...prev, subService];
        });
    };

    const totalPrice = selectedServices.reduce(
        (total, service) => total + service.price,
        0
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-label="Available salon services"
                className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#F8F4F0] shadow-2xl"
            >

                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-[#E5DAD0] p-5">
                    <div>
                        <h2 className="text-xl font-semibold text-[#4A2C20]">
                            Explore Our Services
                        </h2>
                        <p className="mt-1 text-sm text-[#756B69]">
                            Select a service or explore our available options.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        aria-label="Close modal"
                        className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-[#4A2C20] transition hover:bg-[#EDE3DA]"
                    >
                        &times;
                    </button>
                </div>

                {/* Category Filters */}
                <div className="flex shrink-0 gap-2 overflow-x-auto overflow-y-hidden border-b border-[#E5DAD0] p-4">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                                activeCategory === category
                                ? "bg-[#4A2C20] text-white"
                                : "bg-white text-[#4A2C20] hover:bg-[#EDE3DA]"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Selection Button */}
                <div className="flex justify-end px-5 pt-4">
                    <button
                        onClick={() => {
                            setIsMultiSelect((prev) => !prev);
                            setSelectedServices([]);
                        }}
                        className="rounded-lg border border-[#4A2C20] px-4 py-2 text-sm font-medium text-[#4A2C20]"
                    >
                        {isMultiSelect ? "Exit Selection" : "Select Multiple"}
                    </button>
                </div>

                {/* Services Content */}
                <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
                    {displayedServices.map((service) => (
                        <div
                            key={service.id}
                            className="rounded-xl border border-[#E5DAD0] bg-white p-4"
                        >
                            <h3 className="mb-3 font-semibold text-[#4A2C20]">
                                {service.title}
                            </h3>

                            {service.subServices.map((subService) => (
                                <div
                                    key={subService.id}
                                    className="flex items-center justify-between border-t border-[#F0EAE5] py-4"
                                >
                                    <div className="flex items-center gap-3">
                                        {isMultiSelect && (
                                            <input
                                                type="checkbox"
                                                checked={selectedServices.some(
                                                    (service) => service.id === subService.id
                                                )}
                                                onChange={() => handleServiceSelection(subService)}
                                                className="h-4 w-4 accent-[#4A2C20]"
                                            />
                                        )}

                                        <div>
                                            <p className="font-medium text-[#302A2B]">
                                                {subService.name}
                                            </p>

                                            <p className="mt-1 text-sm text-[#756B69]">
                                                ₦{subService.price.toLocaleString("en-NG")}
                                            </p>
                                        </div>
                                    </div>

                                    {!isMultiSelect && (
                                        <button
                                            onClick={() => onBookService(subService)}
                                            className="rounded-lg bg-[#4A2C20] px-4 py-2 text-sm text-white"
                                        >
                                            Book
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                    ))}
                </div>

                {/* Selection Footer */}
                {isMultiSelect && (
                    <div className="flex items-center justify-between border-t border-[#E5DAD0] bg-white p-5">
                        <div>
                            <p className="text-sm text-[#756B69]">Total</p>
                            <p className="text-lg font-bold text-[#4A2C20]">
                                ₦{totalPrice.toLocaleString("en-NG")}
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <button
                                disabled={selectedServices.length === 0}
                                onClick={() => setSelectedServices([])}
                                className="rounded-lg border border-[#4A2C20] px-4 py-2 text-sm text-[#4A2C20] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Cancel
                            </button>

                            <button
                                disabled={selectedServices.length === 0}
                                onClick={() => {
                                    if (onConfirm) {
                                        onConfirm();
                                    } else if (onBookService) {
                                        onBookService(selectedServices);
                                    }
                                }}
                                className="rounded-lg bg-[#4A2C20] px-5 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {onConfirm ? "Confirm Selection" : "Book"}
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default ServiceModal;
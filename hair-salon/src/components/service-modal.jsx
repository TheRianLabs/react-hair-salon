import { useEffect, useState } from "react";
import services from "../data/services";

function ServiceModal({ isOpen, onClose, initialServiceId }) {
  const [activeCategory, setActiveCategory] = useState("");

  // Set the initially selected category when the modal opens
  useEffect(() => {
    if (isOpen) {
      const initialService = services.find(
        (service) => service.id === initialServiceId
      );

      setActiveCategory(initialService?.title || "All");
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
        <div className="flex gap-2 overflow-x-auto border-b border-[#E5DAD0] p-4">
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

        {/* Services Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">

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
                  <div>
                    <p className="font-medium text-[#302A2B]">
                      {subService.name}
                    </p>

                    <p className="mt-1 text-sm text-[#756B69]">
                      ₦{subService.price.toLocaleString("en-NG")}
                    </p>
                  </div>

                  {/* Selection and booking functionality comes next */}

                </div>
              ))}
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default ServiceModal;
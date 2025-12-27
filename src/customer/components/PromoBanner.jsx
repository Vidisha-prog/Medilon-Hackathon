import React from "react";
import docLeft from "../../assets/doc1.png";
import docRight from "../../assets/doc2.png";

export default function PromoBanner({ onAskClick }) {
  return (
    <div className="w-full bg-[#18b7a1] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* LEFT DOCTOR */}
          <div className="hidden lg:flex flex-shrink-0">
            <img
              src={docLeft}
              alt="Doctor Illustration"
              className="h-56 w-auto"
            />
          </div>

          {/* CENTER CONTENT */}
          <div className="flex-1 text-center">
            <h2 className="text-white text-2xl sm:text-3xl font-semibold mb-6">
              Buy Medicines Online
            </h2>

            {/* CTA */}
            <button
              onClick={onAskClick}
              className="mx-auto bg-white max-w-xl w-full sm:w-auto
                         rounded-xl px-8 py-4
                         shadow-lg text-gray-800 text-lg font-medium
                         hover:scale-[1.02] hover:shadow-xl
                         transition-all duration-200"
            >
              Why search?{" "}
              <span className="text-[#18b7a1] font-semibold">
                Just Ask!
              </span>
            </button>
          </div>

          {/* RIGHT DOCTOR */}
          <div className="hidden lg:flex flex-shrink-0">
            <img
              src={docRight}
              alt="Buy Medicines Online"
              className="h-56 w-auto"
            />
          </div>

        </div>
      </div>
    </div>
  );
}

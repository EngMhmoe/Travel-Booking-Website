//import Component UI
import Btn from "../../../UI/btn";

export default function DiscountBannerSection() {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-6">
        {/* Image Wrapper */}
        <div className="relative">
          {/* Background Image */}
          <div className="rounded-full overflow-hidden">
            <img
              src="/public/Images/ImgDiscount.jpg"
              alt="travel"
              className="w-full h-105 object-cover"
            />
          </div>

          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

          {/* Overlay Card */}
          <div className="absolute inset- -top-30 left-[50%] translate-x-[-50%] flex items-center justify-center w-full">
            <div className="bg-white/30 backdrop-blur-2xl rounded-tr-[120px] rounded-bl-[120px]  border border-black/5 shadow-xl shadow-black/50 xl:max-w-xl md:max-w-2xl   text-center p-10">
              <h2 className="text-3xl text-(--primary-color) font-bold">
                Special Offer For First Travelers
              </h2>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              <p className="text-(--primary-pera) mt-4 text-sm leading-relaxed">
                Enjoy exclusive discounts on your first booking with us.
                Discover amazing destinations and create unforgettable memories.
              </p>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              {/* Button */}
              <section className="flex justify-center">
                <Btn title="Book Now" href="/" />
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

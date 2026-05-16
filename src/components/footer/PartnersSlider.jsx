//import swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const Partners = () => {
  //Data logos
  const logos = [
    "/public/Images/ImgPartner1.png",
    "/public/Images/ImgPartner2.png",
    "/public/Images/ImgPartner3.png",
    "/public/Images/ImgPartner4.png",
    "/public/Images/ImgPartner1.png",
    "/public/Images/ImgPartner2.png",
    "/public/Images/ImgPartner3.png",
  ];

  ////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////

  //Start Styling Partners
  const Partners_Styling = {
    Styling1:
      "bg-white py-0 h-30 flex justify-center items-center absolute -top-17 left-0 rounded-tr-full rounded-br-full p-10",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "Swiper xl:max-w-5xl lg:max-w-3xl md:max-w-2xl sm:max-w-md max-w-sm mx-auto cursor-grab",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3:
      "h-18 border-2 border-black/10 rounded-full transition duration-300",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////
  };

  return (
    <section className={Partners_Styling.Styling1}>
      <div className={Partners_Styling.Styling2}>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={40}
          slidesPerView={6}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
        >
          {logos.map((logo, index) => (
            <SwiperSlide key={index}>
              <div className="flex">
                <img
                  src={logo}
                  alt="partner"
                  className={Partners_Styling.Styling3}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Partners;

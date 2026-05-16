//import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

//import Components
import TestimonialCard from "./TestimonialCard";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

const TestimonialSlider = () => {
  //Data TestimonialSlider
  const Data_TestimonialSlider = [
    {
      id: uuiDv4(),
      name: "Diana Carter",
      role: "Traveler",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      text: "Amazing experience! Everything was perfectly organized and the trip exceeded all expectations.",
    },
    {
      id: uuiDv4(),
      name: "Brandon Wigfall",
      role: "Explorer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      text: "Professional service and unforgettable memories. I highly recommend booking your next journey here.",
    },

    {
      id: uuiDv4(),
      name: "Brandon Wigfall",
      role: "Explorer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      text: "Professional service and unforgettable memories. I highly recommend booking your next journey here.",
    },
  ];

  return (
    <Swiper
      slidesPerView={1}
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={20}
      loop
      navigation={{
        nextEl: ".custom-next",
        prevEl: ".custom-prev",
      }}
      pagination={{
        el: ".custom-pagination4",
        clickable: true,
      }}
      autoplay={{ delay: 3000 }}
      breakpoints={{
        0: { slidesPerView: 1 },
        620: { slidesPerView: 1 },
        1024: { slidesPerView: 2 },
      }}
    >
      {Data_TestimonialSlider.map((item) => (
        <SwiperSlide key={item.id}>
          <TestimonialCard data={item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSlider;

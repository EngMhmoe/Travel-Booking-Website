//import Components
import SwiperSlid_Card from "./DestinationsSwiperSlid_Card";

//import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function App_Slider() {
  //Start Data destinations
  const Data_destinations = [
    {
      id: uuiDv4(),
      title: "London City Discovery",
      location: "London, UK",
      image: "/public/Images/destinations6.webp",
      rating: 4.6,
      reviews: "2.9k",
      price: 1100,
      tours: 26,
      hotels: 35,
      transports: 17,
    },

    {
      id: uuiDv4(),
      title: "Dubai Luxury Experience",
      location: "Dubai, UAE",
      image: "/public/Images/destination1.avif",
      rating: 4.8,
      reviews: "3.2k",
      price: 850,
      tours: 24,
      hotels: 40,
      transports: 15,
    },

    {
      id: uuiDv4(),
      title: "Paris Romantic Escape",
      location: "Paris, France",
      image: "/public/Images/destination2.jpg",
      rating: 4.7,
      reviews: "2.8k",
      price: 1200,
      tours: 18,
      hotels: 32,
      transports: 12,
    },

    {
      id: uuiDv4(),
      title: "Maldives Beach Retreat",
      location: "Maldives",
      image: "/public/Images/destination4.webp",
      rating: 4.9,
      reviews: "4.5k",
      price: 2100,
      tours: 10,
      hotels: 18,
      transports: 8,
    },

    {
      id: uuiDv4(),
      title: "Istanbul Cultural Trip",
      location: "Istanbul, Turkey",
      image: "/public/Images/destination3.webp",
      rating: 4.6,
      reviews: "2.1k",
      price: 540,
      tours: 30,
      hotels: 25,
      transports: 20,
    },

    {
      id: uuiDv4(),
      title: "Rome Historical Journey",
      location: "Rome, Italy",
      image: "/public/Images/destinations5.webp",
      rating: 4.7,
      reviews: "3k",
      price: 980,
      tours: 22,
      hotels: 27,
      transports: 14,
    },
  ];

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={20}
      loop
      navigation={{
        nextEl: ".custom-next",
        prevEl: ".custom-prev",
      }}
      pagination={{
        el: ".custom-pagination1",
        clickable: true,
      }}
      autoplay={{ delay: 2000 }}
      breakpoints={{
        0: { slidesPerView: 1 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      }}
      className="relative"
    >
      {Data_destinations.map((item) => (
        <SwiperSlide key={item.id}>
          <SwiperSlid_Card item={item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

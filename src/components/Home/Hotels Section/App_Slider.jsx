//import Components
import HotelsSwiperSlid_Card from "./HotelsSwiperSlid_Card";

//import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

//
import { DataHotels } from "./DataHotels";

export default function App_Slider({ AddToCart, isCartActive }) {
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
        el: ".custom-pagination2",
        clickable: true,
      }}
      autoplay={{ delay: 2000 }}
      breakpoints={{
        0: { slidesPerView: 1 },
        620: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      }}
      className="relative"
    >
      {DataHotels.map((item) => (
        <SwiperSlide key={item.id}>
          <HotelsSwiperSlid_Card
            item={item}
            AddToCart={() => AddToCart(item.id)}
            isCartActive={isCartActive}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

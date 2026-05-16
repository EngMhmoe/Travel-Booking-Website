//import Component
import CarSwiperSlid_Card from "./CarSwiperSlid_Card";

//import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function App_Slider() {
  //Data cars
  const Data_cars = [
    {
      id: uuiDv4(),
      name: "Mercedes Benz C300",
      location: "New York, USA",
      price: 58,
      model: 2025,
      people: 4,
      type: "Hybrid",
      transmission: "Automatic",
      image:
        "https://th.bing.com/th/id/OIP.F3MsgJzAhUreDOHyr4uO6wHaEK?w=317&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      tag: "Excellent",
      badge: "25% Save",
      rate: 4.8,
      reviews: 2.5,
    },

    {
      id: uuiDv4(),
      name: "Audi RS6",
      location: "California, USA",
      price: 62,
      model: 2025,
      people: 4,
      type: "Hybrid",
      transmission: "Automatic",
      image:
        "https://th.bing.com/th/id/OIP.F3MsgJzAhUreDOHyr4uO6wHaEK?w=317&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      tag: "Excellent",
      rate: 4.8,
      reviews: 2.5,
    },

    {
      id: uuiDv4(),
      name: "Ford Mustang",
      location: "Texas, USA",
      price: 45,
      model: 2025,
      people: 4,
      type: "Hybrid",
      transmission: "Automatic",
      image:
        "https://th.bing.com/th/id/OIP.F3MsgJzAhUreDOHyr4uO6wHaEK?w=317&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      tag: "Excellent",
      badge: "Featured",
      rate: 4.8,
      reviews: 2.5,
    },

    {
      id: uuiDv4(),
      name: "Ford Mustang",
      location: "Texas, USA",
      price: 45,
      model: 2025,
      people: 4,
      type: "Hybrid",
      transmission: "Automatic",
      image:
        "https://th.bing.com/th/id/OIP.F3MsgJzAhUreDOHyr4uO6wHaEK?w=317&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      tag: "Excellent",
      badge: "populate",
      rate: 4.8,
      reviews: 2.5,
    },

    {
      id: uuiDv4(),
      name: "Ford Mustang",
      location: "Texas, USA",
      price: 45,
      model: 2025,
      people: 4,
      type: "Hybrid",
      transmission: "Automatic",
      image:
        "https://th.bing.com/th/id/OIP.F3MsgJzAhUreDOHyr4uO6wHaEK?w=317&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
      tag: "Excellent",
      badge: "populate",
      rate: 4.8,
      reviews: 2.5,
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
        el: ".custom-pagination3",
        clickable: true,
      }}
      autoplay={{ delay: 2000 }}
      breakpoints={{
        0: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      }}
      className="relative"
    >
      {Data_cars.map((item, index) => (
        <SwiperSlide key={index}>
          <CarSwiperSlid_Card car={item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

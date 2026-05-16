//import Component
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import React Icons
import {
  FaStar,
  FaBed,
  FaPlaneDeparture,
  FaUtensils,
  FaCar,
  FaArrowRight,
} from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";

const BookingSummary = ({ handleSubmit }) => {
  //
  const bookings = [
    {
      id: 1,
      type: "Hotel",
      icon: <FaBed />,
      title: "Royal Palm Resort",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      rating: "4.9",

      price: 420,
      quantity: 3,
      discount: 30,

      location: "25/B Milford Road, New York",
      tag: "Excellent",
      badge: "25% Save",
      rate: 4.8,
      reviews: 2.5,

      info: [
        ["Check In", "12 Jun 2025 at 10:10 AM"],
        ["Check Out", "17 Jun 2025 at 10:10 AM"],
        ["Room Type", "Deluxe Room"],
        ["Room", "3 Rooms"],
        ["Room Price", "$120 / Night"],
        ["Adults", "2"],
        ["Children", "1"],
        ["Stay", "5 Nights"],
      ],
    },

    {
      id: 2,
      type: "Tour",
      icon: <FaPlaneDeparture />,
      title: "Desert Safari Adventure",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      rating: "4.8",

      price: 520,
      quantity: 4,
      discount: 50,

      location: "25/B Milford Road, New York",
      tag: "Excellent",
      badge: "populate",
      rate: 4.8,
      reviews: 2.5,

      info: [
        ["Check In", "12 Jun 2025 at 10:10 AM"],
        ["Check Out", "17 Jun 2025 at 10:10 AM"],
        // ["Tour Date", "13 Jun 2025"],
        // ["Pickup Time", "10:00 AM"],
        ["Tour Type", "Adventure"],
        ["Tour", "4 Tours"],
        ["Tour Price", "$125 / Person"],
        ["Adults", "2"],
        ["Children", "0"],
        ["Duration", "8 Hours"],
      ],
    },

    {
      id: 3,
      type: "Restaurant",
      icon: <FaUtensils />,
      title: "Sea View Restaurant",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      rating: "4.7",

      price: 400,
      quantity: 1,
      discount: 10,

      location: "25/B Milford Road, New York",
      tag: "Excellent",
      badge: null,
      rate: 4.8,
      reviews: 2.5,

      info: [
        ["Check In", "12 Jun 2025 at 10:10 AM"],
        ["Check Out", "17 Jun 2025 at 10:10 AM"],
        // ["Reservation", "13 Jun 2025"],
        // ["Time", "08:00 PM"],
        ["Meal Type", "Dinner"],
        ["Restaurant", "1 Restaurant"],
        ["Meal Price", "$45 / Person"],
        ["Adults", "2"],
        ["Children", "0"],
        ["Duration", "2 Hours"],
      ],
    },

    {
      id: 4,
      type: "Transport",
      icon: <FaCar />,
      title: "Luxury Airport Pickup",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
      rating: "5.0",

      price: 220,
      quantity: 7,
      discount: 90,

      location: "25/B Milford Road, New York",
      tag: "Excellent",
      badge: null,
      rate: 4.8,
      reviews: 2.5,

      info: [
        ["Check In", "12 Jun 2025 at 10:10 AM"],
        ["Check Out", "17 Jun 2025 at 10:10 AM"],
        // ["Pickup Date", "12 Jun 2025"],
        // ["Pickup Time", "07:30 AM"],
        ["Vehicle Type", "SUV"],
        ["Transport", "7 Transport"],
        ["Trip Price", "$120"],
        ["Adults", "2"],
        ["Children", "1"],
        ["Trip Time", "45 Min"],
      ],
    },
  ];

  // ==========================
  // CALCULATIONS
  // ==========================
  const subtotal = bookings.reduce((acc, item) => acc + item.price, 0);

  const discount = bookings.reduce((acc, item) => acc + item.discount, 0);

  const tax = subtotal * 0.1;

  const total = subtotal - discount + tax;

  return (
    <div className="sticky top-30 bg-(--secondary-color) rounded-4xl shadow shadow-red-300 sm:p-6 p-4 space-y-7">
      {/* Header */}
      <div>
        {/* ===== Component Header_Title_MainTitle ===== */}
        <Header_Title_MainTitle
          title={"Reservation Summary"}
          mainTitle1={"Booking Summary"}
        />

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <p className="mt-2">
          Review all selected services before completing payment.
        </p>
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* All Items */}
      <div className="space-y-15">
        {bookings.map((item) => (
          <div
            key={item.id}
            className="border-b-2 border-(--primary-color) pb-15 last:border-0 last:pb-5"
          >
            {/* TOP */}
            <div className="flex flex-col gap-4 relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-60 rounded-[50px] rounded-bl-none object-cover"
              />

              {/* Badge */}
              {item.badge && (
                <span
                  className={
                    "absolute top-4 right-4 bg-linear-to-r from-red-500 to-(--primary-color) text-white text-xs font-bold px-3 py-1 rounded-full rounded-bl-none"
                  }
                >
                  {item.badge}
                </span>
              )}

              {/* //////////////////////////////////////////////////////////////// */}
              {/* //////////////////////////////////////////////////////////////// */}

              <div className="flex-1">
                <div className="flex items-center gap-2 text-lg font-bold text-(--primary-color)">
                  <div className="text-(--primary-pera)">{item.icon}</div>
                  {item.type}
                </div>

                {/* //////////////////////////////////////////////////////////////// */}
                {/* //////////////////////////////////////////////////////////////// */}

                <h3 className="font-bold text-[24px] text-(--primary-pera) text-shadow-lg text-shadow-black/15  mb-2">
                  {item.title}
                </h3>

                {/* //////////////////////////////////////////////////////////////// */}
                {/* //////////////////////////////////////////////////////////////// */}

                {/* Date */}
                <p
                  className={
                    "flex items-center gap-1 text-md font-semibold text-(--primary-pera)"
                  }
                >
                  <CiLocationOn
                    className={"text-(--primary-color) text-xl font-bold"}
                  />
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
                  {item.location}
                </p>

                {/* //////////////////////////////////////////////////////////////// */}
                {/* //////////////////////////////////////////////////////////////// */}

                {/* Rating */}
                <section
                  className={
                    "flex items-center sm:gap-2 gap-1 sm:text-md text-sm font-semibold text-(--primary-pera) mt-5"
                  }
                >
                  <div
                    className={
                      "flex items-center gap-1 rounded-full rounded-bl-none bg-(--primary-color2) font-bold text-[#ffffff] w-fit py-[0.5px] px-2  text-sm"
                    }
                  >
                    ☆ {item.rate}
                  </div>

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

                  <h2 className={"text-(--primary-color)"}>{item.tag}</h2>

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

                  <h2>({item.reviews}K Reviews)</h2>
                </section>
              </div>
            </div>

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            {/* ORDER INFO */}
            <div className="mt-7">
              <h4 className="font-bold text-(--primary-color2) text-2xl text-shadow-sm text-shadow-black/35 mb-4 border-b border-black/40 pb-3">
                Order Info
              </h4>

              {/* //////////////////////////////////////////////////////////////// */}
              {/* //////////////////////////////////////////////////////////////// */}

              <div className="space-y-4">
                {item.info.map((row, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <span className="font-semibold">{row[0]}:</span>

                    {/* //////////////////////////////////////////////////////////////// */}
                    {/* //////////////////////////////////////////////////////////////// */}

                    <span>{row[1]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <div className="space-y-5">
        {/* Header */}
        <div className="border-b border-black/40 pb-3 text-2xl font-bold text-(--primary-color)">
          <h1>Booking Payment</h1>
        </div>

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        {/* Rows */}
        <div className="space-y-4 pt-2 font-semibold">
          {/* Subtotal */}
          <div className="flex justify-between items-center">
            <span>Subtotal :</span>

            <span className="font-bold">${subtotal.toFixed(2)}</span>
          </div>

          {/* //////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////// */}

          {/* Discount */}
          <div className="flex justify-between items-center">
            <span>Discount :</span>

            <span className="font-bold">${discount.toFixed(2)}</span>
          </div>

          {/* //////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////// */}

          {/* Tax */}
          <div className="flex justify-between items-center">
            <span>Tax / VAT :</span>

            <span className="font-bold">${tax.toFixed(2)}</span>
          </div>

          {/* //////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////// */}

          {/* UBI */}
          <div className="flex justify-between items-center">
            <span>UBI Fees :</span>

            <span className="font-bold">Included</span>
          </div>
        </div>

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        {/* Divider */}
        <div className="border-t border-(--primary-color) pt-5">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold">Total Amount :</span>

            <span className="text-xl font-bold text-(--primary-color2)">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        {/* Button */}
        <button
          onClick={handleSubmit}
          className="group bg-(--primary-color2) hover:bg-(--primary-pera) text-white py-3 px-7 rounded-3xl rounded-bl-none cursor-pointer font-semibold
            flex items-center text-lg justify-center gap-3 duration-1000 transition mt-13 shadow shadow-red-300"
        >
          Confirm Booking
          {/* //////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////// */}
          <div className="bg-white p-0.5 rounded-full">
            <FaArrowRight className="duration-1000 text-(--primary-color) group-hover:scale-115 group-hover:-rotate-90" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default BookingSummary;

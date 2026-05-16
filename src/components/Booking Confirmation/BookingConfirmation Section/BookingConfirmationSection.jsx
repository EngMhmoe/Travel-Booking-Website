//import Components
import SuccessSection from "./Success Section/SuccessSection";
import BookingSummary from "./BookingSummary Section/BookingSummary";

const BookingConfirmationSection = () => {
  // const booking = {
  //   id: "#124586",
  //   hotelName: "Roltak Hotel & Resort",
  //   address: "25/B Milford Road, New York",
  //   type: "5 Star Hotel",
  //   roomType: "King Luxury Room",
  //   rooms: 2,
  //   adults: 4,
  //   childs: 2,
  //   stay: "5 Nights",
  //   price: "$250",
  //   checkIn: "20 Aug 2025 - 10:10 AM",
  //   checkOut: "25 Aug 2025 - 10:10 AM",
  //   name: "Nikola Jonson",
  //   email: "jonson@example.com",
  //   phone: "+2 134 562 458",
  //   paymentStatus: "Completed",
  //   paymentMethod: "Visa Card",
  //   tax: "10%",
  //   total: "$51543.00",
  //   services: ["Breakfast", "Airport Pickup", "Room Cleaning", "Parking"],
  // };

  const booking = {
    id: "#Trip-2025-7845",
    hotelName: "Sunrise Grand Resort & Spa",
    address: "Sharm El Sheikh, Egypt",
    type: "5 Star Beach Resort",
    roomType: "Deluxe Sea View Room",
    rooms: 2,
    adults: 4,
    childs: 1,
    stay: "4 Nights",
    price: "$320",
    checkIn: "18 Sep 2025 - 02:00 PM",
    checkOut: "22 Sep 2025 - 12:00 PM",

    name: "Ahmed Mohamed",
    email: "ahmed@gmail.com",
    phone: "+20 1012345678",

    paymentStatus: "Paid Successfully",
    paymentMethod: "Visa Ending 4582",
    tax: "$55",
    total: "$1,335",

    services: [
      "Airport Pickup",
      "Daily Breakfast",
      "Free WiFi",
      "Private Beach Access",
    ],
  };

  return (
    <div className="max-w-7xl mx-auto space-y-30 text-(--primary-pera)">
      <SuccessSection />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <BookingSummary booking={booking} />
    </div>
  );
};

export default BookingConfirmationSection;

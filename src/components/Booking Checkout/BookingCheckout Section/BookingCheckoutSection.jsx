//import react Hooks
import { useState } from "react";

//import Components
import BookingForm from "./BookingForm";
import PaymentSection from "./PaymentSection";
import BookingSummary from "./BookingSummary";

//import BookingCheckout Dada
import { bookingItems } from "../../../Data/BookingCheckoutSection/bookingData";
import { calculateTotal } from "../../../Data/BookingCheckoutSection/calculateTotal";

//import framer-motion
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  //
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });

  //
  const [paymentMethod, setPaymentMethod] = useState("card");

  //
  const [cardData, setCardData] = useState({});

  //
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //
  const handleCardChange = (e) => {
    setCardData({
      ...cardData,
      [e.target.name]: e.target.value,
    });
  };

  ///////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////

  //
  const Navigate = useNavigate();
  //
  const handleSubmit = () => {
    if (!formData.firstName || !formData.email || !formData.phone) {
      alert("Please fill all required fields.");
      return;
    }

    // alert("Booking Confirmed Successfully!");
    Navigate("/BookingConfirmation_page");
  };

  //
  const totals = calculateTotal(bookingItems);

  return (
    <div className="max-w-7xl mx-auto grid lg:grid-cols-3 md:grid-cols-2 lg:gap-8 gap-5 text-(--primary-pera)">
      {/* LEFT SIDE */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 20 }}
        transition={{ duration: 3 }}
        className="space-y-10 lg:col-span-2 w-full"
      >
        <BookingForm formData={formData} handleChange={handleChange} />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        <PaymentSection
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          cardData={cardData}
          handleCardChange={handleCardChange}
          handleSubmit={handleSubmit}
        />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* <button
          type="submit"
          onClick={handleSubmit}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:scale-105 transition"
        >
          Confirm Booking
        </button> */}
      </motion.div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* RIGHT SIDE */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 20 }}
        transition={{ duration: 3 }}
        className="sticky top-50 w-full"
      >
        <BookingSummary
          items={bookingItems}
          totals={totals}
          handleSubmit={handleSubmit}
        />
      </motion.div>
    </div>
  );
};

export default CheckoutPage;

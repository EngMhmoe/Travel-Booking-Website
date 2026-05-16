import { motion } from "framer-motion";

//import React Icons
import BookingInfo from "./BookingInfo";
import HotelInfo from "./HotelInfo";
import BillingInfo from "./BillingInfo";
import DateInfo from "./DateInfo";
import ExtraServices from "./ExtraServices";
import OrderInfo from "./OrderInfo";
import ActionButtons from "./ActionButtons";

const BookingSummary = ({ booking }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 30, y: 0 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      className="bg-(--secondary-color) sm:rounded-[80px] rounded-4xl shadow-xl shadow-orange-500/50 sm:p-10 py-8 px-4 text-center"
    >
      <h2 className="md:text-4xl sm:text-3xl lg:text-5xl text-3xl font-bold text-(--primary-color) text-center mb-15">
        Booking Summary ({booking.id})
      </h2>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <div className="grid md:grid-cols-2 lg:gap-10 gap-5">
        {/* Section Left */}
        <div className="flex flex-col gap-15">
          <BookingInfo booking={booking} />

          {/* ////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////// */}

          <section className="flex flex-col gap-20">
            <DateInfo booking={booking} />
            <BillingInfo booking={booking} />
          </section>
        </div>

        {/* ////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////// */}

        {/* Section Right */}
        <div className="flex flex-col gap-45">
          <HotelInfo booking={booking} />

          {/* ////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////// */}

          <div className="flex flex-col gap-15">
            <ExtraServices booking={booking} />
            <OrderInfo booking={booking} />
          </div>
        </div>
      </div>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <ActionButtons />
    </motion.div>
  );
};

export default BookingSummary;

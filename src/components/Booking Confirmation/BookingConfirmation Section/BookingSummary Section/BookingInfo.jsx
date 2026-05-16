//import Component InfoRow
import InfoRow from "./InfoRow";

const BookingInfo = ({ booking }) => {
  return (
    <div>
      <h3 className="text-start border-b-2 border-black/15 pb-3 font-bold text-2xl text-(--primary-color2) mb-4">
        Booking Info
      </h3>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <InfoRow label="Room Type" value={booking.roomType} />
      <InfoRow label="Rooms" value={booking.rooms} />
      <InfoRow label="Room Price" value={booking.price} />
      <InfoRow label="Adults" value={booking.adults} />
      <InfoRow label="Childs" value={booking.childs} />
      <InfoRow label="Stay" value={booking.stay} />
    </div>
  );
};

export default BookingInfo;

//import Component InfoRow
import InfoRow from "./InfoRow";

const DateInfo = ({ booking }) => {
  return (
    <div>
      <h3 className="text-start border-b-2 border-black/15 pb-3 font-bold text-2xl text-(--primary-color2) mb-4">
        Booking Date <span className="text-(--primary-pera)">&</span> Time
      </h3>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <InfoRow label="Check In" value={booking.checkIn} />
      <InfoRow label="Check Out" value={booking.checkOut} />
    </div>
  );
};

export default DateInfo;

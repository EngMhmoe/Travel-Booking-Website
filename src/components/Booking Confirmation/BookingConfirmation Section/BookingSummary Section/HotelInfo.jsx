//import Component InfoRow
import InfoRow from "./InfoRow";

const HotelInfo = ({ booking }) => {
  return (
    <div>
      <h3 className="text-start border-b-2 border-black/15 pb-3 font-bold text-2xl text-(--primary-color2) mb-4">
        Hotel Info
      </h3>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <InfoRow label="Hotel Name" value={booking.hotelName} />
      <InfoRow label="Address" value={booking.address} />
      <InfoRow label="Type" value={booking.type} />
    </div>
  );
};

export default HotelInfo;

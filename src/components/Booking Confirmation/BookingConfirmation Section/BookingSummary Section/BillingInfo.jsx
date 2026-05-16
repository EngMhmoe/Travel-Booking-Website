//import Component InfoRow
import InfoRow from "./InfoRow";

const BillingInfo = ({ booking }) => {
  return (
    <div>
      <h3 className="text-start border-b-2 border-black/15 pb-3 font-bold text-2xl text-(--primary-color2) mb-4">
        Billing Info
      </h3>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <InfoRow label="Name" value={booking.name} />
      <InfoRow label="Email" value={booking.email} />
      <InfoRow label="Phone" value={booking.phone} />
    </div>
  );
};

export default BillingInfo;

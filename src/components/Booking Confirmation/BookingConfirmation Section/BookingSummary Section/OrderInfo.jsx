import InfoRow from "./InfoRow";

const OrderInfo = ({ booking }) => {
  return (
    <div>
      <h3 className="text-start border-b-2 border-black/15 pb-3 font-bold text-2xl text-(--primary-color2) mb-4">
        Order Info
      </h3>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <InfoRow label="Order Id" value={booking.id} />
      <InfoRow label="Payment Status" value={booking.paymentStatus} />
      <InfoRow label="Method" value={booking.paymentMethod} />
      <InfoRow label="Tax" value={booking.tax} />
      <InfoRow label="Total" value={booking.total} />
    </div>
  );
};

export default OrderInfo;

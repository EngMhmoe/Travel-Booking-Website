const ExtraServices = ({ booking }) => {
  return (
    <div>
      <h3 className="text-start border-b-2 border-black/15 pb-3 font-bold text-2xl text-(--primary-color2) mb-4">
        Extra Services
      </h3>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <div className="grid sm:grid-cols-2 gap-3">
        {booking.services.map((item, index) => (
          <div
            key={index}
            className="bg-red-200 h-fit text-red-500 rounded-2xl p-2.5 font-semibold hover:bg-(--primary-color2) hover:text-white duration-1000"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExtraServices;

import MapContainer from "../../../Contact US/Map Section/MapContainer";

const Map = () => (
  <div>
    <h2 className="font-semibold text-2xl text-(--primary-color) text-shadow-lg text-shadow-black/10 mb-7">
      Location Map
    </h2>

    {/* //////////////////////////////////////////////////////////////// */}
    {/* //////////////////////////////////////////////////////////////// */}

    <iframe
      className="w-full h-120 rounded-xl"
      src="https://maps.google.com/maps?q=SolomonR.GuggenheimMuseum&output=embed"
    />
  </div>
);

export default Map;

const GoogleMap = () => {
  return (
    <iframe
      className="w-full h-full"
      loading="lazy"
      src={`https://www.google.com/maps?q=Alexandria%20York&z=${15}&output=embed`}
    ></iframe>
  );
};

export default GoogleMap;

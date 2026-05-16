import TourCard from "./TourCard";

export default function ToursGrid({ toursData, AddToCart, AddToWishlist }) {
  return (
    <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-x-5 gap-y-10">
      {toursData.map((tour) => (
        <TourCard
          key={tour.id}
          tour={tour}
          AddToCart={AddToCart}
          AddToWishlist={AddToWishlist}
        />
      ))}
    </div>
  );
}

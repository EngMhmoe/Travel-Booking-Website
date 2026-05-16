import TransportsCard from "./TransportsCard";

export default function TransportsGrid({ tours }) {
  return (
    <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-x-5 gap-y-10">
      {tours.map((tour) => (
        <TransportsCard key={tour.id} item={tour} />
      ))}
    </div>
  );
}

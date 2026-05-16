//import Components
import SectionLeft from "./Section LEFT/SectionLeft";
import SectionRight from "./Section RIGHT/SectionRight";

const TourDetails = () => {
  const TourDataDetails = {
    id: 1,
    title: "Canada Historical Tour",
    category: "historical",
    price: 500,
    duration: "5days",
    durationLabel: "5 Days 4 Nights Trip",
    //
    Date: "25 Oct - 31 Oct",
    GroupSize: 40,
    TourType: "Historical Place",
    Description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
    //
    language: "english",
    attractions: ["museum"],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    rating: 5.0,
    reviews: 2.5,
    tag: "Excellent",
    places: 10,
    location: "25/B Milford Road, New York",
    badge: "25% Save",
  };

  return (
    <div className="max-w-7xl xl:m-auto mx-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-15">
        {/* Section LEFT */}
        <SectionLeft TourDataDetails={TourDataDetails} />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Section RIGHT */}
        <SectionRight />
      </div>
    </div>
  );
};

export default TourDetails;

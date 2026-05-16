//import Components UI
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import Component
import TeamCards from "./TeamCards";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

const TeamSection = () => {
  //Data TeamSection (1)
  const Data_TeamSection = [
    {
      id: uuiDv4(),
      name: "Sarah Johnson",
      role: "Travel Consultant",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    },

    {
      id: uuiDv4(),
      name: "Michael Carter",
      role: "Tour Manager",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },

    {
      id: uuiDv4(),
      name: "Emily Brown",
      role: "Customer Support",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    },

    {
      id: uuiDv4(),
      name: "David Wilson",
      role: "Travel Planner",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    },
  ];

  //Start Styling TeamSection (2)
  const TeamSection_Styling1 = "max-w-7xl mx-auto px-3";

  return (
    <section>
      <div className={TeamSection_Styling1}>
        {/* ===== Component Header_Title_MainTitle ===== */}
        <Header_Title_MainTitle
          title={"OUR TEAM"}
          mainTitle1={"Meet The"}
          mainTitle2={"Travel Experts"}
          mainTitle3={"Behind Your Journey"}
          M="auto"
          text={"center"}
        />

        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

        {/* Team Cards */}
        <TeamCards Data_TeamSection={Data_TeamSection} />
      </div>
    </section>
  );
};

export default TeamSection;

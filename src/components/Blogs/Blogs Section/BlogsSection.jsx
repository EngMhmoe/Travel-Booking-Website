//import component UI
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import component
import BlogCard from "./BlogCard";
import Pagination from "./Pagination";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function BlogsSection() {
  //Data Blogs (1)
  const Data_Blogs = [
    {
      id: uuiDv4(),
      image: "/public/Images/Tours4.jfif",
      date: "September 12, 2026",
      title: "Top 10 Hidden Beach Destinations You Must Visit This Summer",
    },

    {
      id: uuiDv4(),
      image: "/public/Images/Tours5.jfif",
      date: "September 18, 2026",
      title: "How To Plan The Perfect 7-Day Europe Trip On A Budget",
    },

    {
      id: uuiDv4(),
      image: "/public/Images/Tours6.jfif",
      date: "September 25, 2026",
      title:
        "Luxury Hotels vs Boutique Stays: Which One Fits Your Travel Style?",
    },
    {
      id: uuiDv4(),
      image: "/public/Images/Tours4.jfif",
      date: "September 12, 2026",
      title: "Top 10 Hidden Beach Destinations You Must Visit This Summer",
    },

    {
      id: uuiDv4(),
      image: "/public/Images/Tours5.jfif",
      date: "September 18, 2026",
      title: "How To Plan The Perfect 7-Day Europe Trip On A Budget",
    },

    {
      id: uuiDv4(),
      image: "/public/Images/Tours6.jfif",
      date: "September 25, 2026",
      title:
        "Luxury Hotels vs Boutique Stays: Which One Fits Your Travel Style?",
    },
  ];

  /*===========================================================================
  Start Styling BlogSection (2)
  =============================================================================*/
  const BlogSection_Styling = {
    Styling1: "max-w-7xl mx-auto xl:px-0 sm:px-6 px-3",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "grid lg:grid-cols-3 sm:grid-cols-2 gap-x-7 gap-y-15 mt-20 mb-15",
  };

  return (
    <section className={BlogSection_Styling.Styling1}>
      {/* ===== Component Header_Title_MainTitle ===== */}
      <Header_Title_MainTitle
        title={"TRAVEL BLOG"}
        mainTitle1={"Travel Tips, Guides"}
        mainTitle2={"&"}
        mainTitle3={"Destination Stories"}
        M="auto"
        text="center"
      />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Cards */}
      <div className={BlogSection_Styling.Styling2}>
        {Data_Blogs.map((blog) => (
          <BlogCard key={blog.id} {...blog} />
        ))}
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <Pagination />
    </section>
  );
}

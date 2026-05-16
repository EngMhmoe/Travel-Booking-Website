//import React Icons
import { FaUser, FaCommentDots, FaArrowRight } from "react-icons/fa";

//import react-router-dom
import { Link } from "react-router-dom";

const BlogCard = ({ image, date, title }) => {
  /*===========================================================================
  Start Styling BlogCard
  =============================================================================*/
  const BlogCard_Styling = {
    Styling1:
      "group bg-white rounded-[50px] rounded-t-[80px] shadow-lg overflow-hidden transition-all duration-1000 hover:shadow-2xl",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "relative overflow-hidden rounded-t-[80px] rounded-br-[90px]",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3:
      "w-full h-64 object-cover transition-transform duration-1000 group-hover:scale-110",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "absolute top-5 right-9 bg-linear-to-r from-(--primary-color2) to-(--primary-color) text-white text-xs font-bold px-3 py-1 rounded-full rounded-bl-none",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "p-6 space-y-4 font-semibold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "flex items-center gap-6 text-(--primary-pera) text-sm",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "flex items-center gap-2",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8: "text-(--primary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling9:
      "text-lg font-semibold leading-snug group-hover:text-(--primary-color) transition-colors duration-800",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling10:
      "flex items-center gap-2 w-fit bg-(--primary-color2) text-white px-5 py-2 rounded-full text-sm transition-all duration-800 hover:bg-(--primary-pera)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling11: "text-xs",
  };

  return (
    <div className={BlogCard_Styling.Styling1}>
      {/* Image */}
      <div className={BlogCard_Styling.Styling2}>
        <img src={image} alt="blog" className={BlogCard_Styling.Styling3} />

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Date Badge */}
        <span className={BlogCard_Styling.Styling4}>{date}</span>
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Content */}
      <div className={BlogCard_Styling.Styling5}>
        {/* Author & Comments */}
        <div className={BlogCard_Styling.Styling6}>
          <span className={BlogCard_Styling.Styling7}>
            <FaUser className={BlogCard_Styling.Styling8} />
            By Tripelo Guides
          </span>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          <span className={BlogCard_Styling.Styling7}>
            <FaCommentDots className={BlogCard_Styling.Styling8} />
            54K Reviews
          </span>
        </div>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Title */}
        <h3 className={BlogCard_Styling.Styling9}>{title}</h3>

        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
        {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

        {/* Button */}
        <Link to={"/BlogDetails_page"} className={BlogCard_Styling.Styling10}>
          Read More
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          <FaArrowRight className={BlogCard_Styling.Styling11} />
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;

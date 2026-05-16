//import Link in react-router-dom
import { Link } from "react-router-dom";

export default function TopNavBarIsNotToken({ Links_LoginANDSignUP }) {
  //Start Styling TopNavBarIsNotToken
  const TopNavBarIsNotToken_Styling = {
    Styling1:
      "font flex items-center gap-2 transition-colors duration-1000 hover:text-(--primary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "text-xl",
  };
  return (
    <section className={"flex items-center justify-between gap-3"}>
      {Links_LoginANDSignUP.map((link) => {
        return (
          <Link
            key={link.id}
            to={link.href}
            className={TopNavBarIsNotToken_Styling.Styling1}
          >
            <div className={TopNavBarIsNotToken_Styling.Styling2}>
              {link.icon}
            </div>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

            {link.name}
          </Link>
        );
      })}
    </section>
  );
}

//import Components icons UI
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import { AiFillInstagram } from "react-icons/ai";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function LinksSocialMedia({ LinksSocialMedia_Styling }) {
  //Links Social media (1)
  const Links_SocialMedia = [
    {
      id: uuiDv4(),
      name: "IconFaceBook",
      icon: <FaFacebookF />,
      href: "https://www.facebook.com/?ref=homescreenpwa",
    },
    {
      id: uuiDv4(),
      name: "IconLinkedinIn",
      icon: <AiFillInstagram className="text-[23px]" />,
      href: "https://www.instagram.com/?hl=ar",
    },
    {
      id: uuiDv4(),
      name: "IconGithub",
      icon: <FaLinkedin />,
      href: "https://www.linkedin.com/feed/",
    },
    {
      id: uuiDv4(),
      name: "IconInstagram",
      icon: <FaTwitter />,
      href: "https://www.linkedin.com/feed/",
    },
  ];

  return (
    <>
      {/* Links Social media */}
      {Links_SocialMedia.map((link) => {
        return (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            className={LinksSocialMedia_Styling}
          >
            {link.icon}
          </a>
        );
      })}{" "}
    </>
  );
}

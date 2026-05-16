import { Outlet } from "react-router-dom";

//import Component Header && Footer && ScrollToTop
import Header from "../components/Header/Header";
import Footer from "../components/footer/footer";
import ScrollToTop from "../components/ScrollToTop";

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

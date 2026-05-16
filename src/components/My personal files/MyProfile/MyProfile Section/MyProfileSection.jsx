//import Components
import MyProfileTitle from "./MyProfileTitle";
import MyProfileUserData from "./MyProfileUserData";

export default function MyProfileSection() {
  return (
    <section className="w-full bg-(--secondary-color) border border-(--primary-color) rounded-tl-[60px] rounded-br-[60px] shadow shadow-orange-500 py-7 sm:px-7 px-3 flex flex-col justify-center xl:items-start gap-6">
      {/* title */}
      <MyProfileTitle />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* UserData */}
      <MyProfileUserData />
    </section>
  );
}

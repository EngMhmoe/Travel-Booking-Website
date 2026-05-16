//import React icons
import { CiCamera } from "react-icons/ci";

export default function MyDetails() {
  return (
    <section className="flex flex-col justify-start items-center gap-4 px-4">
      {/* img */}
      <section className="relative">
        <img src="/public/Images/myPhoto-دائره.png" className="w-25" />

        {/* ///////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////// */}

        <label
          form="#GetImg"
          className="absolute bottom-1 right-1 cursor-pointer hover:bg-(--primary-pera) bg-(--primary-color2) duration-1000 p-1.5 rounded-full text-lg"
        >
          <CiCamera />
          {/* ///////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////// */}
          <input
            id="GetImg"
            type="file"
            className="w-[0.01px] absolute top-0"
          />
        </label>
      </section>

      {/* ///////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////// */}

      {/* Name & Email */}
      <section className="flex flex-col gap-1 text-center">
        <h1 className="text-xl capitalize font-semibold">mohamed Elwany</h1>
        {/* ///////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////// */}
        <p className="text-sm text-white/90">lwanym144@gmail.com</p>
      </section>
    </section>
  );
}

//import formik
import { ErrorMessage, Field } from "formik";

export default function MyProfileFormEmail() {
  return (
    <section className="w-full">
      {/* Email */}
      <div className="flex flex-col w-full gap-2">
        <label htmlFor="#" className="font-semibold text-[15px]">
          {"Email"}
        </label>

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        <Field
          readOnly
          name="email"
          id="Email"
          type="email"
          // value={Data.email}
          // onChange={(e) => setData({ ...Data, email: e.target.value })}
          placeholder="Example@gmail.com"
          className="w-full border outline-(--primary-color) border-(--primary-pera) rounded-tr-lg rounded-bl-lg  h-13 px-4 text-[16px] focus:text-[18px] duration-300"
        />

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        {/* Alert Error */}
        <ErrorMessage
          name="email"
          component={"p"}
          className="text-red-500 text-[14px] font-semibold text-start"
        />
      </div>
    </section>
  );
}

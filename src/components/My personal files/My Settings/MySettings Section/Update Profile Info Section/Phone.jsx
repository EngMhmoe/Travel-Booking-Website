//import formik
import { ErrorMessage, Field } from "formik";

export default function MyProfileFormPhone() {
  return (
    <section className="w-full">
      {/* Phone */}
      <div className="flex flex-col w-full gap-2">
        <label htmlFor="#" className="font-semibold text-[15px]">
          Phone Number
        </label>

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        <Field
          readOnly
          name="Phone"
          id="Phone"
          type="text"
          // value={Data.phone}
          // onChange={(e) => setData({ ...Data, phone: e.target.value })}
          placeholder={"Phone Number"}
          className="w-full border outline-(--primary-color) border-(--primary-pera) rounded-tr-lg rounded-bl-lg  h-13 px-4 text-[16px] focus:text-[18px] duration-300"
        />

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        {/* Alert Error */}
        <ErrorMessage
          name="Phone"
          component={"p"}
          className="text-red-500 text-[14px] font-semibold text-start"
        />
      </div>
    </section>
  );
}

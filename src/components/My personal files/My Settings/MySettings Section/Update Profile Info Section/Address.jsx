//import formik
import { ErrorMessage, Field } from "formik";

export default function MyProfileFormAddress() {
  return (
    <section className="flex flex-row flex-wrap gap-4 w-full">
      {/* Address */}
      <div className="flex flex-col  w-full gap-2">
        <label htmlFor="#" className="font-semibold text-[15px]">
          {"Address"}
        </label>

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        <Field
          readOnly
          name="Address"
          id="Address"
          type="text"
          // value={Data.address}
          // onChange={(e) => setData({ ...Data, address: e.target.value })}
          placeholder={"Address"}
          className="border outline-(--primary-color) border-(--primary-pera) rounded-tr-lg rounded-bl-lg  h-13 px-4 text-[16px] focus:text-[18px] duration-300"
        />

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        {/* Alert Error */}
        <ErrorMessage
          name="Address"
          component={"p"}
          className="text-red-500 text-[14px] font-semibold text-start"
        />
      </div>
    </section>
  );
}

//import formik
import { ErrorMessage, Field } from "formik";

export default function MyProfileFormUserName() {
  return (
    <section className="w-full flex flex-row sm:flex-nowrap flex-wrap gap-4">
      {/* First Name */}
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="FirstName" className="font-semibold text-[15px]">
          First Name
        </label>

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        <Field
          readOnly
          name="first_name"
          id="FirstName"
          type="text"
          placeholder={`First Name`}
          className="w-full border outline-(--primary-color) border-(--primary-pera) rounded-lg rounded-bl-none h-13 px-4 text-[16px] focus:text-[18px] duration-300"
        />

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        {/* Alert Error */}
        <ErrorMessage
          name="first_name"
          component={"p"}
          className="text-red-500 text-[14px] font-semibold text-start"
        />
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Last Name */}
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="LastName" className="font-semibold text-[15px]">
          {"Last Name"}
        </label>

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        <Field
          readOnly
          name="last_name"
          id="LastName"
          type="text"
          // value={Data.last_name}
          // onChange={(e) =>
          //   setData({ ...Data, last_name: e.target.value })
          // }
          placeholder={"Last Name"}
          className="border w-full outline-(--primary-color) border-(--primary-pera) rounded-lg rounded-br-none h-13 px-4 text-[16px] focus:text-[18px] duration-300"
        />

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        {/* Alert Error */}
        <ErrorMessage
          name="last_name"
          component={"p"}
          className="text-red-500 text-[14px] font-semibold text-start"
        />
      </div>
    </section>
  );
}

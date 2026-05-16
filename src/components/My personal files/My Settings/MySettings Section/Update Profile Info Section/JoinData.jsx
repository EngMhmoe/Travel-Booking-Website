//import formik
import { ErrorMessage, Field } from "formik";

export default function MyProfileFormJoinData() {
  return (
    <section className=" flex flex-row flex-wrap gap-4 w-full">
      {/* Join Date */}
      <div className="flex flex-col  w-full gap-2">
        <label htmlFor="#" className="font-semibold text-[15px]">
          {"Join Date"}
        </label>

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        <Field
          readOnly
          name="JoinDate"
          id="JoinDate"
          type="text"
          // value={Data.address}
          // onChange={(e) => setData({ ...Data, address: e.target.value })}
          placeholder={"Join Date"}
          className="border outline-(--primary-color) border-(--primary-pera) rounded-tr-lg rounded-bl-lg  h-13 px-4 text-[16px] focus:text-[18px] duration-300"
        />

        {/* /////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////// */}

        {/* Alert Error */}
        <ErrorMessage
          name="JoinDate"
          component={"p"}
          className="text-red-500 text-[14px] font-semibold text-start"
        />
      </div>
    </section>
  );
}

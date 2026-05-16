//import Components
import InputField from "./InputField";
import CountrySelect from "./CountrySelect";
import Header_Title_MainTitle from "../../../UI/Header Title & MainTitle/Header_Title_MainTitle";

//import React Icons
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaCity,
  FaFlag,
  FaHashtag,
  FaBirthdayCake,
  FaCommentDots,
} from "react-icons/fa";

const BookingForm = ({ formData, handleChange }) => {
  return (
    <div className="bg-(--secondary-color) rounded-4xl shadow shadow-red-300 sm:p-6 p-4 space-y-7">
      {/* Header */}
      <div>
        {/* ===== Component Header_Title_MainTitle ===== */}
        <Header_Title_MainTitle
          title={"Reservation Details"}
          mainTitle1={"Booking Personal Info"}
        />

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <p className="mt-2">
          Fill in your details carefully to complete your booking.
        </p>
      </div>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      {/* First + Last Name */}
      <div className="grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-2 gap-3">
        <InputField
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          icon={<FaUser />}
          placeholder="Enter first name"
        />

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <InputField
          label="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          icon={<FaUser />}
          placeholder="Enter last name"
        />
      </div>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      {/* Email + Phone */}
      <div className="grid lg:grid-cols-2 gap-3">
        <InputField
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          icon={<FaEnvelope />}
          placeholder="example@email.com"
        />

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <InputField
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          icon={<FaPhoneAlt />}
          placeholder="+20 100 000 0000"
        />
      </div>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      {/* Address */}
      <InputField
        label="Street Address"
        name="address"
        value={formData.address}
        onChange={handleChange}
        icon={<FaMapMarkerAlt />}
        placeholder="Enter your full address"
      />

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      {/* Country + Age */}
      <div className="grid lg:grid-cols-2 gap-3">
        <CountrySelect value={formData.country} onChange={handleChange} />

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <InputField
          label="Age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          icon={<FaBirthdayCake />}
          placeholder="Enter age"
        />
      </div>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      {/* City + State + Zip */}
      <div className="grid lg:grid-cols-3 sm:grid-cols-3 gap-3">
        <InputField
          label="City"
          name="city"
          value={formData.city}
          onChange={handleChange}
          icon={<FaCity />}
          placeholder="City"
        />

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <InputField
          label="State"
          name="state"
          value={formData.state}
          onChange={handleChange}
          icon={<FaFlag />}
          placeholder="State"
        />

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <InputField
          label="Zip Code"
          name="zipCode"
          value={formData.zipCode}
          onChange={handleChange}
          icon={<FaHashtag />}
          placeholder="Zip Code"
        />
      </div>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      {/* Notes */}
      <div>
        <label className="font-semibold block mb-2">Additional Comment</label>

        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}

        <div className="relative">
          <FaCommentDots className="absolute top-4 left-4 text-(--primary-color) text-lg" />

          {/* //////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////// */}

          <textarea
            rows="5"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Write any special request..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-400/20 shadow
          focus:outline-none focus:ring-2 focus:ring-(--primary-color) transition"
          />
        </div>
      </div>
    </div>
  );
};

export default BookingForm;

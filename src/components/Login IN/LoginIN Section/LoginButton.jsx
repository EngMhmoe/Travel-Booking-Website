//import React Icon
import { FiLogIn } from "react-icons/fi";

const LoginButton = ({ loading }) => {
  return (
    <button
      type="submit"
      className="w-full bg-(--primary-color) hover:bg-(--primary-pera) text-white py-3 rounded-2xl flex items-center justify-center gap-2 transition duration-1000 cursor-pointer"
    >
      {loading ? (
        "Loading..."
      ) : (
        <>
          <FiLogIn />
          Access My Account
        </>
      )}
    </button>
  );
};

export default LoginButton;

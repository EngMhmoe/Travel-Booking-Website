//import framer-motion
import { Field, Form, Formik } from "formik";
import { motion, AnimatePresence } from "framer-motion";

//import zustandStore
import { UseUserDataStore } from "../../../../../Store/UseUserDataStore";

export default function ShowModalUpdate({ modal, setModal, ShortcutUserName }) {
  //Data User
  const DataUser = UseUserDataStore((state) => state.userDataSet);

  //Function CheckUpdateMyProfile
  const CheckUpdateMyProfile = (UserData) => {
    const NewDataUserName = {
      username: UserData.first_name + " " + UserData.last_name,
      email: UserData.email,
      phoneNumber: UserData.Phone,
      address: UserData.Address,
      joinDate: UserData.JoinDate,
    };

    //User Data
    DataUser(NewDataUserName); // 🔥 ده هيحدث كل حاجة

    //
    setModal(false);

    //
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          className="fixed z-9000 inset-0 bg-black/85 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7 }}
            transition={{ duration: 0.5 }}
            className="bg-(--primary-pera) text-white p-7 rounded-2xl shadow-xl lg:w-[40%] md:w-[60%] sm:w-[70%] w-full  mx-5  text-center"
          >
            <Formik
              initialValues={{
                first_name: ShortcutUserName.first_name,
                last_name: ShortcutUserName.last_name,
                email: ShortcutUserName.email,
                Phone: ShortcutUserName.phoneNumber,
                Address: ShortcutUserName.address,
                JoinDate: ShortcutUserName.joinDate,
              }}
              onSubmit={CheckUpdateMyProfile}
            >
              <Form className="flex flex-col gap-5">
                <section className="flex flex-col gap-3">
                  <Field
                    name="first_name"
                    type="text"
                    placeholder="First Name"
                    className="border border-white/40 rounded px-3 py-1.5 outline-0 w-full"
                  />

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                  <Field
                    name="last_name"
                    type="text"
                    placeholder="Last Name"
                    className="border border-white/40 rounded px-3 py-1.5 outline-0 w-full"
                  />

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                  <Field
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="border border-white/40 rounded px-3 py-1.5 outline-0 w-full"
                  />

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                  <Field
                    name="Phone"
                    type="text"
                    placeholder="Phone Number"
                    className="border border-white/40 rounded px-3 py-1.5 outline-0 w-full"
                  />

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                  <Field
                    name="Address"
                    type="text"
                    placeholder="Address"
                    className="border border-white/40 rounded px-3 py-1.5 outline-0 w-full"
                  />

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                  <Field
                    name="JoinDate"
                    type="text"
                    placeholder="Join Date"
                    className="border border-white/40 rounded px-3 py-1.5 outline-0 w-full"
                  />
                </section>

                {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                <div className="flex justify-center gap-4">
                  <button
                    type="submit"
                    className="text-white bg-green-600 hover:text-green-600 hover:bg-green-200 font-bold duration-1000 cursor-pointer px-4 py-2 rounded-xl rounded-bl-none"
                  >
                    Update Data
                  </button>

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                  <button
                    type="button"
                    onClick={() => setModal(false)}
                    className="bg-red-200 text-(--primary-color2) hover:bg-(--primary-color2) hover:text-white font-bold duration-1000 cursor-pointer px-4 py-2 rounded-xl rounded-br-none"
                  >
                    Cancel
                  </button>
                </div>
              </Form>
            </Formik>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

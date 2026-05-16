//import UseUserDataStore
import { UseUserDataStore } from "../../../../Store/UseUserDataStore";

export default function MyProfileUserData() {
  //(1) Data User == FullUserName && Email
  const userData = UseUserDataStore((state) => state.userData);

  const MyProfileUserData = [
    { name: "Full Name", Value: userData.username },
    { name: "Email", Value: userData.email },
    { name: "Phone Number", Value: userData.phoneNumber },
    { name: "Address", Value: userData.address },
    { name: "Join Date", Value: userData.joinDate },
  ];

  return (
    <section className="flex flex-col flex-wrap gap-6 w-full text-(--primary-pera)">
      {/* Hr */}
      <div className="h-0.5 w-full bg-(--primary-pera) opacity-10"></div>

      {/* ////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////// */}

      {MyProfileUserData.map((data, index) => (
        <section key={index} className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">{data.name}:</h1>
          {/* ////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////// */}
          <p className="">{data.Value}</p>
        </section>
      ))}
    </section>
  );
}

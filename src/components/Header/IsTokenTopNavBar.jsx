//import useAuthStore
import { useAuthStore } from "../../Store/UseTokenStore";

//import Components
import TopNavBarIsNotToken from "./TopNavBarIsNotToken";
import TopNavBarIsToken from "./TopNavBarIsToken";

export default function IsTokenTopNavBar({ Links_LoginANDSignUP }) {
  //Token
  const token = useAuthStore((state) => state.token);

  return (
    <section>
      {token ? (
        <TopNavBarIsToken />
      ) : (
        <TopNavBarIsNotToken Links_LoginANDSignUP={Links_LoginANDSignUP} />
      )}
    </section>
  );
}

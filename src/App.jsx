import { useEffect } from "react";
import useAuthStore from "./utils/appStore";
import { onAuthStateChanged } from "firebase/auth";
import Body from "./components/Body";
import { auth } from "./utils/firebase";

function App () {
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);
  useEffect(()=> {
    const unsubscribe = onAuthStateChanged(auth, (user) => {

      if (user){
        setUser({
          uid : user.uid,
          name : user.displayName,
          email : user.email,
          photo : user.photoURL
        });
      } else {
        clearUser();
      }
    });
    return () => unsubscribe();
  },[]);
  return (
    <div>
      <Body />
    </div>
  );
}
export default App;
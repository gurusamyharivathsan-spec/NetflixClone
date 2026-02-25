import { useNavigate } from 'react-router-dom';
import useAuthStore from '../utils/appStore';
import { signOut } from 'firebase/auth';
import { auth } from '../utils/firebase';

const Header = () => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const handleLogout = async() => {
    try {
      await signOut(auth);
      useAuthStore.getState().clearUser();
      navigate("/");
    } catch(error){
      console.error(error);
    }
    
  }
  return (
    <div className="py-9 w-full text-white absolute bg-linear-to-b from-black flex justify-between z-10">
      <img
        alt="Netflix"
        className="mx-6 w-36"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
      />
      {user && (
        <div className="flex flex-row mx-6">
          <div className=" w-16">
            <img src={user.photo} className="rounded-3xl" alt="pfp" />
          </div>
          <h2 className="px-4 flex items-center text-2xl text-taupe-800 font-bold">
            Welcome, {user.name}
          </h2>
          <button
            className="rounded-lg cursor-pointer max-w-6/12 p-4 bg-red-600 font-bold hover:bg-red-700 transition"
            onClick={handleLogout}
          >
            SIGN OUT
          </button>
        </div>
      )}
    </div>
  );
}

export default Header
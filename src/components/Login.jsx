import { useRef, useState } from "react";
import Header from "./Header";
import Error from "./Error";
import { validateData } from "../utils/validate";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const email = useRef(null);
  const password = useRef(null);
  const navigate = useNavigate();
  const [errMessage, setErrMessage] = useState(null);
  const handleLogin = () => {
    const msg = validateData(email.current.value, password.current.value);
    setErrMessage(msg);
  };
    const handleGoogleSignIn = async () => {
      try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        user ? navigate("/browse") : navigate("/error")
      } catch (error) {
        console.error(error.code);
      }
    };
  const [authForm, setAuthForm] = useState(true);
  const handleAuth = () => {
    setAuthForm(!authForm);
  };
  return (
    <div className=" min-h-screen">
      <Header />
      <div className="absolute inset-0 -z-10">
        <img
          alt="bg"
          className="w-full h-full object-cover"
          src="https://wallpapers.com/images/hd/streaming-service-1920-x-1080-wallpaper-6g0jjfj8zig2yhzj.jpg"
        />
      </div>
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="flex items-center justify-center min-h-screen">
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="w-96 bg-black/80 text-white p-12 rounded-lg"
        >
          <h1 className="pb-4 font-bold text-3xl">
            {authForm ? "Sign In" : "Sign up"}
          </h1>
          {!authForm && (
            <input
              className="mb-4 p-4 bg-gray-700 w-full rounded"
              type="text"
              placeholder="Full Name"
            />
          )}
          <input
            ref={email}
            className="mb-4 p-4 bg-gray-700 w-full rounded"
            type="text"
            placeholder="Email Address"
          />
          <input
            ref={password}
            className="mb-4 p-4 bg-gray-700 w-full rounded"
            type="password"
            placeholder="Password"
          />
          <p className="mb-3 text-red-600 ">{errMessage}</p>
          <button
            className="rounded-lg cursor-pointer w-full p-4 bg-red-600 font-bold hover:bg-red-700 transition"
            onClick={handleLogin}
          >
            {authForm ? "Sign In" : "Sign up"}
          </button>
          <p className="pb-2 text-sm text-white">
            {authForm ? "New to the website? " : "Already registered? "}
            <span
              onClick={handleAuth}
              className="underline cursor-pointer hover:text-gray-300"
            >
              {authForm ? "Sign up here!" : "This way please!"}
            </span>
          </p>
          <button
            className="w-full bg-white text-black p-4 rounded-lg font-semibold hover:bg-gray-200 transition"
            onClick={handleGoogleSignIn}
          >
            Sign In with Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

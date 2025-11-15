import Home from "./home/Home";
import { Navigate, Route, Routes } from "react-router-dom";
import Courses from "./courses/courses";
import Signup from "./components/signup";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";

// import Navbar from "./components/Navbar";
// import Banner from "./components/Banner";
// import Footer from "./components/Footer";
// import Freebook from "./components/Freebook";

export default function App() {
  const { authUser, setAuthUser } = useAuth();
  console.log(authUser);
  return (
    <>
      <div className="dark:bg-slate-900 dark:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/course"
            // Navigate: React Router가 제공하는 강제 리다이렉트 기능
            element={authUser ? <Courses /> : <Navigate to="/signup" />}
          />
          <Route path="/signup" element={<Signup />} />
        </Routes>
        <Toaster />
      </div>
    </>
  );
}

import Home from "./home/Home";
import { Route, Routes } from "react-router-dom";
import Courses from "./courses/courses";
import Signup from "./components/Signup";

// import Navbar from "./components/Navbar";
// import Banner from "./components/Banner";
// import Footer from "./components/Footer";
// import Freebook from "./components/Freebook";

export default function App() {
  return (
    <>
      <div className="dark:bg-slate-900 dark:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course" element={<Courses />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </>
  );
}

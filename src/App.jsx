import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import StudentDetails from "./pages/StudentDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students/:id" element={<StudentDetails />} />
      </Routes>
    </>
  );
}

export default App;
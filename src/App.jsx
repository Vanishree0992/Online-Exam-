import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Exam from "./pages/Exam";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/exam" element={<Exam />} />
    </Routes>
  );
}

export default App;

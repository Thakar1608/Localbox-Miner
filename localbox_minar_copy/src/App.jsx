import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ManageBooks from "./pages/ManageBooks";
import Navbar from "./components/Navbar";
import "./styles/dark.css";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<ManageBooks />} />
      </Routes>
    </BrowserRouter>
  );
}

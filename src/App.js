import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Fertility from "./pages/Fertility";
import CreateFertilityForm from "./pages/CreateFertilityForm";
import FillFertilityForm from "./pages/FillFertilityForm";

function App() {
  return (
    <Router>
      <Sidebar />

      <Routes>
        <Route path="/" element={<h1 style={{ marginLeft: "260px", padding: "30px" }}>Dashboard</h1>} />
        <Route path="/fertility" element={<Fertility />} />
        <Route path="/fertility/create" element={<CreateFertilityForm />} />
        <Route path="/fertility/fill" element={<FillFertilityForm />} />
      </Routes>
    </Router>
  );
}

export default App;

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Components/Dashboard";
import AddUser from "./Components/AddUser";
import EditUser from "./Components/EditUser";
import dummy from "./Data/dummyData";

export default function App() {
  const [data, setData] = useState(dummy);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard data={data} setData={setData} />} />
        <Route path="/add" element={<AddUser data={data} setData={setData} />} />
        <Route path="/edit/:id" element={<EditUser data={data} setData={setData} />} />
      </Routes>
    </Router>
  );
}
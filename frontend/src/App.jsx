import React from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/pages/Login";
import Dashboard from "./components/pages/Dashboard";
import Register from "./components/pages/Register"; // later
import Home from "./components/pages/Home";
import DisplayPosts from "./components/pages/DIsplayPosts";
import CreatePost from "./components/pages/CreatePost";
import EditPost from "./components/pages/EditPost";
import AddCategory from "./components/pages/AddCategory";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard/:userID" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/displaypost/:userID" element={<DisplayPosts />} />
        <Route path="/createpost/:userID" element={<CreatePost />} />
        <Route path="/editpost/:id" element={<EditPost />} />
        <Route path="/addcategory/:userID" element={<AddCategory />} />
      </Routes>
    </Router>
  );
};

export default App;

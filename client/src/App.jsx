import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'; // Added Navigate
//public pages
import Home from './pages/Home';
import About from './pages/About';
import AppLayout from './AppLayout';
import Registeration from './pages/Registeration';
import Login from './pages/Login';
//AdminDashboard pages
import AdminDashboardLayout from './Admindashboard/components/pages/AdminDashboardLayout';
import AdminSidebar from './Admindashboard/components/pages/Sidebar';
import AdminTopbar from './Admindashboard/components/pages/Topbar';
import AddExpoDetails from './Admindashboard/components/pages/AddExpoDetails';
import ViewExpoDetails from './Admindashboard/components/pages/ViewExpoDetails';
import EditExpoDetails from './Admindashboard/components/pages/EditExpoDetails';
//Exhibitor DASHBOARD pages
import ExhibitorDashboardLayout from './exhibitorsDashboard/components/pages/ExhibitorDashboardLayout';
import ExhibitorSidebar from './exhibitorsDashboard/components/pages/Sidebar';
import ExhibitorTopbar from './exhibitorsDashboard/components/pages/Topbar';


const App = () => {
  const [user, setUser] = useState(localStorage.getItem("user") || "");

  const loginUser = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
  }

  const logoutUser = () => {
    localStorage.removeItem("user");
    setUser("");
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route
          path="/"
          element={<AppLayout logoutUser={logoutUser} />}
        >
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
        </Route>

        {/* Admin Dashboard */}
        <Route
          path="dashboard"
          element={user ? <AdminDashboardLayout logoutUser={logoutUser} /> : <Navigate to="/login" />}
        >
          <Route path="sidebar" element={<AdminSidebar />} />
          <Route path="topbar" element={<AdminTopbar />} />
          <Route path="addExpoDetails" element={<AddExpoDetails />} />
          <Route path="viewExpoDetails" element={<ViewExpoDetails />} />
          <Route path='editExpoDetails/:id' element={<EditExpoDetails />}></Route>
        </Route>

        {/* Exhibitor Dashboard */}
        <Route
          path="exhibitorsDashboard" element={user ? <ExhibitorDashboardLayout logoutUser={logoutUser} /> : <Navigate to="/login" />}
        >
          <Route path="sidebar" element={<ExhibitorSidebar />} />
          <Route path="topbar" element={<ExhibitorTopbar />} />
        </Route>

        {/* Auth routes */}
        <Route path="/register" element={<Registeration />} />
        <Route path="/login" element={<Login loginUser={loginUser} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


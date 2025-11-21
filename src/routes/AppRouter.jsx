import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "@/pages/Home.jsx";
import Hotels from "@/pages/Hotels/Hotels.jsx";
import Booking from "@/pages/Bookings/Booking.jsx";
import Profile from "@/pages/Profile.jsx";
import Login from "@/pages/Login.jsx";
import NotFound from "@/pages/NotFound.jsx";
import AdminUserList from "@/pages/admin/AdminUserList.jsx";
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/admin/users" element={<AdminUserList />} />
      </Routes>
    </BrowserRouter>
  );
}

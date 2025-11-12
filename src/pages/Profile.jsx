import React from "react";
import useAuth from "@/hooks/useAuth";

export default function Profile() {
  const { authenticated, userProfile, login, logout } = useAuth();

  if (!authenticated) {
    return (
      <div className="text-center mt-5">
        <h3>Bạn chưa đăng nhập</h3>
        <button className="btn btn-primary" onClick={login}>Đăng nhập</button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h3>Thông tin tài khoản</h3>
      <p><strong>Tên:</strong> {userProfile?.firstName} {userProfile?.lastName}</p>
      <p><strong>Email:</strong> {userProfile?.email}</p>
      <button className="btn btn-danger" onClick={logout}>Đăng xuất</button>
    </div>
  );
}

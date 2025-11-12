import React from "react";
import useAuth from "@/hooks/useAuth";

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="container my-5 text-center">
      <h3>Đăng nhập HomeWise</h3>
      <button className="btn btn-primary mt-3" onClick={login}>
        Đăng nhập bằng Keycloak
      </button>
    </div>
  );
}

// src/components/common/AuthModal.jsx
import { useState } from "react";
import { login, register } from "../../services/authService.js";

const AuthModal = ({ show, onClose }) => {
  const [tab, setTab] = useState("login"); // 'login' | 'register'
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [regForm, setRegForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  if (!show) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const res = await login(loginForm);
    setLoading(false);
    setMessage(res.message);
    if (res.success) {
      onClose(); // close modal on success
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const res = await register(regForm);
    setLoading(false);
    setMessage(res.message);
    if (res.success) {
      onClose();
    }
  };

  return (
    <div className="auth-modal fixed-top d-flex align-items-center justify-content-center" style={{ zIndex: 1055 }}>
      <div className="modal-backdrop show" onClick={onClose}></div>
      <div className="card p-3 shadow" style={{ width: 420, zIndex: 1060 }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">{tab === "login" ? "Đăng nhập" : "Đăng ký"}</h5>
          <div>
            <button className={`btn btn-sm ${tab === "login" ? "btn-primary" : "btn-outline-primary"} me-2`} onClick={() => setTab("login")}>Login</button>
            <button className={`btn btn-sm ${tab === "register" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setTab("register")}>Register</button>
          </div>
        </div>

        {tab === "login" ? (
          <form onSubmit={handleLogin}>
            <div className="mb-2">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" required value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
            </div>
            <div className="mb-2">
              <label className="form-label">Mật khẩu</label>
              <input type="password" className="form-control" required value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
            </div>

            {message && <div className="alert alert-info py-1">{message}</div>}

            <div className="d-flex justify-content-end">
              <button type="button" className="btn btn-secondary me-2" onClick={onClose}>Hủy</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Đang..." : "Đăng nhập"}</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="mb-2">
              <label className="form-label">Tên hiển thị</label>
              <input type="text" className="form-control" required value={regForm.username} onChange={(e) => setRegForm({ ...regForm, username: e.target.value })} />
            </div>
            <div className="mb-2">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" required value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} />
            </div>
            <div className="mb-2">
              <label className="form-label">Mật khẩu</label>
              <input type="password" className="form-control" required minLength={6} value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} />
            </div>

            {message && <div className="alert alert-info py-1">{message}</div>}

            <div className="d-flex justify-content-end">
              <button type="button" className="btn btn-secondary me-2" onClick={onClose}>Hủy</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Đang..." : "Đăng ký"}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;

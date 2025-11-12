import { useState } from "react";
import { FaUserCircle, FaHeart, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import AuthModal from "./AuthModal.jsx";
import useAuth from "../../hooks/useAuth.js";
import { logout } from "../../services/authService.js";
import "./Navbar.css";

const Navbar = () => {
  const { user } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <nav className="navbar-custom">
        <div className="navbar-container">
          <Link className="navbar-logo" to="/">
            🏡 HomeWise
          </Link>

          <div className="navbar-menu">
            <Link className="navbar-link" to="/hotels">
              <FaMapMarkerAlt size={16} />
              <span>Khám phá</span>
            </Link>
            <a className="navbar-link" href="#top-destinations">
              <FaHeart size={16} />
              <span>Yêu thích</span>
            </a>
          </div>

          <div className="navbar-auth">
            {!user ? (
              <button className="navbar-btn-auth" onClick={() => setShowAuth(true)}>
                Đăng nhập / Đăng ký
              </button>
            ) : (
              <div className="navbar-user">
                <FaUserCircle size={24} />
                <span className="navbar-username">{user.username}</span>
                <Link to="/profile" className="navbar-link-profile">
                  Tài khoản
                </Link>
                <button className="navbar-btn-logout" onClick={handleLogout}>
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <AuthModal show={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
};

export default Navbar;

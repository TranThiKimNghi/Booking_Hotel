import React from "react";
import { Link } from "react-router-dom";

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 d-flex">
      {/* Sidebar */}
      <aside className="bg-blue-900 text-white" style={{ width: "240px" }}>
        <div className="p-3 border-bottom border-blue-700">
          <h2 className="fs-5 fw-bold mb-0">HomeWise Admin</h2>
        </div>
        <nav className="p-3">
          <ul className="list-unstyled">
            <li className="mb-2">
              <Link to="/admin/users" className="text-white text-decoration-none">
                👤 Quản lý người dùng
              </Link>
            </li>
            {/* Có thể thêm mục khác: booking, hotels,... */}
          </ul>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Header */}
        <header className="bg-white border-bottom px-4 py-2 d-flex justify-content-between align-items-center">
          <h1 className="fs-4 mb-0 text-primary">Trang quản trị</h1>
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted small">Admin</span>
            {/* Chỗ này sau này bạn gắn avatar, nút logout, v.v. */}
          </div>
        </header>

        {/* Content */}
        <main className="p-4 flex-grow-1">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;

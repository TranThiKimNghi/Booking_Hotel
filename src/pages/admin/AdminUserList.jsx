import React, { useEffect, useState } from "react";
import AdminLayout from "@/layout/AdminLayout.jsx";
import userService from "@/services/userService.js";

const initialForm = {
  id: null,
  username: "",
  email: "",
  fullName: "",
  role: "USER",
  active: true,
};

const AdminUserList = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [isEdit, setIsEdit] = useState(false);

  const loadUsers = () => {
    setLoading(true);
    setError(null);
    userService
      .getAll()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Không thể tải danh sách người dùng");
        setLoading(false);
      });
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = users.filter((u) => {
    const text = `${u.username} ${u.email} ${u.fullName}`.toLowerCase();
    return text.includes(filter.toLowerCase());
  });

  const handleOpenCreate = () => {
    setIsEdit(false);
    setFormData(initialForm);
    setShowForm(true);
  };

  const handleOpenEdit = (user) => {
    setIsEdit(true);
    setFormData({
      id: user.id,
      username: user.username || "",
      email: user.email || "",
      fullName: user.fullName || "",
      role: user.role || "USER",
      active: user.active ?? true,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa user này?")) return;
    try {
      await userService.remove(id);
      loadUsers();
    } catch (err) {
      console.error(err);
      alert("Xóa thất bại");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit && formData.id != null) {
        await userService.update(formData.id, formData);
      } else {
        await userService.create(formData);
      }
      setShowForm(false);
      loadUsers();
    } catch (err) {
      console.error(err);
      alert("Lưu user thất bại");
    }
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fs-4 text-primary mb-0">Quản lý người dùng</h2>
        <button className="btn btn-primary" onClick={handleOpenCreate}>
          + Thêm người dùng
        </button>
      </div>

      {/* Thanh search */}
      <div className="mb-3 d-flex justify-content-between gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Tìm kiếm theo tên, email, username..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      {/* Trạng thái */}
      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && !error && (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Họ tên</th>
                <th>Email</th>
                <th>Role</th>
                <th>Trạng thái</th>
                <th style={{ width: "140px" }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    Không có người dùng nào.
                  </td>
                </tr>
              )}
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.username}</td>
                  <td>{u.fullName}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className="badge bg-info text-dark">{u.role}</span>
                  </td>
                  <td>
                    {u.active ? (
                      <span className="badge bg-success">Đang hoạt động</span>
                    ) : (
                      <span className="badge bg-secondary">Khóa</span>
                    )}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleOpenEdit(u)}
                    >
                      Sửa
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(u.id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal form đơn giản (dùng div thay cho modal Bootstrap chuẩn cho nhanh) */}
      {showForm && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 1050 }}
        >
          <div className="bg-white rounded shadow p-4" style={{ minWidth: "400px", maxWidth: "500px" }}>
            <h3 className="fs-5 mb-3 text-primary">
              {isEdit ? "Chỉnh sửa người dùng" : "Thêm người dùng mới"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  className="form-control"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Họ tên</label>
                <input
                  className="form-control"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Role</label>
                <select
                  className="form-select"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                >
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              <div className="form-check mb-3">
                <input
                  id="activeCheckbox"
                  type="checkbox"
                  className="form-check-input"
                  checked={formData.active}
                  onChange={(e) =>
                    setFormData({ ...formData, active: e.target.checked })
                  }
                />
                <label htmlFor="activeCheckbox" className="form-check-label">
                  Đang hoạt động
                </label>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Hủy
                </button>
                <button type="submit" className="btn btn-primary">
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminUserList;

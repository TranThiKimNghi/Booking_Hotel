import React, { useState } from "react";

const SearchBox = () => {
  const [form, setForm] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    const params = new URLSearchParams(form).toString();
    window.location.href = `/hotels?${params}`;
  };

  return (
    <div className="bg-light p-3 rounded shadow-sm d-flex flex-wrap justify-content-center gap-2">
      <input
        type="text"
        name="destination"
        className="form-control w-25"
        placeholder="Bạn muốn đi đâu?"
        value={form.destination}
        onChange={handleChange}
      />
      <input
        type="date"
        name="checkIn"
        className="form-control"
        value={form.checkIn}
        onChange={handleChange}
      />
      <input
        type="date"
        name="checkOut"
        className="form-control"
        value={form.checkOut}
        onChange={handleChange}
      />
      <input
        type="number"
        name="guests"
        className="form-control w-25"
        min="1"
        value={form.guests}
        onChange={handleChange}
      />
      <button className="btn btn-primary px-4" onClick={handleSearch}>
        Tìm kiếm
      </button>
    </div>
  );
};

export default SearchBox;

import React, { useState } from "react";

const SearchBox = () => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    console.log("Tìm kiếm:", query);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md flex items-center gap-4 border border-blue-200">
      <input
        type="text"
        placeholder="Tìm khách sạn, thành phố..."
        className="flex-1 p-2 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Tìm
      </button>
    </div>
  );
};

export default SearchBox;

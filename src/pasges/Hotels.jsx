import React, { useEffect, useState } from "react";
import axios from "../services/api.js";
import HotelCard from "../components/hotel/HotelCard.jsx";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    axios.get(`/hotels?${params}`).then((res) => setHotels(res.data));
  }, []);

  return (
    <div className="container my-5">
      <h2 className="mb-4">Kết quả tìm kiếm</h2>
      <div className="row">
        {hotels.map((hotel) => (
          <div className="col-md-4 mb-4" key={hotel.id}>
            <HotelCard hotel={hotel} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;

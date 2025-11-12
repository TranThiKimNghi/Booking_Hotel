// src/pages/Hotels/HotelsPage.jsx (Sử dụng làm trang chính cho route /hotels)

import React, { useEffect, useState } from "react";
// Import service bằng Alias (đi lên từ src/pages/Hotels/ lên src/)
import hotelService from "@/services/hotelService.js"; 
// Import component HotelCard từ thư mục hiện tại
import HotelCard from "./HotelCard.jsx"; 

const HotelsPage = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        const data = await hotelService.searchHotels(); 
        setHotels(data);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu khách sạn:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <h3>Đang tải dữ liệu...</h3>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="mb-4">Kết quả tìm kiếm ({hotels.length} khách sạn)</h3>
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

export default HotelsPage;
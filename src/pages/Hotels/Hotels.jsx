import React, { useEffect, useState } from "react";
import HotelCard from "@/pages/Hotels/HotelCard.jsx"; 
// Các imports khác vẫn giữ nguyên và đúng:
import SearchBox from "@/components/home/SearchBox.jsx"; 
import TopDestinations from "@/components/home/TopDestinations.jsx"; 
import hotelService from "@/services/hotelService.js";
const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true); // Thêm trạng thái loading

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        // Gọi hàm bất đồng bộ từ MOCK service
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
        {/* Có thể thêm Spinner của Bootstrap tại đây */}
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h3 className="mb-4">Kết quả tìm kiếm</h3>
      <div className="row">
        {hotels.map((hotel) => (
          <div className="col-md-4 mb-4" key={hotel.id}>
            {/* Component của bạn nằm ở đây */}
            <HotelCard hotel={hotel} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;
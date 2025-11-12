// src/pages/Home.jsx
import React from "react";

import HotelCard from "@/pages/Hotels/HotelCard.jsx"; 
import SearchBox from "@/components/home/SearchBox.jsx"; 
import TopDestinations from "@/components/home/TopDestinations.jsx"; 
import hotelService from "@/services/hotelService.js";

const Home = () => {
    // Lấy dữ liệu mock trực tiếp cho phần đề xuất (chỉ để demo nhanh)
    const [recommendedHotels, setRecommendedHotels] = React.useState([]);

    React.useEffect(() => {
        // Giả lập load 2 khách sạn đầu tiên
        hotelService.searchHotels().then(data => {
            setRecommendedHotels(data.slice(0, 2));
        });
    }, []);

    return (
      <div className="home-page">
        {/* Banner và Search Box */}
        <section 
          className="hero-section text-white d-flex align-items-center justify-content-center text-center"
          style={{ 
            backgroundImage: `url('/images/banner.jpg')`, // Giả định có banner.jpg trong public/images
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "60vh",
            position: "relative",
          }}
        >
          <div className="bg-dark bg-opacity-50 p-4 rounded" style={{ maxWidth: '800px', width: '90%' }}>
            <h1 className="fw-bold mb-3">Tìm ưu đãi khách sạn, căn hộ và nhiều hơn nữa!</h1>
            <SearchBox />
          </div>
        </section>

        {/* Top Destinations */}
        <div className="container my-5">
          <h3 className="fw-semibold mb-4">Top Điểm đến phổ biến</h3>
          <TopDestinations />
        </div>

        {/* Khách sạn được đề xuất */}
        <div className="container my-5">
          <h3 className="fw-semibold mb-4">Khách sạn được đề xuất</h3>
          <div className="row">
            {recommendedHotels.map((hotel) => (
              <div className="col-md-6 mb-4" key={hotel.id}>
                <HotelCard hotel={hotel} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
};

export default Home;
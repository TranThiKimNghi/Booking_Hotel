import React from "react";
import HotelCard from "@/pages/Hotels/HotelCard.jsx"; 
import SearchBox from "@/components/home/SearchBox.jsx"; 
import TopDestinations from "@/components/home/TopDestinations.jsx"; 
import hotelService from "@/services/hotelService.js";
import BannerCarousel from "@/components/home/BannerCarousel.jsx";

const Home = () => {
  const [recommendedHotels, setRecommendedHotels] = React.useState([]);

  React.useEffect(() => {
    hotelService.searchHotels().then(data => {
      setRecommendedHotels(data.slice(0, 2));
    });
  }, []);

  return (
    <div className="home-page bg-blue-50 min-h-screen">
      {/* Banner Slider + SearchBox */}
      <BannerCarousel>
        <SearchBox />
      </BannerCarousel>

      {/* Top Destinations */}
      <div className="container mx-auto my-24 px-4">
        <h3 className="text-2xl font-semibold text-blue-800 mb-6">Top Điểm đến phổ biến</h3>
        <TopDestinations />
      </div>

      {/* Khách sạn được đề xuất */}
      <div className="container mx-auto my-10 px-4">
        <h3 className="text-2xl font-semibold text-blue-800 mb-6">Khách sạn được đề xuất</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {recommendedHotels.map((hotel) => (
            <HotelCard hotel={hotel} key={hotel.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

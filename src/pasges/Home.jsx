import React from "react";
import SearchBox from "../components/home/SearchBox.jsx";
import TopDestinations from "../components/home/TopDestinations.jsx";

const Home = () => {
  return (
    <div className="home-page">
      <div
        className="hero-section text-center text-white d-flex flex-column justify-content-center align-items-center"
        style={{
          backgroundImage: "url('/banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
          position: "relative",
        }}
      >
        <div className="bg-dark bg-opacity-50 p-4 rounded">
          <h1 className="fw-bold mb-3">Tìm nơi nghỉ dưỡng hoàn hảo với HomeWise 🏡</h1>
          <SearchBox />
        </div>
      </div>

      <div className="container my-5">
        <h2 className="mb-4">Top điểm đến được yêu thích</h2>
        <TopDestinations />
      </div>
    </div>
  );
};

export default Home;

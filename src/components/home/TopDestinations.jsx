import React from "react";

const destinations = [
  { name: "Đà Nẵng", image: "/images/danang.jpg" },
  { name: "Hà Nội", image: "/images/hanoi.jpg" },
  { name: "TP. Hồ Chí Minh", image: "/images/hcm.jpg" },
  { name: "Nha Trang", image: "/images/nhatrang.jpg" },
];

const TopDestinations = () => {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {destinations.map((dest, idx) => (
        <div
          key={idx}
          className="min-w-[200px] bg-white rounded-xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 overflow-hidden border border-blue-200"
        >
          <img
            src={dest.image}
            alt={dest.name}
            className="h-32 w-full object-cover"
          />
          <div className="p-2 bg-blue-100 text-blue-800 font-semibold text-center text-sm md:text-base">
            {dest.name}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopDestinations;

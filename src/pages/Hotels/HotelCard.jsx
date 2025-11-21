import React from "react";

const HotelCard = ({ hotel }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 border border-blue-200 overflow-hidden">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg md:text-xl font-bold text-blue-800 hover:text-blue-900 transition-colors">
          {hotel.name}
        </h3>
        <p className="text-sm text-gray-600">{hotel.city}</p>
        <p className="text-blue-600 font-semibold mt-2">{hotel.price} / đêm</p>
      </div>
    </div>
  );
};

export default HotelCard;

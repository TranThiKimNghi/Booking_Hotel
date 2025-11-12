// src/services/hotelService.js

const MOCK_DELAY = 1000; // Mô phỏng độ trễ mạng (1 giây)

const mockHotels = [
    { id: 1, name: "Khách sạn Sông Hàn", rating: 4.8, price: 2500000, lat: 10.77, lng: 106.70, imageUrl: "img_hotel_1.jpg" },
    { id: 2, name: "Homestay Thảo Điền", rating: 4.2, price: 850000, lat: 10.78, lng: 106.72, imageUrl: "img_hotel_2.jpg" },
    { id: 3, name: "Resort Bãi Dài", rating: 4.5, price: 5100000, lat: 10.76, lng: 106.69, imageUrl: "img_hotel_3.jpg" },
    { id: 4, name: "Khách sạn Sen Việt", rating: 4.1, price: 1100000, lat: 10.76, lng: 106.69, imageUrl: "img_hotel_4.jpg" },
];

const mockNearbyPOI = [
    { id: 101, name: "Dinh Độc Lập", category: "Lịch sử", duration: 120, lat: 10.779, lng: 106.695 },
    { id: 102, name: "Chợ Bến Thành", category: "Mua sắm/Ẩm thực", duration: 60, lat: 10.772, lng: 106.698 },
];

const hotelService = {
    /** Mô phỏng GET /api/hotel-service/hotels */
    searchHotels: (searchParams) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(mockHotels);
            }, MOCK_DELAY);
        });
    },

    /** Mô phỏng GET /api/hotel-service/hotel/{id} */
    getHotelDetails: (hotelId) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const hotel = mockHotels.find(h => h.id === parseInt(hotelId));
                resolve(hotel || null);
            }, MOCK_DELAY);
        });
    },
    
    /** Mô phỏng GET /api/hotel-service/nearby-poi?hotelId=... */
    getNearbyPOI: (hotelId) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(mockNearbyPOI);
            }, MOCK_DELAY);
        });
    }
};

export default hotelService;
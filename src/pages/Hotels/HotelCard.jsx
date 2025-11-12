// src/pages/Hotels/HotelCard.jsx 

import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
const HotelCard = ({ hotel }) => {
    const navigate = useNavigate();

    const handleViewDetails = () => {
        navigate(`/itinerary/setup/${hotel.id}`); 
    };

    return (
        <Card className="shadow-sm h-100">
            {/* Sử dụng ảnh giả lập */}
            <Card.Img variant="top" src={`/images/${hotel.imageUrl}`} style={{ height: '180px', objectFit: 'cover' }} />
            <Card.Body className="d-flex flex-column">
                <Card.Title>{hotel.name}</Card.Title>
                <Card.Text>
                    ⭐ {hotel.rating} | Giá: {new Intl.NumberFormat('vi-VN').format(hotel.price)} VND
                </Card.Text>
                <div className="mt-auto">
                    <Button variant="primary" onClick={handleViewDetails}>
                        Lên Lịch Trình
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default HotelCard;
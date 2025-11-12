// src/components/home/TopDestinations.jsx

import React from 'react';
import { Card, Col, Row } from 'react-bootstrap';

const destinations = [
    { name: "TP. Hồ Chí Minh", img: "hcm.jpg", count: 1200 },
    { name: "Đà Lạt", img: "dalat.jpg", count: 850 },
    { name: "Hà Nội", img: "hanoi.jpg", count: 980 },
    { name: "Đà Nẵng", img: "danang.jpg", count: 640 },
];

const TopDestinations = () => {
    return (
        <Row>
            {destinations.map((dest, index) => (
                <Col md={3} key={index} className="mb-4">
                    <Card className="text-white shadow-sm">
                        <Card.Img src={`/images/${dest.img}`} alt={dest.name} style={{ height: '200px', objectFit: 'cover' }} />
                        <Card.ImgOverlay className="d-flex flex-column justify-content-end" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)' }}>
                            <Card.Title className="mb-0">{dest.name}</Card.Title>
                            <Card.Text>{dest.count}+ chỗ ở</Card.Text>
                        </Card.ImgOverlay>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default TopDestinations;
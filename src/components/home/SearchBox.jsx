
import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const SearchBox = () => {
    const navigate = useNavigate();
    const [destination, setDestination] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        // Giả lập chuyển sang trang Hotels.jsx
        navigate(`/hotels?q=${destination}`);
    };

    return (
        <Form onSubmit={handleSearch} className="p-4 bg-white rounded shadow">
            <Row className="align-items-center">
                <Col xs={12} md={8}>
                    <Form.Group controlId="formDestination">
                        <Form.Control
                            type="text"
                            placeholder="Nhập địa điểm, khách sạn, hoặc khu vực..."
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            size="lg"
                        />
                    </Form.Group>
                </Col>
                <Col xs={12} md={4} className="mt-3 mt-md-0">
                    <Button variant="success" type="submit" size="lg" className="w-100">
                        Tìm kiếm
                    </Button>
                </Col>
            </Row>
        </Form>
    );
};

export default SearchBox;
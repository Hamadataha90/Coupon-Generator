'use client';

import { useState } from 'react';
import { Button, Form, Container, Alert, Spinner, Card } from 'react-bootstrap'; // تحديث الاستيراد
import { FaGift, FaExclamationTriangle } from 'react-icons/fa'; // إضافة أيقونات FontAwesome

export default function Home() {
  const [keyword, setKeyword] = useState('');
  const [coupon, setCoupon] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateCoupon = async () => {
    if (!keyword) {
      setError('Please enter a keyword.');
      return;
    }

    setLoading(true);
    setError('');
    setCoupon('');

    try {
      const res = await fetch('/api/generateCoupon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ keyword }),
      });

      const data = await res.json();
      if (data.coupon) {
        setCoupon(data.coupon);
      } else {
        setError('Error generating coupon');
      }
    } catch (err) {
      setError('Error generating coupon');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="text-center mt-5">
      <Card className="shadow-lg p-4 mb-4">
        <h1 className="mb-4">Coupon Generator</h1>
        <div className="input-group mb-3">
          <Form.Control
            type="text"
            placeholder="Enter a keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="form-control"
          />
          <Button onClick={handleGenerateCoupon} className="btn btn-primary">
            <FaGift className="me-2" /> Generate Coupon
          </Button>
        </div>
        
        {loading && <Spinner animation="border" variant="primary" />}
        
        {coupon && (
          <Alert variant="success" className="mt-3">
            <h4>Generated Coupon:</h4>
            <p><strong>{coupon}</strong></p>
          </Alert>
        )}
        
        {error && (
          <Alert variant="danger" className="mt-3">
            <FaExclamationTriangle className="me-2" />
            {error}
          </Alert>
        )}
      </Card>
    </Container>
  );
}

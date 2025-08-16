import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { getStaffMembers } from '../services/api';

export default function About() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const staffMembers = await getStaffMembers();
        setStaff(staffMembers);
      } catch (error) {
        console.error('Error fetching staff members:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, []);

  return (
    <div>
      {/* About section */}
      <section className="bg-dark text-white py-5">
        <Container>
          <Row className="justify-content-center">
            <Col md={8} className="text-center">
              <h1 className="display-4 mb-4">About Us</h1>
              <p className="lead">
                Welcome to our restaurant, where passion meets flavor. We take pride in serving
                delicious meals made from the finest ingredients, creating an unforgettable
                dining experience for our guests.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Staff section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">Our Team</h2>
          {loading ? (
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <Row>
              {staff.map((person) => (
                <Col key={person._id} md={4} className="mb-4">
                  <Card className="text-center h-100">
                    <div className="card-img-placeholder rounded-circle mx-auto mt-4" style={{ width: '150px', height: '150px' }}>
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <Card.Body>
                      <Card.Title>{person.name}</Card.Title>
                      <Card.Text>
                        <div className="text-muted mb-2">{person.position}</div>
                        <div className="small mb-1">{person.email}</div>
                        <div className="small">{person.phone}</div>
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>
    </div>
  );
} 
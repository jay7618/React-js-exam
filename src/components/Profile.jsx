import React from 'react';
import { useSelector } from 'react-redux';
import { Container, Card, Row, Col } from 'react-bootstrap';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <Container className="mt-4">
      <Card className="shadow-sm">
        <Card.Header className="bg-primary text-white">
          <h2 className="mb-0">Profile</h2>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <h4>User Information</h4>
              <p><strong>Username:</strong> {user?.username}</p>
              <p><strong>Email:</strong> {user?.email}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Profile;

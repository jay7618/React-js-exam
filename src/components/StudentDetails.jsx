import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Container, Card, Row, Col, Button, Badge } from 'react-bootstrap';
import { fetchStudents } from '../actions/studentActions';

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { students, loading } = useSelector(state => state.students);
  const { isAuthenticated } = useSelector(state => state.auth);

  useEffect(() => {
    if (students.length === 0) {
      dispatch(fetchStudents());
    }
  }, [dispatch, students.length]);

  const student = students.find(s => String(s.id) === id);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  if (!student) {
    return (
      <Container className="mt-5">
        <h3>Student not found</h3>
        <Button as={Link} to="/" variant="primary">
          Back to List
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card className="shadow">
        <Card.Header className="bg-primary text-white">
          <h3 className="mb-0">Student Details</h3>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={4} className="text-center mb-3">
              <img
                src={student.image || 'https://via.placeholder.com/200'}
                alt={student.name}
                className="img-fluid rounded"
                style={{ maxHeight: '200px' }}
              />
            </Col>
            <Col md={8}>
              <h2 className="mb-3">{student.name}</h2>
              <Row className="mb-2">
                <Col xs={4}><strong>Roll Number:</strong></Col>
                <Col xs={8}>{student.rollNumber}</Col>
              </Row>
              <Row className="mb-2">
                <Col xs={4}><strong>Class:</strong></Col>
                <Col xs={8}>{student.class}</Col>
              </Row>
              <Row className="mb-2">
                <Col xs={4}><strong>Grade:</strong></Col>
                <Col xs={8}>
                  <Badge bg="success">{student.grade}</Badge>
                </Col>
              </Row>
              <Row className="mb-2">
                <Col xs={4}><strong>Email:</strong></Col>
                <Col xs={8}>{student.email}</Col>
              </Row>
              <Row className="mb-2">
                <Col xs={4}><strong>Phone:</strong></Col>
                <Col xs={8}>{student.phone}</Col>
              </Row>
              <Row className="mb-2">
                <Col xs={4}><strong>Age:</strong></Col>
                <Col xs={8}>{student.age}</Col>
              </Row>
            </Col>
          </Row>
        </Card.Body>
        <Card.Footer className="bg-white">
          <Button as={Link} to="/" variant="secondary" className="me-2">
            Back to List
          </Button>
          {isAuthenticated && (
            <>
              <Button
                as={Link}
                to={`/edit/${student.id}`}
                variant="warning"
                className="me-2"
              >
                Edit Student
              </Button>
            </>
          )}
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default StudentDetails;
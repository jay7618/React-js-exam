import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStudents, deleteStudent } from '../actions/studentActions';
import { Container, Row, Col, Card, Button, Form, InputGroup, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const StudentList = () => {
  const dispatch = useDispatch();
  const { students, loading, error } = useSelector(state => state.students);
  const { isAuthenticated } = useSelector(state => state.auth);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      dispatch(deleteStudent(id));
    }
  };

  // Filter students
  const filteredStudents = students
    .filter(student => {
      const matchesSearch = (student.name ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (student.rollNumber ?? '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesClass = filterClass === '' || student.class === filterClass;
      return matchesSearch && matchesClass;
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'rollNumber') {
        return a.rollNumber.localeCompare(b.rollNumber);
      }
      return 0;
    });

  // Get unique classes for filter
  const uniqueClasses = [...new Set(students.map(s => s.class))];

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Student List</h2>
      
      {/* Search and Filter */}
      <Row className="mb-4">
        <Col md={4}>
          <InputGroup>
            <Form.Control
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={3}>
          <Form.Select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
          >
            <option value="">All Classes</option>
            {uniqueClasses.map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="rollNumber">Sort by Roll Number</option>
          </Form.Select>
        </Col>
        {isAuthenticated && (
          <Col md={2}>
            <Button as={Link} to="/add" variant="primary" className="w-100">
              Add Student
            </Button>
          </Col>
        )}
      </Row>

      {/* Student Cards */}
      <Row>
        {filteredStudents.length === 0 ? (
          <Col>
            <Alert variant="info">No students found</Alert>
          </Col>
        ) : (
          filteredStudents.map(student => (
            <Col key={student.id} md={4} lg={3} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={student.image || 'https://via.placeholder.com/150'}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <Card.Body>
                  <Card.Title>{student.name}</Card.Title>
                  <Card.Text>
                    <strong>Roll Number:</strong> {student.rollNumber}<br />
                    <strong>Class:</strong> {student.class}<br />
                    <strong>Grade:</strong> {student.grade}<br />
                    <strong>Email:</strong> {student.email}
                  </Card.Text>
                </Card.Body>
                <Card.Footer className="bg-white">
                  <Button
                    as={Link}
                    to={`/student/${student.id}`}
                    variant="info"
                    size="sm"
                    className="me-2"
                  >
                    View Details
                  </Button>
                  {isAuthenticated && (
                    <>
                      <Button
                        as={Link}
                        to={`/edit/${student.id}`}
                        variant="warning"
                        size="sm"
                        className="me-2"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </Button>
                    </>
                  )}
                </Card.Footer>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default StudentList;
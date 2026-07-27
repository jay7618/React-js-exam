import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import { addStudent, updateStudent, fetchStudents } from '../actions/studentActions';

const StudentForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { students } = useSelector(state => state.students);
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    class: '',
    phone: '',
    email: '',
    age: '',
    grade: '',
    image: 'https://via.placeholder.com/150'
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode && students.length === 0) {
      dispatch(fetchStudents());
    }

    if (isEditMode) {
      const student = students.find(s => String(s.id) === id);
      if (student) {
        setFormData(student);
      }
    }
  }, [dispatch, id, isEditMode, students]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.rollNumber || !formData.class) {
      setError('Name, Roll Number, and Class are required fields.');
      return;
    }

    try {
      if (isEditMode) {
        await dispatch(updateStudent(id, formData));
        alert('Student updated successfully!');
      } else {
        await dispatch(addStudent(formData));
        alert('Student added successfully!');
      }
      navigate('/');
    } catch (err) {
      setError('Failed to save student. Please try again.');
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">{isEditMode ? 'Edit Student' : 'Add New Student'}</h2>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit} className="bg-light p-4 rounded shadow">
        <Form.Group className="mb-3">
          <Form.Label>Name *</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter student name"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Roll Number *</Form.Label>
          <Form.Control
            type="text"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="Enter roll number"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Class *</Form.Label>
          <Form.Control
            type="text"
            name="class"
            value={formData.class}
            onChange={handleChange}
            placeholder="Enter class"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Phone</Form.Label>
          <Form.Control
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Age</Form.Label>
          <Form.Control
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter age"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Grade</Form.Label>
          <Form.Control
            type="text"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            placeholder="Enter grade (e.g., A, B+)"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Image URL</Form.Label>
          <Form.Control
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Enter image URL"
          />
        </Form.Group>

        <Button variant="primary" type="submit" className="me-2">
          {isEditMode ? 'Update Student' : 'Add Student'}
        </Button>
        <Button variant="secondary" onClick={() => navigate('/')}>
          Cancel
        </Button>
      </Form>
    </Container>
  );
};

export default StudentForm;
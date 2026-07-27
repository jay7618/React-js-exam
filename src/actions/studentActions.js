import axios from 'axios';

// Action Types
export const FETCH_STUDENTS_REQUEST = 'FETCH_STUDENTS_REQUEST';
export const FETCH_STUDENTS_SUCCESS = 'FETCH_STUDENTS_SUCCESS';
export const FETCH_STUDENTS_FAILURE = 'FETCH_STUDENTS_FAILURE';
export const ADD_STUDENT_SUCCESS = 'ADD_STUDENT_SUCCESS';
export const UPDATE_STUDENT_SUCCESS = 'UPDATE_STUDENT_SUCCESS';
export const DELETE_STUDENT_SUCCESS = 'DELETE_STUDENT_SUCCESS';

const API_URL = 'http://localhost:5000/students';

// Action Creators
export const fetchStudentsRequest = () => ({
  type: FETCH_STUDENTS_REQUEST
});

export const fetchStudentsSuccess = (students) => ({
  type: FETCH_STUDENTS_SUCCESS,
  payload: students
});

export const fetchStudentsFailure = (error) => ({
  type: FETCH_STUDENTS_FAILURE,
  payload: error
});

export const addStudentSuccess = (student) => ({
  type: ADD_STUDENT_SUCCESS,
  payload: student
});

export const updateStudentSuccess = (student) => ({
  type: UPDATE_STUDENT_SUCCESS,
  payload: student
});

export const deleteStudentSuccess = (id) => ({
  type: DELETE_STUDENT_SUCCESS,
  payload: id
});

// Thunks
export const fetchStudents = () => {
  return async (dispatch) => {
    dispatch(fetchStudentsRequest());
    try {
      const response = await axios.get(API_URL);
      dispatch(fetchStudentsSuccess(response.data));
    } catch (error) {
      dispatch(fetchStudentsFailure(error.message));
    }
  };
};

export const addStudent = (student) => {
  return async (dispatch) => {
    try {
      const response = await axios.post(API_URL, student);
      dispatch(addStudentSuccess(response.data));
      return response.data;
    } catch (error) {
      console.error('Error adding student:', error);
      throw error;
    }
  };
};

export const updateStudent = (id, student) => {
  return async (dispatch) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, student);
      dispatch(updateStudentSuccess(response.data));
      return response.data;
    } catch (error) {
      console.error('Error updating student:', error);
      throw error;
    }
  };
};

export const deleteStudent = (id) => {
  return async (dispatch) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      dispatch(deleteStudentSuccess(id));
    } catch (error) {
      console.error('Error deleting student:', error);
      throw error;
    }
  };
};
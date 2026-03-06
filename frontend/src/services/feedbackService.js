import axios from "axios";

const API_URL = "http://localhost:8080/feedback";

/**
 * IMPORTANT:
 * - JWT is stored in HttpOnly cookie (name: jwt)
 * - So we MUST send credentials with every request
 * - Authorization header is NOT needed
 */

export const createFeedback = (feedback) => {
  return axios.post(API_URL, feedback, {
    withCredentials: true
  });
};

export const getAllFeedback = (page, size) => {
  return axios.get(`${API_URL}?page=${page}&size=${size}`, {
    withCredentials: true
  });
};

export const updateStatus = (id, status) => {
  return axios.put(`${API_URL}/${id}?status=${status}`, null, {
    withCredentials: true
  });
};

export const deleteFeedback = (id) => {
  return axios.delete(`${API_URL}/${id}`, {
    withCredentials: true
  });
};

export const updateFeedback = (id, feedback) => {
  return axios.put(`${API_URL}/update/${id}`, feedback, {
    withCredentials: true
  });
};

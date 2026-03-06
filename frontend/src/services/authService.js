import axios from "axios";

const API_URL = "http://localhost:8080/auth";

/**
 * JWT is stored in HttpOnly cookie.
 * We do NOT handle tokens here.
 */

export const login = async (username, password) => {
  const response = await axios.post(
    `${API_URL}/login`,
    { username, password },
    { withCredentials: true }
  );

  if (response.data?.success) {
    localStorage.setItem(
      "user",
      JSON.stringify({
        username: response.data.username,
        role: response.data.role
      })
    );
  }

  return response.data;
};

export const logout = async () => {
  await axios.post(
    `${API_URL}/logout`,
    {},
    { withCredentials: true }
  );

  localStorage.removeItem("user");
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

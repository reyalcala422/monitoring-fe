import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

export const loginUser = async (login, password) => {
    try {
        const response = await axios.post(`${API_URL}/login`, { login, password });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Login failed" };
    }
};

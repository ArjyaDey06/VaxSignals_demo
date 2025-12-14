import axios from 'axios';

const API_URL = "http://localhost:5000";

export const login = (username,password) => {
    return axios.post(`${API_URL}/login`, {username,password}, {withCredentials:true});
}

export const fetchRiskData = () => {
    return axios.post(`${API_URL}/uploadCSV`, {}, {withCredentials:true});
}

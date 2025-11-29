import axios from "axios";

const aiAPI = axios.create({
  baseURL: "http://localhost:8000", // Python AI server
});

export default aiAPI;

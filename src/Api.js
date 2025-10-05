import axios from "axios";

const API = axios.create({
  baseURL: "http://82.25.108.210:5175", // backend URL
});

export default API;

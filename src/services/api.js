import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

export const chatWithPDF = (question, sessionId) =>
  API.post("/chat", { question, sessionId });

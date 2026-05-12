import axios from "axios";

const API = axios.create({
  baseURL:
"https://spendlens-ai-audit.onrender.com/api",
});

export default API;
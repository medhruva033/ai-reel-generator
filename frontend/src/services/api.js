import axios from "axios";

const API = "http://127.0.0.1:8000";

export const generateScript = async (topic) => {
  const response = await axios.post(`${API}/generate`, {
    topic: topic,
  });

  return response.data;
};

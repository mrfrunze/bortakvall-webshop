import axios from "axios";

export const http = axios.create({
  baseURL: "https://www.bortakvall.se/api/v2",
  headers: {
    "Content-Type": "application/json",
  },
});

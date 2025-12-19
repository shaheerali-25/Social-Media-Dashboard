import { io } from "socket.io-client";

// URL logic: if VITE_API_URL is http://localhost:5000/api, we need http://localhost:5000
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const SOCKET_URL = API_URL.replace("/api", "");

export const socket = io(SOCKET_URL, {
    autoConnect: false,
    withCredentials: true,
});

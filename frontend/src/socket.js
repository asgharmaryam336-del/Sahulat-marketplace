
import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export const connectSocket = () => {
  const token = localStorage.getItem("token");

  if (!token) return null;

  const socket = io(SOCKET_URL, {
    auth: {
      token
    },
    transports: ["websocket"]
  });

  socket.on("connect", () => {
    console.log("Sahulat Socket Connected:", socket.id);
  });

  socket.on("connect_error", (error) => {
    console.error("Socket Connection Error:", error.message);
  });

  return socket;
};

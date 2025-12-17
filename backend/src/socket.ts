import { Server } from "socket.io";

let io: Server;

export const initSocket = (server: any) => {
  io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", () => {
    console.log("User connected");
  });
};

export const getIO = () => {
  if (!io) throw new Error("Socket not initialized");
  return io;
};

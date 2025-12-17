import * as http from "http";
import app from "./app";
import { connectDB } from "./db";
import { initSocket } from "./socket";

const server = http.createServer(app);

connectDB();
initSocket(server);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});

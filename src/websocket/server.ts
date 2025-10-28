import { WebSocketServer } from "ws";
import { handleJob } from "../worker.js";

export function startWebServer() {
  const wss = new WebSocketServer({ port: 8080 });
  wss.on("connection", (ws) => {
    console.log("Client connected successfully");

    ws.on("message", async (data) => {
      try {
        const job = JSON.parse(data.toString());
        const response = await handleJob(job);
        if (!response) throw new Error("Handle Job returned null");
        ws.send(JSON.stringify(response));
      } catch (error) {
        console.error("Error handling job", error);
        ws.send(
          JSON.stringify({
            error: "Job Failed",
            details: (error as Error).message,
          })
        );
      }
    });
    ws.on("close", () => console.log("Client Disconnected"));
  });
  console.log("Websocket running on ws://localhost:8080");
}

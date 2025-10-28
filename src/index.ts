import "dotenv/config";
import { prisma } from "./db/prisma.js";
import { startWebServer } from "./websocket/server.js";

async function main() {
  try {
    await prisma.$connect();
    console.log("Connected to PostgreSQL database");

    startWebServer();
  } catch (error) {
    console.error("Error Starting server", error);
    process.exit(1);
  }
}

main();

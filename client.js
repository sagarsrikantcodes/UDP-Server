import dgram from "node:dgram";
import { Buffer } from "node:buffer";

const client = dgram.createSocket("udp4");

const SERVER_PORT = 41234;
// "localhost" is "127.0.0.1"
const SERVER_HOST = "localhost";
const message = Buffer.from("Hello Server!");

client.on("message", (msg, rinfo) => {
  console.log(`Client received response: "${msg}" from ${rinfo.address}: ${rinfo.port}`);
  client.close();
});

client.on("error", (err) => {
  console.error(`Client error:\n${err.stack}`);
  client.close();
});

client.send(message, SERVER_PORT, SERVER_HOST, (err) => {
  if (err) {
    console.error("Failed to send message:", err);
    client.close();
  } else {
    console.log(`Message sent to ${SERVER_HOST}: ${SERVER_PORT}`);
  }
});
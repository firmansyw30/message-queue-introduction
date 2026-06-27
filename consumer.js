// const amqp = require("amqplib");
// require("dotenv").config();
// const url = process.env.amqp_connection_uri || "amqp://localhost"; // Replace with your RabbitMQ server URL
// const queue = "queue";

// async function receiveMessage() {
//   try {
//     const connection = await amqp.connect(url);
//     const channel = await connection.createChannel();

//     await channel.assertQueue(queue);
//     await channel.consume(queue, (msg) => {
//       if (msg !== null) {
//         console.log(`Received message: ${msg.content.toString()}`);
//         channel.ack(msg);
//       }
//     });
//   } catch (err) {
//     console.error("Failed to receive message:", err);
//   }
// }

// receiveMessage();

require("dotenv").config();
const amqp = require("amqplib");

const url = process.env.amqp_connection_uri;
const queue = "queue";

async function receiveMessage() {
    const connection = await amqp.connect(url);
    const channel = await connection.createChannel();

    await channel.assertQueue(queue, {
        durable: true
    });

    console.log("Waiting for messages...");

    channel.consume(queue, (msg) => {
        console.log(msg.content.toString());
        channel.ack(msg);
    });
}

receiveMessage().catch(console.error);
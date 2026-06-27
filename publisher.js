// const amqp = require("amqplib");
// require("dotenv").config();
// const url = process.env.amqp_connection_uri;
// const queue = "queue";

// async function sendMessage(msg) {
//   try {
//     const connection = await amqp.connect(url);
//     const channel = await connection.createChannel();

//     await channel.assertQueue(queue);
//     await channel.sendToQueue(queue, Buffer.from(msg));

//     console.log(`Message sent to ${queue}: ${msg}`);

//     await channel.close();
//     await connection.close();
//   } catch (err) {
//     console.error("Failed to send message:", err);
//   }
// }

// sendMessage("Hello, world!");

require("dotenv").config();
const amqp = require("amqplib");

const url = process.env.amqp_connection_uri;
const queue = "queue";

async function sendMessage(msg) {
    let connection;
    let channel;

    try {
        connection = await amqp.connect(url);

        channel = await connection.createChannel();

        await channel.assertQueue(queue, {
            durable: true
        });

        channel.sendToQueue(
            queue,
            Buffer.from(msg),
            {
                persistent: true
            }
        );

        console.log("Sent:", msg);
    } catch (err) {
        console.error(err);
    } finally {
        if (channel) await channel.close();
        if (connection) await connection.close();
    }
}

sendMessage("Hello World from publisher").catch(console.error);
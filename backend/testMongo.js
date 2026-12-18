require("dotenv").config();
const { MongoClient, ServerApiVersion } = require("mongodb");

const uri = process.env.MONGO_URI;
if (!uri) {
    console.error("MONGO_URI is required. Configure it in backend/.env.");
    process.exit(1);
}

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();
        await client.db("admin").command({ ping: 1 });
        console.log("MongoDB ping succeeded.");
    } catch (err) {
        console.error("MongoDB connection check failed:", err.message);
        process.exitCode = 1;
    } finally {
        await client.close();
    }
}

run();
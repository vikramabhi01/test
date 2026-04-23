const express = require('express');
const { MongoClient, ObjectId } = require('mongodb'); // Fixed destructured import
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware
app.use(cors()); 
app.use(express.json()); 

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "studentDB";

async function startServer() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");
        
        const db = client.db(dbName);
        const students = db.collection("students");

        // CREATE
        app.post('/students', async (req, res) => {
            const result = await students.insertOne(req.body);
            res.status(201).send(result);
        });

        // READ
        app.get('/students', async (req, res) => {
            const data = await students.find().toArray();
            res.send(data);
        });

        // UPDATE (Targeting by ID)
        app.put('/students/:id', async (req, res) => {
            const result = await students.updateOne(
                { _id: new ObjectId(req.params.id) },
                { $set: { age: parseInt(req.body.age) } }
            );
            res.send(result);
        });

        // DELETE
        app.delete('/students/:id', async (req, res) => {
            const result = await students.deleteOne({ 
                _id: new ObjectId(req.params.id) 
            });
            res.send(result);
        });

        app.listen(port, () => {
            console.log(`Server running at http://localhost:${port}`);
        });

    } catch (error) {
        console.error("Failed to connect:", error);
    }
}

startServer();
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

const PORT = 3000;
const MONGO_URL = "mongodb://127.0.0.1:27017";

const client = new MongoClient(MONGO_URL);

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

async function startServer() {
    try {
        await client.connect();

        console.log("MongoDB connected successfully");

        const db = client.db("cms_lab");
        const postsCollection = db.collection("posts");

        // HOME PAGE - MongoDB se posts website par lana
        app.get("/", async (req, res) => {
            const posts = await postsCollection
                .find({})
                .sort({ createdAt: -1 })
                .toArray();

            res.render("index", { posts });
        });

        // ADD INFORMATION PAGE
        app.get("/new", (req, res) => {
            res.render("new");
        });

        // INFORMATION KO MONGODB MEIN SAVE KARNA
        app.post("/posts", async (req, res) => {
            const post = {
                title: req.body.title,
                content: req.body.content,
                author: req.body.author,
                createdAt: new Date()
            };

            await postsCollection.insertOne(post);

            res.redirect("/");
        });

        // SINGLE POST PAGE
        app.get("/posts/:id", async (req, res) => {
            const post = await postsCollection.findOne({
                _id: new ObjectId(req.params.id)
            });

            if (!post) {
                return res.status(404).send("Post not found");
            }

            res.render("post", { post });
        });

        // SERVER START
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("MongoDB connection failed");
        console.log(error);
    }
}

startServer();
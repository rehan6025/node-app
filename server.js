import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.json({ message: "Hi" });
});

app.listen(5000, () => {
    console.log("server running on port 5000");
});

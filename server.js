const express = require("express");
const app = express();

app.use(express.json());

let colleges = [];
let idCounter = 1;

// CREATE
app.post("/api/colleges", (req, res) => {
    const { name, location } = req.body;

    const newCollege = {
        id: idCounter++,
        name,
        location
    };

    colleges.push(newCollege);
    res.json(newCollege);
});

// GET ALL
app.get("/api/colleges", (req, res) => {
    res.json(colleges);
});

// GET BY ID
app.get("/api/colleges/:id", (req, res) => {
    const college = colleges.find(c => c.id == req.params.id);
    res.json(college);
});

// UPDATE
app.put("/api/colleges/:id", (req, res) => {
    const college = colleges.find(c => c.id == req.params.id);

    college.name = req.body.name;
    college.location = req.body.location;

    res.json(college);
});

// DELETE
app.delete("/api/colleges/:id", (req, res) => {
    colleges = colleges.filter(c => c.id != req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
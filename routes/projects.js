const express = require("express");
const router = express.Router();

const projects = require("../data/projects.json");

// All projects
router.get("/", (req, res) => {
    res.render("projects", { title: "Projects", projects });
});

// Single project
router.get("/:id", (req, res) => {
    const project = projects.find(p => p.id == req.params.id);
    if (!project) return res.status(404).send("Project not found");

    res.render("project-details", {
        title: project.title,
        project
    });
});

module.exports = router;
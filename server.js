const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const projectRoutes = require("./routes/projects");

const app = express();
const projects = require("./data/projects.json");

// Setup EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set('layout', 'layout');

// Serve static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.use("/projects", projectRoutes);
// ROUTES
app.get("/", (req, res) => {
    res.render("index", { projects: projects.slice(0, 2), title: "Home" });
});

app.get("/about", (req, res) => res.render("about", { title: "About" }));
app.get("/projects", (req, res) => res.render("projects", { projects, title: "Projects" }));

app.get("/projects/:id", (req, res) => {
    x
    const project = projects.find(p => p.id == req.params.id);
    if (!project) return res.status(404).send("Project not found");
    res.render("project-details", { project, title: project.title });
});

app.get("/services", (req, res) => res.render("services", { title: "Services" }));
app.get("/contact", (req, res) => res.render("contact", { title: "Contact", message: null, errors: null, form: {} }));

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));

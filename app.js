const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const ejsMate = require("ejs-mate");

const User = require("./models/user");

const app = express();


mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));


app.set("view engine", "ejs");
app.engine("ejs", ejsMate);

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false
}));
app.get("/", (req, res) => {
    res.send("Server working");
});

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    next();
});

app.use(require("./routes/auth"));
app.use("/standup", require("./routes/comedy"));
app.listen(3029, () => {
    console.log("Server is running on http://localhost:3029");
});
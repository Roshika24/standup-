const express = require("express");
const router = express.Router();
const Comedy = require("../models/comedy");

router.get("/", async (req, res) => {
    const data = await Comedy.find();
    res.render("comedy/index", { data });
});

router.get("/:id", async (req, res) => {
    const item = await Comedy.findById(req.params.id);
    res.render("comedy/show", { item });
});

router.get("/:id/edit", async (req, res) => {
    const item = await Comedy.findById(req.params.id);
    res.render("comedy/edit", { item });
});

router.post("/:id", async (req, res) => {
    const { totalShows, genre, isCouple, passNumber } = req.body;

    await Comedy.findByIdAndUpdate(req.params.id, {
        totalShows,
        genre,
        isCouple,
        passNumber
    });

    res.redirect(`/standup/${req.params.id}`);
});

module.exports = router;
const express = require("express");
const router = express.Router();
const Story = require("../models/Story");

// Save a new story
router.post("/", async (req, res) => {
  try {
    const story = new Story(req.body);
    await story.save();

    res.status(201).json({
      message: "Story saved successfully!",
      story,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving story",
      error: error.message,
    });
  }
});

// Get all stories
router.get("/", async (req, res) => {
  try {
    const stories = await Story.find().sort({ createdAt: -1 });
    res.json(stories);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching stories",
      error: error.message,
    });
  }
});

// Like a story
router.put("/:id/like", async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return res.status(404).json({
        message: "Story not found",
      });
    }

    story.likes += 1;

    await story.save();

    res.json(story);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
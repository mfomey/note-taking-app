const express = require('express');
const router = express.Router();
const { Note } = require('../models/models');

// Fetch All Notes
router.get('/notes', async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user.id
        });
        res.status(200).json(notes);
    } catch (err) {
        res.status(500).json({ message: 'Something went wrong! Please try again later.', error: err.message });
    }
});

// Create New Note
router.post('/notes', async (req, res) => {
    try {
        const { title, description } = req.body;
        const newNote = new Note({ title, description, user: req.user.id });
        const result = await newNote.save();
        res.status(201).json({ message: 'New note created successfully!', note: result });
    } catch (err) {
        res.status(500).json({ message: 'Error while creating a new note. Please try again later.', error: err.message });
    }
});

// Update Note
router.put('/notes/:id', async (req, res) => {
    try {
        const noteId = req.params.id;
        const { title, description, completed } = req.body;
        const toBeUpdated = await Note.findById({ _id: noteId, user: req.user.id });
        if (toBeUpdated) {
            if (title != undefined) {
                toBeUpdated.title = title;
            }
            if (description != undefined) {
                toBeUpdated.description = description;
            }
            if (completed != undefined) {
                toBeUpdated.completed = completed;
            }

            toBeUpdated.updatedAt = Date.now();

            await toBeUpdated.save();
            res.status(200).json({ message: 'Note updated successfully!', note: toBeUpdated });
        } else {
            res.status(404).json({ message: 'Note not found. Please try again later.' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Error while updating the note. Please try again later.', error: err.message });
    }
});

// Delete Note
router.delete('/notes/:id', async (req, res) => {
    try {
        const noteId = req.params.id;
        const toBeDeleted = await Note.findById(noteId);
        if (toBeDeleted) {
            await Note.deleteOne({ _id: noteId, user: req.user.id });
            res.status(200).json({ message: 'Note deleted successfully!' });
        } else {
            res.status(404).json({ message: 'Note not found. Please try again later.' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Error while deleting the note. Please try again later.', error: err.message });
    }
});

module.exports = router;
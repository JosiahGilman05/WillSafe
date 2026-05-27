const express = require("express");

const router = express.Router();

const {
    getDoc,
    getDocs,
    newDoc,
    deleteDoc,
    patchDoc,
} = require("../controllers/doc.controller");

// create new document
router.post("/doc", newDoc);

// get document by id
router.get("/doc/:id", getDoc);

// get array of user's documents on current page
router.get("/doc", getDocs);

// delete document
router.delete("/doc/:id", deleteDoc);

// update existing document
router.patch("/doc/:id", patchDoc);

module.exports = router;
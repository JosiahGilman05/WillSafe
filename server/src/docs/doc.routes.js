const express = require("express");

const router = express.Router();

const validateMiddleware = require(
    "../shared/middleware/validate.middleware"
);

const {
    paramsIdSchema,
    paginationSchema,
    docSchema,
} = require("./doc.schemas");

const {
    getDoc,
    getDocs,
    newDoc,
    deleteDoc,
    patchDoc,
} = require("./doc.controller");

// create new document
router.post(
    "/",
    validateMiddleware({
        body: docSchema,
    }),
    newDoc
);

// get document by id
router.get(
    "/:id",
    validateMiddleware({
        params: paramsIdSchema,
    }),
    getDoc
);

// get array of user's documents on current page
router.get(
    "/",
    validateMiddleware({
        query: paginationSchema,
    }),
    getDocs
);

// delete document
router.delete(
    "/:id",
    validateMiddleware({
        params: paramsIdSchema,
    }),
    deleteDoc
);

// update existing document
router.patch(
    "/:id", 
    validateMiddleware({
        body: docSchema,
        params: paramsIdSchema,
    }),
    patchDoc
);

module.exports = router;
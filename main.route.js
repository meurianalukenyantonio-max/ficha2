const express = require("express");
const router = express.Router();
const mainController = require("../controllers/main.controllers");

router.get("/info", mainController.info);
router.get("/bemvindo", mainController.bemvindo);
router.get("/soma", mainController.soma);

module.exports = router;
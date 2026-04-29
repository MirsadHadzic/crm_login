const express = require("express");
const interactionController = require("../controllers/interactionController");
const { authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", interactionController.list);
router.post("/", authorizeRoles("admin"), interactionController.create);
router.put("/:id", authorizeRoles("admin"), interactionController.update);
router.delete("/:id", authorizeRoles("admin"), interactionController.remove);

module.exports = router;

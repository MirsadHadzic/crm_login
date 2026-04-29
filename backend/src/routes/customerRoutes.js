const express = require("express");
const customerController = require("../controllers/customerController");
const { authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", customerController.list);
router.get("/:id", customerController.getById);
router.post("/", authorizeRoles("admin"), customerController.create);
router.put("/:id", authorizeRoles("admin"), customerController.update);
router.delete("/:id", authorizeRoles("admin"), customerController.remove);

module.exports = router;

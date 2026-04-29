const express = require("express");
const companyController = require("../controllers/companyController");
const { authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", companyController.list);
router.get("/:id", companyController.getById);
router.post("/", authorizeRoles("admin"), companyController.create);
router.put("/:id", authorizeRoles("admin"), companyController.update);
router.delete("/:id", authorizeRoles("admin"), companyController.remove);

module.exports = router;

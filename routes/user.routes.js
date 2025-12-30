const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const {
  getProfile,
  updateProfile,
  deleteProfile,
} = require("../controllers/user.controller");

router.get("/profile", auth, getProfile);
router.put("/profile", auth, updateProfile);
router.delete("/profile", auth, deleteProfile);

module.exports = router;

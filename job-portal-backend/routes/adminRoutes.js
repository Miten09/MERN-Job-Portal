const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { approveJob } = require("../controllers/adminController");

router.put("/approve/:id", auth, approveJob);

module.exports = router;
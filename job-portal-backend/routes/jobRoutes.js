const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { postJob, getApprovedJobs,getAllJobs } = require("../controllers/jobController");

router.post("/post", auth, role("employer"), postJob);
router.get("/approved", auth, getApprovedJobs);
router.get(
    "/all",
    auth,
    role("admin"),
    getAllJobs
);


module.exports = router;
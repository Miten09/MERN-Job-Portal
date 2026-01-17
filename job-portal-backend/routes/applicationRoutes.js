const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const {
  applyJob,
  updateStatus,
  getEmployerApplications,
  getMyApplications
} = require("../controllers/applicationController");
const role = require("../middleware/roleMiddleware");

router.post("/apply", auth, upload.single("resume"), applyJob);
router.put("/status/:id", auth, updateStatus);
router.get(
  "/employer",
  auth,
  role("employer"),
  getEmployerApplications
);

router.get(
  "/my",
  auth,
  role("jobseeker"),
  getMyApplications
);


module.exports = router;
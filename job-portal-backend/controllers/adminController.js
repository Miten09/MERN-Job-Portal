const Job = require("../models/Job");

exports.approveJob = async (req, res) => {
  const job = await Job.findByIdAndUpdate(
    req.params.id,
    { isApproved: true },
    { new: true }
  );
  res.json(job);
};
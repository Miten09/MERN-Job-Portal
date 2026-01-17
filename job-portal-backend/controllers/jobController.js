const Job = require("../models/Job");

exports.postJob = async (req, res) => {
  const job = await Job.create({ ...req.body, postedBy: req.user.id });
  res.json(job);
};

exports.getApprovedJobs = async (req, res) => {
  const jobs = await Job.find({ isApproved: true });
  res.json(jobs);
};

exports.getAllJobs = async (req, res) => {
  const jobs = await Job.find().populate("postedBy", "name email");
  res.json(jobs);
};

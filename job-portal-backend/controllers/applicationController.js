const Application = require("../models/Application");
const Job = require("../models/Job");

exports.applyJob = async (req, res) => {
  const application = await Application.create({
    job: req.body.job,
    applicant: req.user.id,
    resume: req.file.filename
  });
  res.json(application);
};

exports.updateStatus = async (req, res) => {
  const app = await Application.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(app);
};

exports.getEmployerApplications = async (req, res) => {
  const jobs = await Job.find({ postedBy: req.user.id });

  const jobIds = jobs.map(j => j._id);

  const applications = await Application.find({
    job: { $in: jobIds }
  })
    .populate("applicant", "name email")
    .populate("job", "title company");

  res.json(applications);
};

exports.getMyApplications = async (req, res) => {
  const applications = await Application.find({
    applicant: req.user.id
  }).populate("job", "title company");

  res.json(applications);
};


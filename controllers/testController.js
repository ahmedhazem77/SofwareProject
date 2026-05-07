exports.testHF = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "HF test route is reachable",
  });
};

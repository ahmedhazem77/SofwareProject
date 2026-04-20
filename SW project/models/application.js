const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  user: {
  
  },

  job: {

  },

  coverLetter: {
    
  },

  status: {
   
  },

  appliedAt: {
    
  }
});


applicationSchema.index({ user: 1, job: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);
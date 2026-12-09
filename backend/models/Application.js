const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  eventId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Event', 
    required: true 
  },
  volunteerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['applied', 'selected', 'attended', 'absent'], 
    default: 'applied' 
  }
}, { timestamps: true });

applicationSchema.index({ eventId: 1, volunteerId: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
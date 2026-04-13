import mongoose from 'mongoose';

const PlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a plan name'],
    unique: true,
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
  },
  linkLimit: {
    type: Number,
    required: [true, 'Please provide a link limit'],
  },
  features: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Plan || mongoose.model('Plan', PlanSchema);

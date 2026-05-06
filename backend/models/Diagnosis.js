import mongoose from 'mongoose';

const diagnosisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  applianceType: {
    type: String,
    required: true,
  },
  diyPossible: {
    type: Boolean,
    default: true,
  },
  cost: {
    type: String,
  },
  tools: {
    type: String,
  },
  laborTime: {
    type: String,
  },
  reply: {
    type: String,
  },
  steps: [
    {
      title: String,
      desc: String,
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Diagnosis = mongoose.model('Diagnosis', diagnosisSchema);
export default Diagnosis;

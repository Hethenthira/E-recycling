const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mobile: { type: String, required: true },
  role: { type: String, enum: ['consumer', 'producer'], required: true },
  consumerId: {
    type: String,
    unique: true, // Optional, but can help ensure no duplicate IDs
  },
  producerId: { type: String, unique: true },
}, { timestamps: true });

// Remove the pre-save hook for hashing passwords
// userSchema.pre('save', async function (next) {
//   if (this.isModified('password')) {
//     this.password = await bcrypt.hash(this.password, 10);
//   }
//   next();
// });

const User = mongoose.model('User', userSchema);
module.exports = User;

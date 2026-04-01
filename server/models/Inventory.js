import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      enum: ['food', 'medicine', 'clothes', 'shelter', 'hygiene', 'other'],
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 0
    },
    unit: {
      type: String,
      default: 'units',
      trim: true
    },
    available: {
      type: Boolean,
      default: true
    },
    sourceType: {
      type: String,
      enum: ['admin', 'ngo'],
      required: true
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

inventorySchema.pre('save', function updateAvailability(next) {
  this.available = this.quantity > 0;
  next();
});

const Inventory = mongoose.model('Inventory', inventorySchema);

export default Inventory;

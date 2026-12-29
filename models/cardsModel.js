import mongoose from "mongoose";

const offerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  merchantOrCategory: {
    type: String,
    trim: true,
  }, 
  discountType: {
    type: String,
    enum: ["cashback", "points", "discount", "other"],
    default: "other",
  },
  minSpend:{
    type: mongoose.Schema.Types.Decimal128,
  },
  maxSpend:{
    type: mongoose.Schema.Types.Decimal128,
  },
  capAmount: {
    type: mongoose.Schema.Types.Decimal128,
  },
  validFrom: {
    type: Date,
  },
  validUntil: {
    type: Date,
    index: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const cardsSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
    index: true,
  },
  CardName: {
    type: String,
    required: true,
  },
  CardNo: {
    type: Number,
    required: true,
    select: false,
  },
  IssuedBank: {
    type: String,
    required: true,
  },
  LTF: {
    type: Boolean,
    required: true,
    default: true,
  },
  Varient: {
    type: String,
    required: true,
  },
  IssuedDate: {
    type: Date,
    required: true,
  },
  BillDate: {
    type: Date,
    required: true,
  },
  CardLimit: {
    type: mongoose.Schema.Types.Decimal128,
    required: true,
  },
  UsedLimit: {
    type: mongoose.Schema.Types.Decimal128,
    required: true,
  },
  Offers:[offerSchema]
});

export default mongoose.model("cards", cardsSchema);

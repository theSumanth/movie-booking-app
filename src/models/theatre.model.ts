import { Schema, model } from "mongoose";

const theatreSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    city: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
    address: String,
    movies: {
      type: [Schema.Types.ObjectId],
      ref: "Movie",
    },
  },
  { timestamps: true },
);

const Theatre = model("Theatre", theatreSchema);

export default Theatre;

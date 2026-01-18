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

theatreSchema.index({ city: 1 });
theatreSchema.index({ pincode: 1 });
theatreSchema.index({ movies: 1 });
theatreSchema.index({ name: 1 });

const Theatre = model("Theatre", theatreSchema);

export default Theatre;

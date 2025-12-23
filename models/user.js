const { Schema, model } = require("mongoose");
const { createHmac, randomBytes } = require("crypto");
const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profileImageURL: {
      type: String,
      default: "/images/user.png",
    },
    role: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },
  },
  { timestamps: true }
);

userSchema.pre("save", function (next) {
  if (!this.isModified("password")) return next();

  const salt = randomBytes(16).toString("hex");
  this.password = createHmac("sha256", salt)
    .update(this.password)
    .digest("hex");
  this.salt = salt;

  next();
});

userSchema.static("matchPassword", async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) return null;

  const hash = createHmac("sha256", user.salt).update(password).digest("hex");

  if (hash !== user.password) return null;

  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.salt;

  return userObj;
});

const User = model("user", userSchema);

module.exports = User;

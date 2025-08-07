const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  }, //Here passport-local-mongoose automatically initialize a username and password with hashing we don"t have to define
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);

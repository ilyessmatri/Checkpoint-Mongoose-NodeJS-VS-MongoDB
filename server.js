const express = require("express");
const app = express();
const connectdb = require("./config/connectDB");
const User = require("./model/user");
require("dotenv").config();

connectdb();

const insert = async () => {
  try {
    const user = new User({ name: "john", age: 16, favoriteFood: ["pizza"] });
    user.save();
  } catch (error) {
    console.log(error);
  }
};
insert();
const insertmany = async () => {
  try {
    const result = await User.create([
      { name: "jonouh", age: 15, favoriteFood: ["apple"] },
      { name: "jane", age: 14, favoriteFood: ["orange"] },
      { name: "jawn", age: 12, favoriteFood: ["cookie"] },
    ]);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
insertmany();
const finduser = async () => {
  try {
    const result = await User.find();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
finduser();
const findoneuser = async () => {
  try {
    const result = await User.findOne({ favoriteFood: "pizza" });
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
findoneuser();
const findbyid = async () => {
  try {
    const result = await User.findById("694bc7e43f8a49961f00cf99");
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
findbyid();
const findbyidandupdate = async () => {
  try {
    const user = await User.findById("694bc7e43f8a49961f00cf99");
    user.favoriteFood.push("Humberger");
    await user.save();
    console.log(user);
  } catch (error) {
    console.log(error);
  }
};
findbyidandupdate();
const findAndupdat = async () => {
  try {
    const user = await User.findOneAndUpdate(
      { name: "Jhon" },
      { age: 20 },
      { new: true }
    );

    console.log(user);
  } catch (error) {
    console.log(error);
  }
};
findAndupdat();
const findbyandremove = async () => {
  try {
    const user = await User.findOneAndRemove({
      id: "694bc7e43f8a49961f00cf99",
    });

    console.log(user);
  } catch (error) {
    console.log(error);
  }
};
findbyandremove();

const deleteuser = async () => {
  try {
    const result = await User.deleteMany({ name: "Mary" });

    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
deleteuser();

const findandlimitandsort = async () => {
  try {
    const result = await User.find({ favoriteFood: "pizza" })
      .sort({ name: 1 })
      .limit(2)
      .select("-age")
      .exec((err, result) => {
        if (err) return handleError(err);
        console.log(result);
      });

    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
findandlimitandsort();

app.listen(3000, () => console.log("server is running"));

import db from "../models";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 } from "uuid";
require("dotenv").config();

const hassPassword = (password) => {
  console.log("Hashing password...");
  return bcrypt.hashSync(password, bcrypt.genSaltSync(12));
};

export const registerService = ({ phone, password, name }) =>
  new Promise(async (resolve, reject) => {
    try {
      console.log("=== REGISTER SERVICE ===");
      console.log("Phone:", phone);
      console.log("Name:", name);
      console.log("SECRET_KEY:", process.env.SECRET_KEY);

      const response = await db.User.findOrCreate({
        where: { phone },
        defaults: {
          phone,
          name,
          password: hassPassword(password),
          id: v4(),
        },
      });

      console.log("User created:", response[1]);
      console.log("User data:", response[0]);

      let token = null;

      if (response[1]) {
        token = jwt.sign(
          { id: response[0].id, phone: response[0].phone },
          process.env.SECRET_KEY,
          { expiresIn: "100d" }
        );
      }

      console.log("Generated token:", token);

      resolve({
        err: token ? 0 : 2,
        msg: token
          ? "Register is successfully"
          : "Phone number has been already used",
        token: token || null,
      });
    } catch (error) {
      console.error("REGISTER ERROR:", error);
      reject(error);
    }
  });

export const loginService = ({ phone, password }) =>
  new Promise(async (resolve, reject) => {
    try {
      console.log("=== LOGIN SERVICE ===");
      console.log("Phone input:", phone);
      console.log("Password input:", password);
      console.log("SECRET_KEY:", process.env.SECRET_KEY);

      const response = await db.User.findOne({
        where: { phone },
        raw: true,
      });

      console.log("User found:", response);

      if (!response) {
        console.log("User not found!");
      }

      const isCorrectPassword =
        response && bcrypt.compareSync(password, response.password);

      console.log("Password correct:", isCorrectPassword);

      let token = null;

      if (isCorrectPassword) {
        token = jwt.sign(
          { id: response.id, phone: response.phone },
          process.env.SECRET_KEY,
          { expiresIn: "100d" }
        );
      }

      console.log("Generated token:", token);

      resolve({
        err: token ? 0 : 2,
        msg: token
          ? "Login is successfully !"
          : response
            ? "Password is wrong !"
            : "Phone number not found !",
        token: token || null,
      });
    } catch (error) {
      console.error("LOGIN ERROR:", error);
      reject(error);
    }
  });
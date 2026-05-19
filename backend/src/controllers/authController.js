import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { config } from "../../config.js";
import { databaseState } from "../../database.js";
import { createId, memoryStore } from "../data/memoryStore.js";
import User from "../models/user.js";

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
}

function createToken(user) {
  return jwt.sign(publicUser(user), config.JWT.secret, { expiresIn: "1d" });
}

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Completa nombre, correo y contrasena" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (databaseState.isConnected) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({ message: "El correo ya esta registrado" });
      }

      const user = await User.create({ name, email, password: hashedPassword });
      return res.status(201).json({ user: publicUser(user), token: createToken(user) });
    }

    const existingUser = memoryStore.users.find((user) => user.email === email);
    if (existingUser) {
      return res.status(409).json({ message: "El correo ya esta registrado" });
    }

    const user = { _id: createId("u"), name, email, password: hashedPassword };
    memoryStore.users.push(user);

    return res.status(201).json({ user: publicUser(user), token: createToken(user) });
  } catch (error) {
    return res.status(500).json({ message: "Error al registrar usuario" });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Ingresa correo y contrasena" });
    }

    const user = databaseState.isConnected
      ? await User.findOne({ email })
      : memoryStore.users.find((storedUser) => storedUser.email === email);

    if (!user) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    return res.json({ user: publicUser(user), token: createToken(user) });
  } catch (error) {
    return res.status(500).json({ message: "Error al iniciar sesion" });
  }
}

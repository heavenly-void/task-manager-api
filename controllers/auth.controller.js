import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid"
import jwt from "jsonwebtoken"
import { readUsers, writeUsers } from "../utils/fs.js";
import { JWT_SECRET } from "../config/index.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body
    const users = await readUsers()

    const existedEmail = users.find(u => u.email === email)
    if (existedEmail) {
      return res.status(400).json({
        message: "Email sudah terdaftar"
      })
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const newUser = {
      id: uuidv4(),
      name,
      email,
      password: hashPassword,
      createdAt: new Date().toISOString()
    }

    users.push(newUser)
    await writeUsers(users)

    return res.status(201).json({
      message: "Berhasil mendaftarkan user",
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const users = await readUsers()

    const user = users.find(u => u.email === email)
    if (!user) {
      return res.status(401).json({
        message: "Email atau password tidak valid"
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({
        message: "Email atau password tidak valid"
      })
    }

    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: "7d" })

    return res.status(200).json({ message: "Berhasil login", user: { id: user.id, email: user.email }, token })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}

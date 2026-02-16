import { readUsers } from "../utils/fs.js"

export const getUserProfile = async (req, res) => {
  try {
    const users = await readUsers()
    const user = users.find(u => u.id === req.user.id)
    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan"
      })
    }
    res.json({
      message: 'Berhasil mendapatkan user',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}

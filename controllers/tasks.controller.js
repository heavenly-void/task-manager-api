import { v4 as uuidv4 } from "uuid"
import { readTasks, writeTasks } from "../utils/fs.js"

export const getAllTasks = async (req, res) => {
  try {
    const { completed, sortBy, order } = req.query
    const tasks = await readTasks()
    let filteredTasks = tasks.filter(t => t.userId === req.user.id)

    if (completed === "true" || completed === "false") {
      const isCompleted = completed === "true"
      filteredTasks = filteredTasks.filter(
        t => t.completed === isCompleted
      )
    }

    if (sortBy) {
      const sortOrder = order == "desc" ? -1 : 1
      if (sortBy === "title") {
        filteredTasks.sort((a, b) => sortOrder * a.title.localeCompare(b.title))
      } else if (sortBy === "createdAt") {
        filteredTasks.sort((a, b) =>
          sortOrder * (new Date(a.createdAt) - new Date(b.createdAt))
        )
      }
    }

    return res.status(200).json({
      message: "Berhasil get data tasks",
      data: filteredTasks
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body
    if (!title || typeof title !== "string") {
      return res.status(400).json({
        message: "Title wajib diisi"
      })
    }

    const newTask = {
      id: uuidv4(),
      title,
      description,
      completed: false,
      userId: req.user.id,
      createdAt: new Date().toISOString()
    }

    const tasks = await readTasks()
    tasks.push(newTask);
    await writeTasks(tasks)

    return res.status(201).json({
      message: "Berhasil membuat task",
      data: newTask
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}

export const getTaskById = async (req, res) => {
  try {
    const id = req.params.id
    const tasks = await readTasks()
    const task = tasks.find(t => t.id == id)
    if (!task || task.userId !== req.user.id) {
      return res.status(404).json({
        message: "Task tidak dapat ditemukan"
      })
    }
    return res.status(200).json({
      message: "Berhasil mendapatkan task",
      data: task
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}


export const updateTask = async (req, res) => {
  try {
    const id = req.params.id
    const { title, description, completed } = req.body
    const tasks = await readTasks()
    const task = tasks.find(t => t.id == id)
    if (!task || task.userId !== req.user.id) {
      return res.status(404).json({
        message: "Task tidak dapat ditemukan"
      })
    }
    const taskIndex = tasks.findIndex(t => t.id == id)
    if (title !== undefined) {
      tasks[taskIndex].title = title
    }
    if (description !== undefined) {
      tasks[taskIndex].description = description
    }
    if (typeof completed === "boolean") {
      tasks[taskIndex].completed = completed
    }

    await writeTasks(tasks)

    return res.status(200).json({
      message: "Berhasil mengupdate task",
      data: tasks[taskIndex]
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}

export const deleteTask = async (req, res) => {
  try {
    const id = req.params.id
    const tasks = await readTasks()
    const task = tasks.find(t => t.id == id)
    if (!task || task.userId !== req.user.id) {
      return res.status(404).json({
        message: "Task tidak dapat ditemukan"
      })
    }
    const filteredTasks = tasks.filter(t => t.id !== id)

    await writeTasks(filteredTasks)

    return res.status(200).json({
      message: "Berhasil menghapus task"
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Terjadi kesalahan pada server"
    })
  }
}

import fs from "fs/promises"
import path from "path"

const dataDir = path.join(import.meta.dirname, "../data")

const paths = {
  users: path.join(dataDir, "users.json"),
  tasks: path.join(dataDir, "tasks.json"),
}

async function readJSON(filePath) {
  const data = await fs.readFile(filePath, "utf-8")
  return JSON.parse(data)
}

async function writeJSON(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2))
}

export async function readUsers() {
  return await readJSON(paths.users)
}

export async function writeUsers(users) {
  return await writeJSON(paths.users, users)
}

export async function readTasks() {
  return await readJSON(paths.tasks)
}

export async function writeTasks(tasks) {
  return await writeJSON(paths.tasks, tasks)
}

const db = require("./db");

async function getAllUsers() {
  const [rows] = await db.execute("SELECT * FROM users");
  return rows;
}

async function getUserById(userId) {
  const [rows] = await db.execute("SELECT * FROM users WHERE user_id = ?", [userId]);
  return rows[0] || null;
}

async function getUserByEmail(email) {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0] || null;
}

async function createUser(name, email, password, phone = null, designation = null, role = "staff") {
  const sql =
    "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)";
  const [result] = await db.execute(sql, [name, email, password, phone, designation, role]);
  return result.insertId;
}

async function updateUser(userId, name, phone = null, designation = null) {
  const sql = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?";
  const [result] = await db.execute(sql, [name, phone, designation, userId]);
  return result.affectedRows;
}

async function updateUserStatus(userId, status) {
  const sql = "UPDATE users SET status = ? WHERE user_id = ?";
  const [result] = await db.execute(sql, [status, userId]);
  return result.affectedRows;
}

async function deleteUser(userId) {
  const sql = "DELETE FROM users WHERE user_id = ?";
  const [result] = await db.execute(sql, [userId]);
  return result.affectedRows;
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  updateUserStatus,
  deleteUser,
};


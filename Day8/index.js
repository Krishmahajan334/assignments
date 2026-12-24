const db = require("./db");
const users = require("./users");
const courses = require("./courses");
const modules = require("./modules");

async function main() {
  try {
    const allUsers = await users.getAllUsers();
    console.log("Total users:", allUsers.length);
    console.log("User #1:", (await users.getUserById(1))?.name);
    console.log("User by email:", (await users.getUserByEmail("admin@sunbeaminfo.com"))?.user_id);

    const allCourses = await courses.getAllCourses();
    console.log("Total courses:", allCourses.length);
    console.log("Active courses:", (await courses.getCoursesByStatus("active")).length);
    console.log("Course #1:", (await courses.getCourseById(1))?.course_name);

    const allModules = await modules.getAllModules();
    console.log("Total modules:", allModules.length);
    console.log("Modules for Course #1:", (await modules.getModulesByCourse(1)).length);
    console.log("Module #1:", (await modules.getModuleById(1))?.module_name);
  } finally {
    await db.end();
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});


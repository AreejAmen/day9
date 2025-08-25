/**
 * Load tasks from JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
const fs = require('fs');
function loadTasks(tasks,dbFile) {
     try {
        const data=fs.readFileSync(dbFile,'utf8');
        const parsedData=JSON.parse(data);
        tasks.push(...parsedData);
    } catch (err) {
        console.error(`Error loading tasks from ${dbFile}:`, err);
    }
}

/**
 * Save tasks to JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveTasks(tasks,dbFile) {
   const data=JSON.stringify(tasks,null,2);
    try {
        fs.writeFileSync(dbFile, data,'utf8');
    } catch (err) {
        console.error(`Error saving tasks to ${dbFile}:`, err);
    }
}

/**
 * Load users from JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadUsers(users,dbFile) {
  try{
        const data=fs.readFileSync(dbFile,'utf-8')
        const jsonData=JSON.parse(data)
        users.push(...jsonData)
    }
    catch(error){
        console.error("error loading user",error)
    }
}

/**
 * Save users to JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveUsers(users,dbFile) {
  const data=JSON.stringify(users,null,2);
    try {
        fs.writeFileSync(dbFile,data,'utf8');
    } catch (err) {
        console.error(`error saving users to ${dbFile}:`,err);
    }
}

/**
 * This function will save logged in user to a file named "data/loggedInUser.json"
 *
 * @param {{username: string, email: string, role: 'ADMIN' | 'USER'}} user
 *     This is the user object that will be saved to the file
 */
function saveLoggedInUser(user) {
  try{
        fs.writeFileSync('data/loggedInUser.json',JSON.stringify(user,null,2))
    }
    catch(error){
        console.error("error saving logged in user",error)
    }
}

/**
 * This function will load logged in user from a file named "data/loggedInUser.json"
 * if file does not exist or file is empty it will return null
 *
 * @returns {{username: string, email: string, role: 'ADMIN' | 'USER'} | null} user
 *     This is the user object that will be loaded from the file or null
 *     if file does not exist or file is empty
 */
function loadLoggedInUser() {
  try {
        if (!fs.existsSync('data/loggedInUser.json')){ 
            return null;
        }
        const data=fs.readFileSync('data/loggedInUser.json','utf-8');
        if (!data.trim())return null;
        return JSON.parse(data);
    }
    catch (error){
        console.error("error loading logedin user",error)
        return null;
    }
}
module.exports = {
    loadTasks,
    saveTasks,
    loadUsers,
    saveUsers,
    saveLoggedInUser,
    loadLoggedInUser
};

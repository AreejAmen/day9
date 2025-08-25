// Express Server Entry Point
const express = require('express');
const app = express();
const { loadTasks, loadUsers, saveTasks, saveLoggedInUser, loadLoggedInUser } = require('./utils');
const PORT = 6060;

// Local Database
const tasks = [];
const users = [];

loadTasks(tasks, "data/tasks.json");
loadUsers(users, "data/users.json");
const loggedInUSer = loadLoggedInUser(users, "data/loggedInUser.json");

// Middleware
app.use(express.json());

// Routes
app.get('/api/tasks', (req, res) => {
    // should get all tasks from tasks array
    if(tasks.length==0){
        res.send('no tasks found')
        return;
    }
     res.send(tasks);
});

app.get('/api/tasks/search', (req, res) => {
    // query string should contain keyword and we should search in tasks array using this keyword
    // If the keyword exists on title or description we should respond with this task
    const keyword = req.query.keyword;
    const result = tasks.filter(task =>
        task.title.includes(keyword) || task.description.includes(keyword)
    );
    res.json(result);
});

// YOU MUST BE LOGGED IN TO DO IT
app.post('/api/tasks', (req, res) => {
    // body should contain these info title, description
    // priority(high, low, medium) + the username who created the task
    const {title,description,priority}=req.body;
    const Priorities= ['high','medium','low'];
    if (!title|| !description||!priority)
        return res.send({error:'missing required fields'});
    const loggedInUser = loadLoggedInUser()
    if (!loggedInUser) {
        return res.send({error:'you must be logged in to create task'})
    }
    if (!Priorities.includes(priority))
        return res.send({error: 'Priority must be high or medium or low' });
    const task = {
        title: "", // GET TITLE VALUE FROM request body,
        description: "", // GET DESCRIPTION VALUE FROM request body,
        priority: "", // GET PRIORTY VALUE FROM request body,
        username: "", // GET USERNAME FROM THE USER CURRENTLY LOGGED IN
    }
     const newTask = { title, description, priority,username}
     tasks.push(newTask)
     res.json(newTask)
    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    saveTasks(tasks, "data/tasks.json");
});

// YOU MUST BE LOGGED IN TO DO IT OR YOU ARE THE CREATOR OF THE TASK
app.delete('/api/tasks/',(req, res) => {
    // request should contain id of task to delete
    const id=req.query.id;
    if (!id) {
        return res.send({error : 'Id is required'})
    }
    if(!loggedInUser()){
        return res.json({error:"You must be Logged in"})
    } 

 const task=tasks.find(t=>t.id===id);
  if (!task) {
    return res.json({error:"Task not found"});
  }
    if (loggedInUser().role!=='ADMIN'&&loggedInUser().username!==username){
        return res.json({ error: "You must be admin to delete a task"})
    }

    const updateTasks=tasks.filter(t=>t.id!==id);
    tasks.push(...updateTasks);
    res.json({message : "Task deleted!"})
    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    saveTasks(tasks, "data/tasks.json");
});

app.get("/profile", (req, res)  => {
    // we get query string from req and search user in users array
    const username=req.query.username;
    const user= users.find(u => u.username===username);
    if (user)
        res.send(user);
    else
        res.send({error:'user not found'});
});

// YOU MUST BE LOGGED IN AND HAVE ADMIN ROLE TO DO IT
app.delete("/profile", (req, res)  => {
    // we get query string from req and search user in users array then delete this user
    const {username}=req.query
    if(!username){
        return res.send({error:'Username is required'})
    }
    if (!loggedInUser().role=='ADMIN'||!loggedInUser()) {
        return res.send({error:"You are not admin"})
    }
    const user=users.find(user=>user.username===username)
    if(!user){
        return res.send({error:'User not found'})
    }

    const updateUsers=users.filter(u=>u.username!==username);
    users.push(...updateUsers);
    res.send({message:"User deleted"})
    saveUsers(users, "data/users.json");
});

app.post("/register", (req, res)  => {
    // body should contain these info username, email, password, role (ADMIN or USER)
    const {username,password,email}=req.body
    if (!username||!password||!email) {
        return res.send({error:"All fields are required"})
    }
    const exist=users.find(u=>u.username===username||u.email===email)
    if (exist) {
        return res.send({error:'user exists'})
    }
    // KEEP THIS CODE AFTER ADDING USER TO USERS ARRAY
     
    users.push({username,email,password,role})
    saveUsers(users, "data/users.json");
    return res.send({ message:"Registration successful" });
});

app.post("/login", (req, res)  => {
    // body should contain these info username or email, password
    // After logging user data will be saved into a file named "data/loggedInUser.json"
    // And we will use this file to check authentication for users in specifiec routes
    const {username,email,password}=req.body
    if (!username||!email||!password){
        return res.send({message:'Username and email and password are required'})
    }  
    res.send({message:'login successful'})

    const user=users.find(user=>user.username===req.body.username||user.email===req.body.username);
    if (!user){return res.send({message:"user not found"});
    }
    if (user.password!==req.body.password) {
        return res.send({message:"wwrong password"});
    }
    saveLoggedInUser(user);
});
app.post("/logout",(req,res)=>{
    const fs=require('fs');
    fs.unlink("data/loggedInUser.json",(err)=>{
        if (err){
            return res.send({message:"error logout"});
        }
        res.send({message:"user logged out"});
    });
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

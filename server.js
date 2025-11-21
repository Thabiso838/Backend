const express = require('express') // calls express modules
const app = express(); //initializes the express
const port = 3000;
const recipeRoutes= require('./routes/recipeRoutes')
app.use(express.json())
// fetch method with a root path to test that a server is working ,function waiting for response
app.get('/', (req,res) =>{
    res.send("Server Online")
})

 
//call and initialize routes
app.use('/v1', recipeRoutes)


//Lets put our server online
app.listen(port,()=>{  // wait for request
    console.log(Server running on http://localhost:${port})
})




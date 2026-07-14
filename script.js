const express = require("express");

const app = express()

app.use((req, res, next) =>{
  console.log("middleware 1")
  next()
})

app.use((req, res, next) =>{
  console.log("middleware 2")
  next()
})

app.get('/', (req, res) => {
  res.send('Hello World')
  
})

app.get("/profile", (req,res,next)=> {
  // res.send("bye world")
 return next(new Error ("error aagya bhai"))
})

app.use((err, req, res, next)=>{
  console.error(err.stack)
  res.status(500).send("error aagya server band")
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
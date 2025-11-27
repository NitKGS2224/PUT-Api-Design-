import express from "express";
import postRoute from "./routes/postRoute.js"
import cors from "cors"
const app = express();

app.use(cors({
  origin:"*",
  methods:["GET", "POST", "PUT", "PATCH"]
  
}))
app.use(express.json())
app.post("/api/posts",postRoute)




let PORT = 5000 ;

app.listen(PORT ,()=>{
  console.log(`server is running http//:localhost:${PORT}`)
})
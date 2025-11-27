
import { Router } from "express";


const posts = []
const CounterId = 1
const router = Router();

router.post("/", (req, res) => {

  const { title, description } = req.body

  if (!title || !description)
    res.status(400).json("invalid  informaition");

  const newPost = { id: CounterId++, title, description }

  posts.push(newPost);
  res.json({ success: true, message: "Post Successfully ", post: newPost })

})

router.get("/", (req, res) => {
  res.json({ success: true, posts })
})

router.delete("/:id", (req, res) => {
  const { id } = req.params
  posts = posts.filter((prev)=>prev.id !==Number(id))
  res.json({sucess:true ,message:"post deleted "})
})
export default router

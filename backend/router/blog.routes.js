import express from "express"
import {allBlogs,createBlog,deleteBlog,singleBlog,userBlogs} from "../controller/blog.controller.js"
import { upload } from "../middleware/multer.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";


const router=express.Router();

router.get("/all",allBlogs);
router.post("/create",isAuthenticated, upload.single('image'),createBlog)
router.delete("/delete/:id",isAuthenticated,deleteBlog);
router.get("/user/blogs",isAuthenticated,userBlogs);



export default router;
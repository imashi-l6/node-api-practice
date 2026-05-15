import {Post} from "../models/post.model.js";

//create post
const createPost= async (req,res) =>{
    try {
        //check if user already exists
        const {name,description, age} = req.body;

        if(!name || !description || !age){ 
            return res.status(400).json({
                message: "All the fields are required!"
            });    
        } 

        const post = await Post.create({name,description,age});

        res.status(201).json({
            message: "Post created successfully", post
        });
    

        
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error", error
        });
    }

}

export{
    createPost
}
const express=require("express");
const app=express();
const port=8080;
// to use all viwes folder we have to set our path first then set our view engine
const path=require("path");

// 5)create id for every posts using uuid
const{ v4:uuidv4 }=require('uuid');

// method override is a package which is used bacause html form cannot use patch,put,delete type of request
const methodOverride=require("method-override");
// this is written because this is a middleware its work is to understand the data which is submitted during form filling so all the api requests can uderstand the data because express can't directly understand the data so to parse the data we use middleware 
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.set("view engine","ejs");

// this is the syntax to include public folders in our index.html by this we don't have to to write full directory name to start our port
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));


//we will take it as let because  if we will take const then during deletion it will create problem that's why we will take it let 

let posts=[
    {
        id:uuidv4(),
        username:"How can a student stay consistent while studying daily?",
        content:"Set small daily targets, study at the same time every day, and focus on progress—not perfection. Consistency comes from routine, not motivation."
    },
    {
        id:uuidv4(),
        username:"What projects should a beginner web developer build?",
        content:"Start with a portfolio website, to-do app, form validation, and a CRUD app."
    },
    {
        id:uuidv4(),
        username:"How should a student prepare for campus placements?",
        content:"Focus on core subjects, practice coding regularly, build projects, and revise basics."
    },
    {
        id:uuidv4(),
        username:"How is Generative AI changing the way software is developed?",
        content:"Generative AI helps developers write code faster, find bugs easily, generate documentation, and automate testing. It improves productivity but does not replace human developers."
    }

];
// // restful api
// 1)get api to receive any data from database,it is used to display posts in browser
//here /posts is our name if api because all the operations we are performing are performing on posts,name of api is always a noun 
// app.get("/posts",(req,res)=>{
//     res.render("index.ejs",{posts});
// });
// we have added : in path because we are accepting the username itself from our route means whatever username user will enter it will be stored and printed in browser/screen.
// app.get("/:username",(req,res)=>{
//     let {username}=req.params;
//     res.send(`your entered username is ${username}`);
// });
// app.get("/",(req,res)=>{
//     res.render("index.ejs",{posts});
// });

// 1)Posts api to posts any data or update any data in database
app.get("/posts",(req,res)=>{
    // we will render index.ejs along with posts which is our object
    res.render("index.ejs",{posts});
});
// form is created in new.ejs for creating a form we will use get request we are using get because get will return the form for adding a new post 
// 2)creating a new post /post/new will return a form for entering details for new post
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});
// 2.1)accepting data from form creating and adding  it in posts 
app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4();
    // .push method adds the data entered in form to array  
    posts.push({id,username,content});
    // it post request data entered goes along request body
    console.log(req.body);
    // using res.redirect we can redirect to all posts page(get api page) by deafult it will send get request 
    res.redirect("/posts");
});


// 4)show route get request is used to show the data 
app.get("/posts/:id",(req,res)=>{ 
    // accessing the id from request
    let {id}=req.params;
    console.log(id);
    // finding the id using .find function()
    let post=posts.find((p)=>id===p.id);
    res.render("show.ejs",{post});
});

// patch request,patch work is to update a specific post, we will use id to access it
app.patch("/posts/:id",(req,res)=>{
    // using desctructuring object we will access the id of the requested post which is to  be changes
    let{id}=req.params;
    // we are accessing the requested body content in newcontent
     let newContent=req.body.content;
     let post=posts.find((p)=>id===p.id);
    // updating the content from newcontent
     post.content=newContent;
    console.log(post);
    // this will redirect us from edit form/page to all posts page
    res.redirect("/posts"); 
})
// patch request,creating edit route to create a form to edit a form
app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("edit.ejs",{post});
});


// we will create new route for delete operation 
app.delete("/posts/:id",(req,res)=>{
    // accessing id from req.params
    let {id}=req.params;
    // for deleting posts we will use filter function this function will return posts after filter that post id which we have selected for deleting
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts"); 
})
app.listen(port,()=>{
    console.log("listening to port:8080");
});
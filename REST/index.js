const express = require('express');
const app = express();
const port =8080;
const path = require('path');
const  {v4:uuidv4}=require('uuid');
const methodOverride=require('method-override');

app.use(methodOverride('_method'));
app.use(express.json());

app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');  
app.set('views',path.join(__dirname,'views'));
app.use(express.static(path.join(__dirname,'public'))); 

let posts=[
    {   id:uuidv4(),
        username:'apnacollege',
        content:'Happy coding!'
    },
     {  id:uuidv4(),
        username:'aditi dubey',
        content:'lrarning nodejs is fun!'
    },
     {  id:uuidv4(),
        username:'shadhradha sharma',
        content:'CEO of apnacollege'
    }
];



app.get('/posts',(req,res)=>{
    res.render("index.ejs",{
        posts:posts
    });
}); 

app.get('/posts/new',(req,res)=>{
    res.render("new.ejs");
});

app.post('/posts',(req,res)=>{
     let {username,content}=req.body;
     let id=uuidv4();
     posts.push({id,username,content});
     res.redirect('/posts');
});

app.get('/posts/:id',(req,res)=>{
    let {id}=req.params;
    let post=posts.find((post)=>post.id===id);
    if(!post){
        return res.send('post not found');
    }
    res.render('show.ejs',{post});
});

app.patch('/posts/:id',(req,res)=>{
    let {id}=req.params;
    let newContent=req.body.content;
    let post=posts.find((post)=>post.id===id);
    if(!post){
        return res.send('post not found');
    }
    post.content = newContent;
    console.log(newContent);
    res.redirect('/posts');
});

app.get('/posts/:id/edit',(req,res)=>{
    let {id}=req.params;
    let post=posts.find((post)=>post.id===id);
    if(!post){
        return res.send('post not found');
    }
    res.render('edit.ejs',{post});
});

app.delete('/posts/:id',(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((post)=>post.id!==id);
    res.redirect('/posts');
});

app.listen(port,()=>{
    console.log(`listening to server on port ${port}`);
});
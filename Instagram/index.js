const express = require('express');
const app = express();
const {v4: uuidv4} = require('uuid');

let port=8080;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.get('/', (req, res) => {
    res.send('Welcome to the Instagram API!');
});

let posts=[
    {
        id:uuidv4(),
         username: "aditi",
        caption: "Enjoying my day!"
    },
     {
        id:uuidv4(),
        username: "rahul",
        caption: "Beautiful sunset!"
    },
    {
        id: uuidv4(),
        username: "priya",
        caption: "My first Instagram post"
    }
];

app.get('/posts', (req, res) => {
    res.render('index.ejs',{posts: posts});
});

app.get('/posts/:id', (req, res) => {
    const postId = req.params.id;
    const post = posts.find(p => p.id === postId);  
    res.render('show.ejs', { post: post });
});

app.post('/posts', (req, res) => {
    const { username, caption } = req.body;
    const newPost = {   
        id: uuidv4(),
        username: username,
        caption: caption
    };
    posts.push(newPost);
    res.redirect('/posts');
}); 

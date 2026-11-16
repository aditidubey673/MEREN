const express=require('express');
const app=express();
const port=8080;

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/register',(req,res)=>{
    res.send('Get request received');
});

app.post('/register',(req,res)=>{
    console.log(req.body);
    res.send('Post request received');
});

app.listen(port,(req,res)=>{
    console.log(`Server is running on port ${port}`);
});
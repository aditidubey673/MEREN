const express=require('express');
const app = express();
const path = require('path');


let port =8080;
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.static(path.join(__dirname,"/public/css")));
app.use(express.static(path.join(__dirname,"/public/js")));
app.get('/',(req,res)=>{
    res.render('home.ejs');
})

app.get('/rolldice',(req,res)=>{
    let diceValue = Math.floor(Math.random()*6)+1;
    res.render('rolldice.ejs',{diceValue});   
})

app.get('/instagram/:username',(req,res)=>{
   let {username}=req.params;
   let instadata=require('./data.json');
   let data=instadata[username];

   if(data){
      res.render('instagram.ejs',{data});
   }else{
    res.render('error.ejs');
   }

    
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})   
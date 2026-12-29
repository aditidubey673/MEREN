const express=require("express");
const app = express();

// app.use((req,res,next)=>{

//     console.log("Hi, I am 1st middleware");
//     next();
// });

// app.use((req,res,next)=>{

//     console.log("Hi, I am 2nd middleware");
//     next();
// });

// logger -morgan
// app.use((req,res,next)=>{
//     req.time=new Date(Date.now()).toLocaleString();
//     console.log(req.path,req.hostname,req.method,req.time);
//     next();
//})

// app.use Callback

app.use("/random",(req,res,next)=>{
    console.log("I am only for random");
    next();
});

const checktoken=(req,res,next)=>{
    let {token}=req.query;
    if(token=="giveaccess"){
        next();
    }
    res.send("ACCESS DENIED");
};

app.get("/err",checktoken,(req,res)=>{
    abcd=abcd;
});

app.use((err,req,res,next)=>{
    let {status=500,message="SOME ERROR"}=err;
    res.status(status).send(message);
   
});

// app.use((req,res)=>{
//     res.status(404).send("page not found");
// });
app.use("/api",(req,res)=>{
    res.send("Data");
});

app.get("/",(req,res)=>{
    res.send("this is root page");
});



app.get("/random",(req,res)=>{
    res.send("This is a random page");
});

app.listen(8080,(req,res)=>{
    console.log("listening to port");
});
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path=require('path');
const Chat=require('./models/chat');
const methodOverride = require('method-override');

app.use(methodOverride('_method'));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'/views'));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

main().then(() => {
    console.log('Connection successful');
}).catch(err => {
    console.error('Error connecting to MongoDB:', err);
});
//INDEX ROUTE
app.get('/chats', async (req, res) => {
    let chats = await Chat.find({});
    console.log(chats);
    res.render('index.ejs',{chats});
});

//new chat route
app.get('/chats/new',(req,res)=>{
    res.render('new.ejs');
});
//create chat route
app.post('/chats', (req,res)=>{
    let {from,to,msg}=req.body;
    let date=new Date();
    let chat=new Chat({
        from:from,
        to:to,
        msg:msg,
        createdAt:date
    });
     chat.save().then((res) => {
        console.log('Chat message saved successfully:', res);
    }).catch(err => {
        console.error('Error saving chat message:', err);
    });
    res.redirect('/chats');
});

app.get('/chats/:id/edit', async (req, res) => {
    const { id } = req.params;
    const chat = await Chat.findById(id);
    res.render('edit.ejs', { chat });
});

app.put('/chats/:id', async (req, res) => {
    const { id } = req.params;
    const { from, to, msg } = req.body;
    await Chat.findByIdAndUpdate(id, { from, to, msg });
    res.redirect('/chats');
});

app.delete('/chats/:id', async (req, res) => {
    const { id } = req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect('/chats');
});

app.get('/', (req, res) => {
    res.send('root is working');
});

app.listen(8080,()=>{
    console.log("Server is running on port 8080");
});

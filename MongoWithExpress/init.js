const mongoose = require('mongoose');
const Chat = require('./models/chat');

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

main().then(() => {
    console.log('Connection successful');
}).catch(err => {
    console.error('Error connecting to MongoDB:', err);
});

let allChats =[
    {
        from: 'user1',
        to: 'user2',
        msg: 'Hello, how are you?',
        createdAt: new Date()
    },
    {
        from: 'user2',
        to: 'user1',
        msg: 'I am fine, thank you!',
        createdAt: new Date()
    },
    {
        from: 'user1',
        to: 'user2',
        msg: 'Can we meet up later?',
        createdAt: new Date()
    },
    {
        from: 'user2',
        to: 'user1',
        msg: 'Sure, what time works for you?',
        createdAt: new Date()
    },
    {
        from: 'user1',
        to: 'user2',
        msg: 'How about 5 PM?', 
        createdAt: new Date()
    },
    {
        from: 'user2',
        to: 'user1',
        msg: '5 PM works for me. See you then!',
        createdAt: new Date()       
    }
];

Chat.insertMany(allChats).then((res) => {
    console.log('Chat messages saved successfully:', res);
}).catch(err => {
    console.error('Error saving chat messages:', err);
});

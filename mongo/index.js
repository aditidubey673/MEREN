const mongoose = require('mongoose');

main().then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test', );
}

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

const User = mongoose.model('User', userSchema);
// const Employee = mongoose.model('Employee', userSchema);

const user1 = new User({ name: 'John Doe', age: 30, email: 'john.doe@example.com' });
const user2 = new User({ name: 'Jane Smith', age: 25, email: 'jane.smith@example.com' });


User.insertMany([
    { name: 'John Doe', age: 30, email: 'john.doe@example.com' },
    { name: 'Jane Smith', age: 25, email: 'jane.smith@example.com' }  ,  
    { name: 'Alice Johnson', age: 28, email: 'alice.johnson@example.com'   }
]).then(() => {
    console.log('Users inserted successfully');
}).catch(err => {
    console.log('Error inserting users:', err);
});
User.find().then(users => {
    console.log('All users:', users);
}).catch(err => {
    console.log('Error retrieving users:', err);
});

User.updateOne({ name: 'John Doe' }, { age: 31 }).then(() => {
    console.log('User updated successfully');
}).catch(err => {
    console.log('Error updating user:', err);
} );
User.deleteOne({ name: 'Jane Smith' }).then(() => {
    console.log('User deleted successfully');
}).catch(err => {
    console.log('Error deleting user:', err);
}); 
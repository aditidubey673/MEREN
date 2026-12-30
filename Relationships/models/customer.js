const mongoose=require('mongoose');
const {Schema}=mongoose;

main()
.then(()=>console.log("connection successful"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
};

const orderSchema = new Schema({
    item:String,
    price:Number,
});

const customerSchema = new Schema({
    name:String,
    orders:[{
        type: Schema.Types.ObjectId,
        ref:"Order",
    },
    ],
});


// customerSchema.pre("findOneAndDelete",async()=>{
//     console.log("PRE MIDDLEWARE");
// });

// customerSchema.post("findOneAndDelete",async(customer)=>{
//     if(customer.orders.length){
//         let res = await Order.deleteMany({_id:{$in:customer.orders}});
//         console.log(res);
//     }
// });

customerSchema.post("findOneAndDelete", async (customer) => {
    console.log("Middleware executed!");

    if (!customer) {
        console.log("Customer not found");
        return;
    }

    console.log("Customer orders:", customer.orders);

    if (customer.orders && customer.orders.length > 0) {
        const result = await Order.deleteMany({
            _id: { $in: customer.orders }
        });

        console.log("Deleted orders:", result);
    } else {
        console.log("No orders found in customer document");
    }
});



const Order = mongoose.model("Order",orderSchema);


const Customer = mongoose.model("Customer",customerSchema);

// const addCustomer = async ()=>{
//     let cust1 = new Customer({
//         name:"Rahul Kumar",
//     });

//     let order1 = await Order.findOne({item:"Chips"});
//     let order2 =await Order.findOne({item:"Chocolate"});

//     cust1.orders.push(order1);
//     cust1.orders.push(order2);

//     let result = await cust1.save();
//     console.log(result);
// };

// addCustomer();

// customerSchema.pre("findOneAndDelete",async()=>{
//     console.log("PRE MIDDLEWARE");
// });

// customerSchema.post("findOneAndDelete",async(customer)=>{
//     if(customer.orders.length){
//         let res = await Order.deleteMany({_id:{$in:customer.orders}});
//         console.log(res);
//     }
// });

customerSchema.post("findOneAndDelete", async (customer) => {
    console.log("Middleware executed!");

    if (!customer) {
        console.log("Customer not found");
        return;
    }

    console.log("Customer orders:", customer.orders);

    if (customer.orders && customer.orders.length > 0) {
        const result = await Order.deleteMany({
            _id: { $in: customer.orders }
        });

        console.log("Deleted orders:", result);
    } else {
        console.log("No orders found in customer document");
    }
});

const addData = async ()=>{
    let cust3 = new Customer({
        name:"Aditi",
    });
    let order3 = new Order({
        item:"namkeen",
        price:10,
    });

    await order3.save();

    cust3.orders.push(order3);

    await cust3.save();
}
 //addData();

const deleteData = async ()=>{
    let res = await  Customer.findByIdAndDelete("6b34fc43093b5ac8a2cfec73");
    console.log(res);
}
 deleteData();

// const addOrders = async () =>{
//     let res = await Order.insertMany([
//         {item:"Samosa",price:15},
//         {item:"Chips",price:10},
//         {item:"Chocolate",price:40},
//     ]);
//     console.log(res);
// };
// addOrders();
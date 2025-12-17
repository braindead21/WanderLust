const mongoose = require('mongoose');
const initData = require('./data');
const Listing = require('../models/listing');

const mongoURL = 'mongodb://localhost:27017/wanderlust'; 

main()
.then(()=>{
    console.log('Connected to MongoDB');
})
.catch((err)=>{
    console.log('Error connecting to MongoDB:', err);
});

async function main(){
    await mongoose.connect(mongoURL);
}


const seedDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("Database seeded");
}

seedDB().then(() => {
    mongoose.connection.close();
});
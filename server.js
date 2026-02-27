const express = require('express');
const app = express();

const bodyParser = require('body-parser');

//do 
// it's is the starting of database and backend
app.use(bodyParser.json());

app.listen(8000, () => {
    console.log("server started at port no. 8000");
});

// Routes
app.get('/', (req, res) => {
    res.send("hello jee , kaise ho saare");
});


app.post('/api/cars', (req, res) => {
    const { name, brand } = req.body;

    console.log(name);
    console.log(brand);

    res.send("Car Submitted Successfully");
});

const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/myDatabase')

.then(() => {console.log("connection successful")})
.catch(() => {console.log("recivered an error")});
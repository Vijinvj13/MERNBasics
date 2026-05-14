const express = require('express');
const app = express();
const PORT = 3000;

require('./connection');

// Import model
const productData = require('./model/productData');

// Middleware
app.use(express.json());

// API to read data
app.get('/products', async (req, res) => {
    try {
        const data = await productData.find();
        res.send(data);
    } catch (error) {
        res.status(500).send(error);
    }
});

// API for creating a new document
app.post('/newproduct', async (req, res) => {
    try {
        const item = new productData(req.body);
        await item.save();
        res.status(201).send(item);
    } catch (error) {
        res.status(400).send(error);
    }
});

// Server listening
app.listen(PORT, () => {
    console.log(`Server is listening at port number ${PORT}`);
});
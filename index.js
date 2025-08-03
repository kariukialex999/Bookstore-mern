import express from 'express';
import { PORT, mongoDBURL} from './config.js';
import mongoose from 'mongoose';
import {Book} from './models/bookmodel.js'; // Assuming you have a Book model defined in models/Book.js

const app = express();

//middleware for parsing request body
app.use(express.json());

app.get('/' ,(req, res) => {
    console.log(req);
    return res.status(234).send("Welcome to Kariioki MERN stack tutorial");
})

// all routes are asynchronous?

//Route to save a book
app.post('/books', async(req, res) => {
    try {
        //sending the request with everything
        if (!req.body.title ||
            !req.body.author ||
            !req.body.publishYear
        ) {
            return res.status(400).send({ message: "Send all required fields: title, author, publishYear"});
        }
        const book = newBook = {
            title: req.body.title,
            author: req.body.author,
            publishYear: req.body.publishYear
        }

        // Save the book to the database
        // we create a book schema that we want to save and save it
        await book.save();
        return res.status(201).send({ message: "Book saved successfully", book });
    } catch (error) {
        console.log(error)
        res.status(500).send({ message: error.message})
    }
});

//Route to get all books
//to find a book or all books, we use the Book schema
app.get('/books', async(req, res) => {
    try {
        const books = await Book.find({});
        return res.status(200).json({
            count: books.length,
            data: books
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: error.message})
    }
})

//Route to get a book by ID
app.get('/books/:id', async(req, res) => {
    try {
        const { id } = req.params;
        

        const book = await Book.findById(id);
        return res.status(200).json({book
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: error.message})
    }
})

//Route to update a book
app.put('books/:id', async(req, res) => {
    try {

        //sending the req with everything
        if (!req.body.title ||
            !req.body.author ||
            !req.body.publishYear
        ) {
            return res.status(400).send({ message: "Send all required fields: title, author, publishYear"});
        }
        const { id } = req.params;

        const result = await Book.findByIdAndUpdate(id, req.body);
        if (!result) {
            res.status(400).json({ message: "Book not Found"})
        }
        return res.status(200).send({message: "Book updated successfully"})
    
    } catch (error) {
        console.log(error)
        res.status(500).send({ message: error.message })
    }
})

//Route to delete a book
app.delete('books/:id', async(req, res) => {
    try {

        const { id } = req.params;
        const result = await Book.findByIdAndDelete(id);
        if(!result) {
            res.status(400).json({ message: "Book Not Found"})
        }
        return res.status(200).send({ message: "Book deleted successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).send({ message: error.message})
    }
})

// Connect to MongoDB
// Ensure you have the correct MongoDB connection string
// Replace 'development-cluster' with your actual cluster name
// Ensure you have the correct username and password in the connection string
mongoose
    .connect(mongoDBURL)
    .then(() => {
        console.log("App successfully connected to database");
        app.listen(PORT, () => {
            console.log(`App is listening on port ${PORT}`)
})

    })
    .catch((error) => {
        console.log(error);
    });

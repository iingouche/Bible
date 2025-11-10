import express from  'express';
import mongoose from 'mongoose';
import { bookValidator } from './utils/bookValidation.js';
import * as BookController from './controllers/BookControllers.js';
import handaleValidationErrors from './utils/handaleValidationErrors.js';


mongoose.connect(
    'mongodb+srv://porting:nxz-j9V-VPL-ves@cluster0.azdgtir.mongodb.net/book?retryWrites=true&w=majority&appName=Cluster0'
).then(()=> console.log('DB is connected'))
.catch((err) => console.log('DB error:', err))

const app = express();

app.use(express.json());

app.get('/book', BookController.getAll)
app.post('/book/:id', BookController.getOne) 
app.post('/book', bookValidator,handaleValidationErrors, BookController.create);
app.delete('/book/:id', BookController.remove)
app.patch('/book/:id', bookValidator, handaleValidationErrors, BookController.update)

const HOST = 'localhost'; 
const PORT = 3000;

app.listen(PORT, (err)=>{
    if(err){
        return console.log(err)
    }
    console.log(`Server started at http://${HOST}:${PORT}`)
});
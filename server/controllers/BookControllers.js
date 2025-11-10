import BookModel from '../models/book.js';

export const getOne =  async(req, res) => {
    try{
        const bookId = req.params.id;

        const book = await BookModel.findOne({
            _id: bookId,
             })
             
        if (!book){
            return res.status(500).json({
                message: 'Не удалось вернуть название книги'
            })
        }

        res.json(book)

            
    }catch(err) {
        console.log(err)
        res.status(500).json({
            message: "Не удалось найти книгу"
        });
    }
}

export const remove = async(req, res) => {
    try{
        const bookId = req.params.id;

        const book = await BookModel.findOneAndDelete({
            _id: bookId,
             })
             
        if (!book){
            return res.status(500).json({
                message: 'Не удалось удалить книгу'
            })
        }

        res.json({
            success: true
        })

            
    }catch(err) {
        console.log(err)
        res.status(404).json({
            message: "Не удалось найти книгу"
        });
    }
} 

export const getAll = async(req, res) => {
    try{
        const books = await BookModel.find();

        res.json(books)
    }catch(err){
        
    }
} 

export const create = async (req, res) => {
    try{
        const doc = new BookModel({
            title: req.body.title,
            author: req.body.author,
            year: req.body.year,
        })
        
        const book = await doc.save();

        res.json(book);
    }catch(err){
        console.log(err)
        res.status(500).json({
            message: "Не удалось добавить книгу"
        });
    }
}

export const update = async(req, res) => {
    try {

        const bookId = req.params.id;

        const book = await BookModel.updateOne({
            _id: bookId,
        }, {
            title: req.body.title,
            author: req.body.author,
            year: req.body.year
        })

        res.json({
            succes: true
        })

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Не удалось обновить книгу"
        });
    }
}
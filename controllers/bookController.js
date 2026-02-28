const Book = require("../models/Book");
//bug// no data added to test
//fix// create function  to add
const addBooks = async(req,res)=>{
  try {
    const {title,author,isAvailable}= req.body;
    if (!title || !author) {
  
    return res.status(400).json({ msg: "Missing Data" });
  }
  const book = await book.create({title,author,isAvailable});
  res.status(201).json({ msg: "book Created", data: {name:book.title ,price:book.author,category:book.isAvailable} });
  } catch (error) {
    
  }
}

const reserveBooks = async (req, res) => {
  try{
    //bug//no try and catch to handle the errors
    //fix// we added try and catch


    const { bookIds} = req.body;

  let reservedCount = 0;

  bookIds.forEach(async (id) => {
    await Book.findByIdAndUpdate(id, { isAvailable: false });
    reservedCount++;
  });

  res
    .status(200)
    .json({ msg: "Books reserved successfully", count: reservedCount });

  }catch(err){
    console.log(err);
  }
  
};

const deleteBook = async (req, res) => {
  const { id } = req.params;

  const deletedBook = await Book.findByIdAndRemove(id);

  if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
  res.status(200).json({ msg: "Book deleted" });
};

module.exports = { reserveBooks, deleteBook,addBooks };

import { useState, useEffect } from "react";
import axios from "axios";

function BookForm({ selectedBook, setSelectedBook }) {
  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    quantity: ""
  });

  useEffect(() => {
    if (selectedBook) {
      setBook(selectedBook);
    }
  }, [selectedBook]);

 const handleChange = async (e) => {
  const { name, value } = e.target;

  setBook({
    ...book,
    [name]: value
  });

  // Check ISBN only while adding a new book
  if (name === "isbn" && value && !selectedBook) {
    try {
      const response = await axios.get(
        `http://localhost:8080/books/isbn/${value}`
      );

      if (response.data) {
        const existingBook = response.data;

        const confirmEdit = window.confirm(
          `Book already exists!\n\n` +
          `Title: ${existingBook.title}\n` +
          `Author: ${existingBook.author}\n` +
          `ISBN: ${existingBook.isbn}\n\n` +
          `Do you want to edit this book?`
        );

        if (confirmEdit) {
          setSelectedBook(existingBook);
          setBook(existingBook);
        } else {
          setBook({
            title: "",
            author: "",
            isbn: "",
            quantity: ""
          });
        }
      }
    } catch (error) {
      // ISBN not found, allow new book creation
    }
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedBook) {
        await axios.put(
          `http://localhost:8080/books/${selectedBook.id}`,
          book
        );

        alert("Book Updated Successfully");
      } else {
        await axios.post(
          "http://localhost:8080/books",
          book
        );

        alert("Book Added Successfully");
      }

      setBook({
        title: "",
        author: "",
        isbn: "",
        quantity: ""
      });

      setSelectedBook(null);

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Operation Failed");
    }
  };

  return (
    <div>
      <h2>{selectedBook ? "Update Book" : "Add Book"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="isbn"
          placeholder="ISBN"
          value={book.isbn}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={book.quantity}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {selectedBook ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  );
}

export default BookForm;
import { useState, useEffect } from "react";
import axios from "axios";
import "./BookForm.css";

function BookForm({ selectedBook, setSelectedBook }) {
  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    quantity: ""
  });

  const [showPopup, setShowPopup] = useState(false);
  const [existingBook, setExistingBook] = useState(null);

  useEffect(() => {
    if (selectedBook) {
      setBook(selectedBook);
    }
  }, [selectedBook]);

  const handleChange = async (e) => {
    const { name, value } = e.target;

    setBook((prev) => ({
      ...prev,
      [name]: value
    }));

    if (
      name === "isbn" &&
      value.trim() !== "" &&
      !selectedBook
    ) {
      try {
        const response = await axios.get(
          `http://localhost:8080/books/isbn/${value}`
        );

        if (response.data) {
          setExistingBook(response.data);
          setShowPopup(true);
        }
      } catch (error) {
        // ISBN not found
      }
    }
  };

  const handleEditBook = () => {
    setSelectedBook(existingBook);
    setBook(existingBook);
    setShowPopup(false);
  };

  const handleCancelPopup = () => {
    setBook({
      title: "",
      author: "",
      isbn: "",
      quantity: ""
    });

    setShowPopup(false);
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
      <h2>
        {selectedBook ? "Update Book" : "Add Book"}
      </h2>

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

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h2>📚 Book Already Exists</h2>

            <div className="book-details">
              <p>
                <strong>Title:</strong>{" "}
                {existingBook?.title}
              </p>

              <p>
                <strong>Author:</strong>{" "}
                {existingBook?.author}
              </p>

              <p>
                <strong>ISBN:</strong>{" "}
                {existingBook?.isbn}
              </p>

              <p>
                <strong>Quantity:</strong>{" "}
                {existingBook?.quantity}
              </p>
            </div>

            <p className="message">
              Do you want to edit this book?
            </p>

            <div className="popup-buttons">
              <button
                type="button"
                className="edit-btn"
                onClick={handleEditBook}
              >
                Edit Book
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancelPopup}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookForm;
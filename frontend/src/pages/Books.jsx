import { useState } from "react";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

function Books() {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <div>
      <BookForm
        selectedBook={selectedBook}
        setSelectedBook={setSelectedBook}
      />

      <BookList
        setSelectedBook={setSelectedBook}
      />
    </div>
  );
}

export default Books;
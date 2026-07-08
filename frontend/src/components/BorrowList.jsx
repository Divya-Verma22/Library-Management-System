import { useEffect, useState } from "react";
import axios from "axios";

function BorrowList({ setSelectedBorrow }) {
  const [borrows, setBorrows] = useState([]);

  const fetchBorrows = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/borrows"
      );
      setBorrows(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteBorrow = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8080/borrows/${id}`
      );

      fetchBorrows();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBorrows();
  }, []);

  return (
    <div>
      <h2>Borrow Records</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Book</th>
            <th>Borrow Date</th>
            <th>Return Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {borrows.map((borrow) => (
            <tr key={borrow.id}>
              <td>{borrow.id}</td>

              <td>{borrow.user?.name}</td>

              <td>{borrow.book?.title}</td>

              <td>{borrow.borrowDate}</td>

              <td>{borrow.returnDate}</td>

              <td>
                <button
                  onClick={() =>
                    setSelectedBorrow(borrow)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteBorrow(borrow.id)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BorrowList;
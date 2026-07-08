import { useState } from "react";
import BorrowForm from "../components/BorrowForm";
import BorrowList from "../components/BorrowList";

function Borrows() {
  const [selectedBorrow, setSelectedBorrow] = useState(null);

  return (
    <div>
      <BorrowForm
        selectedBorrow={selectedBorrow}
        setSelectedBorrow={setSelectedBorrow}
      />

      <BorrowList
        setSelectedBorrow={setSelectedBorrow}
      />
    </div>
  );
}

export default Borrows;
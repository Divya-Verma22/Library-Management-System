import { useState } from "react";
import LibraryForm from "../components/LibraryForm";
import LibraryList from "../components/LibraryList";

function Libraries() {
  const [selectedLibrary, setSelectedLibrary] =
    useState(null);

  return (
    <div>
      <LibraryForm
        selectedLibrary={selectedLibrary}
        setSelectedLibrary={setSelectedLibrary}
      />

      <LibraryList
        setSelectedLibrary={setSelectedLibrary}
      />
    </div>
  );
}

export default Libraries;
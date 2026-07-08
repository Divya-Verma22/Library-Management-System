import { useState, useEffect } from "react";
import axios from "axios";

function LibraryForm({
  selectedLibrary,
  setSelectedLibrary,
}) {
  const [library, setLibrary] = useState({
    libraryName: "",
    address: "",
  });

  useEffect(() => {
    if (selectedLibrary) {
      setLibrary({
        libraryName:
          selectedLibrary.libraryName || "",
        address:
          selectedLibrary.address || "",
      });
    }
  }, [selectedLibrary]);

  const handleChange = (e) => {
    setLibrary({
      ...library,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedLibrary) {
        await axios.put(
          `http://localhost:8080/libraries/${selectedLibrary.id}`,
          library
        );

        alert("Library Updated Successfully");
      } else {
        await axios.post(
          "http://localhost:8080/libraries",
          library
        );

        alert("Library Added Successfully");
      }

      setLibrary({
        libraryName: "",
        address: "",
      });

      setSelectedLibrary(null);

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Operation Failed");
    }
  };

  return (
    <div>
      <h2>
        {selectedLibrary
          ? "Update Library"
          : "Add Library"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="libraryName"
          placeholder="Library Name"
          value={library.libraryName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={library.address}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {selectedLibrary
            ? "Update Library"
            : "Add Library"}
        </button>
      </form>
    </div>
  );
}

export default LibraryForm;
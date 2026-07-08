import { useEffect, useState } from "react";
import axios from "axios";

function LibraryList({ setSelectedLibrary }) {
  const [libraries, setLibraries] = useState([]);

  const fetchLibraries = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/libraries"
      );

      setLibraries(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteLibrary = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8080/libraries/${id}`
      );

      fetchLibraries();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLibraries();
  }, []);

  return (
    <div>
      <h2>Libraries List</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Library Name</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {libraries.map((library) => (
            <tr key={library.id}>
              <td>{library.id}</td>
              <td>{library.libraryName}</td>
              <td>{library.address}</td>

              <td>
                <button
                  onClick={() =>
                    setSelectedLibrary(library)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteLibrary(library.id)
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

export default LibraryList;
import { useState, useEffect } from "react";
import axios from "axios";

function UserForm({
  selectedUser,
  setSelectedUser
}) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    if (selectedUser) {
      setUser({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        phone: selectedUser.phone || ""
      });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedUser) {
        await axios.put(
          `http://localhost:8080/users/${selectedUser.id}`,
          user
        );

        alert("User Updated Successfully");
      } else {
        await axios.post(
          "http://localhost:8080/users",
          user
        );

        alert("User Added Successfully");
      }

      setUser({
        name: "",
        email: "",
        phone: ""
      });

      setSelectedUser(null);

      window.location.reload();
    } catch (error) {
  console.error(error);

  if (error.response) {
    alert(error.response.data);
  } else {
    alert("Server Error");   }
}
  };

  return (
    <div>
      <h2>
        {selectedUser
          ? "Update User"
          : "Add User"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={user.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={user.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={user.phone}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {selectedUser
            ? "Update User"
            : "Add User"}
        </button>
      </form>
    </div>
  );
}

export default UserForm;
import { useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

function Users() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div>
      <UserForm
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />

      <UserList
        setSelectedUser={setSelectedUser}
      />
    </div>
  );
}

export default Users;
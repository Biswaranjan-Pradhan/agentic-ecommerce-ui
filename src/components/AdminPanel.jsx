import { useEffect, useState } from "react";
import UsersTable from "./UsersTable";
import Snackbar from "@mui/material/Snackbar";
import ConfirmDeleteUser from "./confirmDeleteUser";

const AdminPanel = () => {
  const [error, setError] = useState("");
  const [userList, setUserList] = useState([]);
  const [filterUserList, setFilterUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const getAllUsers = async () => {
      if (!token) {
        setError("You must be signed in to view the admin panel.");
        return;
      }

      try {
        const response = await fetch("/api/v1/users/admin/all/user/details", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load users.");
        }
        setUserList(data.data?.content);
        setFilterUserList(data.data?.content);
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load users.",
        );
      }
    };

    getAllUsers();
  }, [token]);

  const requestDelete = (user) => {
    setSelectedUser(user);
  }

  const cancelDelete = () => {
    setSelectedUser(null);
  }

  const confirmDelete = async (userId) => {
    if (!selectedUser) return;

    try {
      const deleteRequest = await fetch(
        `/api/v1/users/admin/delete/user/${userId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        },
      );
      if (!deleteRequest.ok) {
        throw new Error("Unable to delete user.");
        
      }
      setUserList((currentUsers) =>
        currentUsers.filter(({ id }) => id !== userId),
      );
      setFilterUserList((currentUsers) =>
        currentUsers.filter(({ id }) => id !== userId),
      );
      setSnackbarMessage("User deleted successfully");
      setSelectedUser(null);
    } catch (error) {
      setSnackbarMessage(error instanceof Error ? error.message : "Unable to delete user");
    }
  }

    const filterAdmin = () => {
      const adminUsers = userList.filter((data) => {
        return data.role === 'ADMIN'
      })
      setFilterUserList(adminUsers);
    }

    const filterUser = () => {
      const users = userList.filter((data) => {
        return data.role === 'USER'
      })
      setFilterUserList(users);
    }
    return (
      <section>
        <div className="flex justify-between items-center">
          <div className="text-xl p-4">Admin Panel ({filterUserList.length} Users)</div>
          <div>
            <span>
              <span className="mr-2">Filters: </span>
              <button className="p-1 mr-4 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-400" onClick={() => setFilterUserList(userList)}>All</button>
              <button className="p-1 mr-4 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-400" onClick={filterAdmin}>Admin</button>
              <button className="p-1 mr-4 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-400" onClick={filterUser}>Users</button>
            </span>
          </div>
        </div>
        {userList && <UsersTable userData={filterUserList} onUserDeleteReq={requestDelete} />}
        {error && <p role="alert">{error}</p>}
        {selectedUser && (
          <ConfirmDeleteUser
            open={true}
            userName={`${selectedUser.firstName} ${selectedUser.lastName}`}
            userRole={selectedUser.role}
            onCancel={cancelDelete}
            onConfirm={() => confirmDelete(selectedUser.id)}
          />
        )}
        <Snackbar
          open={Boolean(snackbarMessage)}
          autoHideDuration={4000}
          message={snackbarMessage}
          onClose={() => setSnackbarMessage("")}
        />
      </section>
    );
  };

  export default AdminPanel;

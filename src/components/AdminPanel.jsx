import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import UsersTable from "./UsersTable";

const AdminPanel = () => {
  const [error, setError] = useState("");
  const [userList, setUserList] = useState([]);
  const [filterUserList, setFilterUserList] = useState([]);
  const token = localStorage.getItem("token");
  const { user } = useContext(AuthContext);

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

  const deleteUser = async (userId) => {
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
    const responseBody = await deleteRequest.text();
    const data = responseBody ? JSON.parse(responseBody) : {};
    if (deleteRequest.ok) {
      setUserList((currentUsers) =>
        currentUsers.filter(({ id }) => id !== userId),
      );
    } else {
      setError(data.message || "Unable to delete user.");
    }
  };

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
                <button  className="p-1 mr-4 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-400" onClick={filterAdmin}>Admin</button>
                <button  className="p-1 mr-4 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-400" onClick={filterUser}>Users</button>
            </span>
        </div>
      </div>
      {userList && <UsersTable userData={filterUserList} userDelete={deleteUser} />}
      {error && <p role="alert">{error}</p>}
    </section>
  );
};

export default AdminPanel;

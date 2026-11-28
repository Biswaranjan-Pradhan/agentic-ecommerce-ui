import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Button from "@mui/material/Button";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignOut = () => {
    logOut();
    navigate("/signin");
  };

  return (
    <section className="mx-auto max-w-8xl p-6">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-4 gap-4">
          <div className="flex border-1 border-gray-100 shadow-sm rounded-md p-4">
            <div>
              <img
                src="https://cdn-icons-png.flaticon.com/512/10337/10337609.png"
                alt="Profile"
                className="h-12 w-12 rounded-full object-cover"
              />
            </div>
            <div className="pl-4">
              <p>Hello,</p>
              <h3 className="text-lg font-semibold">
                {user?.firstName} {user?.lastName}
              </h3>
            </div>
          </div>
          <div className="border-1 border-gray-100 shadow-sm rounded-md p-4 mt-4">
            <Button variant="text" startIcon={<ExitToAppIcon />} onClick={handleSignOut}>
              Signout
            </Button>
          </div>
        </div>
        <div className="col-span-8">
          <h2 className="mb-6 text-xl font-bold text-gray-600">Profile Info</h2>
          <form>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-6">
                <label>First Name</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                  value={user?.firstName}
                  onChange={() => {}}
                />
              </div>
              <div className="col-span-6">
                <label>Last Name</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                  value={user?.lastName}
                  onChange={() => {}}
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-8">
                <div className="col-span-6">
                    <label>Email</label>
                    <input
                        type="email"
                        className="border border-gray-300 rounded px-3 py-2 w-full"
                        value={user?.email}
                        onChange={() => {}}
                    />
                </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-8">
                <div className="col-span-6">
                    <label>Mobile Number</label>
                    <input
                        type="text"
                        className="border border-gray-300 rounded px-3 py-2 w-full"
                        value={user?.phoneNumber}
                        onChange={() => {}}
                    />
                </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-8">
                <div className="col-span-6">
                    <label>Address</label>
                    <input
                        type="text"
                        className="border border-gray-300 rounded px-3 py-2 w-full"
                        value={user?.address}
                        onChange={() => {}}
                    />
                </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;

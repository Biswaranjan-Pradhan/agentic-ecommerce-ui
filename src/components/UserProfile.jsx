import { useContext, useEffect, useReducer, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Button from "@mui/material/Button";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const { user, logOut, updateUser } = useContext(AuthContext);
  const [isProfileEditable, setIsProfileEditable] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const initialProfileInfo = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: ""
  }
  const profileReducer = (state, action) => {
    switch(action.type) {
      case 'SAVE':
        return {
          ...state, [action.field] : action.value
        };
      case 'RESET':
        return action.payload
      default:
        return state;
    }
  }
  const [profile, dispatch] = useReducer(profileReducer, initialProfileInfo)
  const navigate = useNavigate();

  const handleSignOut = () => {
    logOut();
    navigate("/signin");
  };

  const cancelProfileEdit = () => {
    setIsProfileEditable(true);
    setError(false);
    setSuccess('');
  }

  useEffect(() => {
    if(user) {
      const {firstName, lastName, email, phoneNumber, address} = user;
      dispatch({
        type: "RESET",
        payload: {
          firstName: firstName ?? '',
          lastName: lastName ?? '',
          email: email ?? '',
          phoneNumber: phoneNumber ?? '',
          address: address ?? '' 
        }
      })
    }
  }, [user])

  const handleChange = (event) => {
    dispatch({
      type: "SAVE",
      field: event.target.name,
      value: event.target.value
    });
  }

  const profileUpdateHandler = async () => {
    
    try {
      const updateResponse = await fetch(`api/v1/users/update/user/details`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(profile)
      });
      const data = await updateResponse.json();

      if(!updateResponse.ok) {
        throw new Error(data.message);
      }
      updateUser(data.data);
      setSuccess("Profile update successfully");
    } catch(error) {
      setError(error instanceof Error ? error.message : "Unable to update profile")
    } finally {
      setIsSubmitting(false);
    }
  }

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
          <div className="flex justify-between">
            <h2 className="mb-6 text-xl font-bold text-gray-600">Profile Info</h2>
            <div 
              className="text-blue-500 :hover cursor-pointer"
              onClick={() => setIsProfileEditable(false)}
            >Edit Profile</div>
          </div>
          <form>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-6">
                <label>First Name</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                  value={profile?.firstName}
                  name="firstName"
                  onChange={handleChange}
                  disabled={isProfileEditable}
                />
              </div>
              <div className="col-span-6">
                <label>Last Name</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                  value={profile?.lastName}
                  name="lastName"
                  onChange={handleChange}
                  disabled={isProfileEditable}
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-8">
                <div className="col-span-6">
                    <label>Email</label>
                    <input
                      type="email"
                      className="border border-gray-300 rounded px-3 py-2 w-full"
                      value={profile?.email}
                      name="email"
                      onChange={handleChange}
                      disabled={isProfileEditable}
                    />
                </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-8">
                <div className="col-span-6">
                    <label>Mobile Number</label>
                    <input
                      type="text"
                      className="border border-gray-300 rounded px-3 py-2 w-full"
                      value={profile?.phoneNumber}
                      name="phoneNumber"
                      onChange={handleChange}
                      disabled={isProfileEditable}
                    />
                </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-8">
                <div className="col-span-6">
                    <label>Address</label>
                    <input
                      type="text"
                      className="border border-gray-300 rounded px-3 py-2 w-full"
                      value={profile?.address}
                      name="address"
                      onChange={handleChange}
                      disabled={isProfileEditable}
                    />
                </div>
            </div>
            {!isProfileEditable && <div className="grid grid-cols-12 gap-4 mt-8" >
                <div className="col-span-4">
                    <Button variant="contained" disabled={isSubmitting} onClick={profileUpdateHandler}>Save Profile</Button>
                </div>
                <div className="col-span-4">
                    <Button variant="outlined" onClick={cancelProfileEdit}>Cancel</Button>
                </div>
            </div>}

            <p className="text-sm text-red-500 text-left mt-4"> {error && <p role="alert">{error}</p>}</p>
            {success && <p role="status">{success}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;

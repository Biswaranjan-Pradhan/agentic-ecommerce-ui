import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext, useId, useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

const Header = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const id = useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleProfile = () => {
    handleClose();
    navigate("/profile");
  }
  const handleSignOut = () => {
    handleClose();
    logOut();
    navigate("/signin");
  };

  return (
    <header className="flex items-center justify-between bg-gray-800 p-4 text-white">
      <div className="text-2xl font-bold">Agentic Commerce</div>
      <nav aria-label="Main navigation">
        <ul className="flex items-center space-x-4">
          {user?.role == "ADMIN" && <li>
            <Link to="/adminpanel" className="mr-4">
              Admin Pannel
            </Link>
          </li>}
          <li>
            <Link to="/" className="mr-4">
              Dashboard
            </Link>
          </li>
          <li>
            {user ? (
              <span className="mr-4">
                Welcome, {user.firstName}
              </span>
            ) : (
              <Link to="/signin">Signin</Link>
            )}
          </li>
          {user && (
            <li>
              <Button
                id={buttonId}
                aria-controls={open ? menuId : undefined}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={handleClick}
                sx={{textTransform: 'none'}}
              >
                Settings
              </Button>
              <Menu
                id={menuId}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                  list: {
                    "aria-labelledby": buttonId,
                  },
                }}
              >
                <MenuItem onClick={handleProfile}>My account</MenuItem>
                <MenuItem onClick={handleSignOut}>Signout</MenuItem>
              </Menu>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;

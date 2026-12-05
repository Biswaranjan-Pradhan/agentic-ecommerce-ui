import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { AuthContext } from "../context/AuthContext";

const columns = [
  {id: "name", label: "Name", minWidth: 170},
  // { id: "firstName", label: "First Name", minWidth: 170 },
  // { id: "lastName", label: "Last Name", minWidth: 170 },
  {
    id: "phoneNumbar",
    label: "Phone Number",
    minWidth: 170,
    align: "right",
  },
  { id: "email", label: "Email", minWidth: 170 },
  { id: "address", label: "Address", minWidth: 170 },
  { id: "deleteIcon", label: "Action", minWidth: 170 },
];

const UsersTable = ({ userData, userDelete }) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const { user } = React.useContext(AuthContext);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  <b>{column.label}</b>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {userData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover key={row.code}>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <>
                          <TableCell
                            key={column.id}
                            component={column.id === "name" ? "th" : "td"}
                            scope={column.id === "name" ? "row" : undefined}
                            align={column.align}
                          >
                            {column.id === "deleteIcon" ? (
                              <button className="text-red-500 :hover cursor-pointer" onClick={userDelete}>Delete</button>
                            ) : column.format && typeof value === "number" ? (
                              column.format(value)
                            ) : 
                            column.id === "name" ? (
                              <>
                                {`${(row.firstName || '') + " " + (row.lastName || '')}`}
                                <span className="text-green-500">
                                  {row.role === "ADMIN" && <strong> Admin</strong>}
                                </span>
                                <span className="text-blue-500">
                                  {row.id === user.id && <strong> Current User</strong>}
                                </span>
                              </>
                            ) : 
                            (
                              value || '--'
                            )}
                          </TableCell>
                        </>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      {userData.length > 0 && (
        <TablePagination
          rowsPerPageOptions={[10, 25, 50, 100]}
          component="div"
          count={userData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </Paper>
  );
};

export default UsersTable;

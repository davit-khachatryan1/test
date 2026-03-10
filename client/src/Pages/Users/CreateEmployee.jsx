import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createEmployee } from "../../redux/action/user";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const CreateUser = ({ open, setOpen, scroll }) => {
  //////////////////////////////////////// VARIABLES /////////////////////////////////////
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const initialEmployeeState = {
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    phone: "",
    email: "",
  };
  const initialInputErrorState = {
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    phone: "",
  };

  //////////////////////////////////////// STATES /////////////////////////////////////
  const [employeeData, setEmployeeData] = useState(initialEmployeeState);
  const [inputError, setInputError] = useState(initialInputErrorState);

  //////////////////////////////////////// USE EFFECTS /////////////////////////////////////

  //////////////////////////////////////// FUNCTIONS /////////////////////////////////////
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    dispatch(createEmployee(employeeData, setOpen));
    setEmployeeData(initialEmployeeState);
    setInputError(initialInputErrorState);
  };

  const handleChange = (field, value) => {
    setEmployeeData((prevFilters) => ({ ...prevFilters, [field]: value }));
    if (field in inputError && value.trim()) {
      setInputError((prevErrors) => ({ ...prevErrors, [field]: "" }));
    }
  };

  const validateForm = () => {
    const nextErrors = {
      firstName: employeeData.firstName.trim() ? "" : "First name is required",
      lastName: employeeData.lastName.trim() ? "" : "Last name is required",
      username: employeeData.username.trim() ? "" : "User name is required",
      password: employeeData.password.trim() ? "" : "Password is required",
      phone: employeeData.phone.trim() ? "" : "Phone is required",
    };

    setInputError(nextErrors);

    return !Object.values(nextErrors).some(Boolean);
  };

  const handleClose = () => {
    setOpen(false);
    setEmployeeData(initialEmployeeState);
    setInputError(initialInputErrorState);
  };

  return (
    <div>
      <Dialog
        scroll={scroll}
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        fullWidth="sm"
        maxWidth="sm"
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">Add New Employee</div>
          <div className="cursor-pointer" onClick={handleClose}>
            <PiXLight className="text-[25px]" />
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
            <div className="text-xl flex justify-start items-center gap-2 font-normal">
              <PiNotepad size={23} />
              <span>Employee Detials</span>
            </div>
            <Divider />
            <table className="mt-4 border-spacing-y-[4px]">
              <tr>
                <td className="pb-4 text-lg">First Name </td>
                <td className="pb-4">
                  <TextField
                    className="relative"
                    size="small"
                    fullWidth
                    value={employeeData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    error={Boolean(inputError.firstName)}
                    helperText={inputError.firstName}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+2px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
                    }}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Last Name </td>
                <td className="pb-4">
                  <TextField
                    className="relative"
                    size="small"
                    fullWidth
                    value={employeeData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    error={Boolean(inputError.lastName)}
                    helperText={inputError.lastName}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+2px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
                    }}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">User Name </td>
                <td className="pb-4">
                  <TextField
                    className="relative"
                    size="small"
                    fullWidth
                    value={employeeData.username}
                    onChange={(e) => handleChange("username", e.target.value)}
                    error={Boolean(inputError.username)}
                    helperText={inputError.username}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+2px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
                    }}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Email </td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    placeholder="Optional"
                    value={employeeData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                </td>
              </tr>
              <tr>
                <td className="flex items-start pt-2 text-lg">Password </td>
                <td className="pb-4">
                  <TextField
                    className="relative"
                    type="password"
                    value={employeeData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    size="small"
                    fullWidth
                    error={Boolean(inputError.password)}
                    helperText={inputError.password}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+2px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
                    }}
                  />
                </td>
              </tr>
              <tr>
                <td className="flex items-start pt-2 text-lg">Phone </td>
                <td className="pb-4">
                  <TextField
                    className="relative"
                    type="number"
                    size="small"
                    value={employeeData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    fullWidth
                    error={Boolean(inputError.phone)}
                    helperText={inputError.phone}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+2px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
                    }}
                  />
                </td>
              </tr>
            </table>
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={handleClose}
            variant="contained"
            type="reset"
            className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            variant="contained"
            className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin"
          >
            {isFetching ? "Submitting..." : "Submit"}
          </button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CreateUser;

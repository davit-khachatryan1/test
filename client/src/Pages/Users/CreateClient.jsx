import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createClient } from "../../redux/action/user";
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

const CreateClient = ({ open, setOpen, scroll }) => {
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const initialClientState = {
    firstName: "",
    lastName: "",
    username: "",
    phone: "",
    email: "",
  };
  const initialInputErrorState = {
    firstName: "",
    lastName: "",
    username: "",
    phone: "",
    email: "",
  };

  const [clientData, setClientData] = useState(initialClientState);
  const [inputError, setInputError] = useState(initialInputErrorState);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    dispatch(createClient(clientData, setOpen));
    setClientData(initialClientState);
    setInputError(initialInputErrorState);
  };

  const handleChange = (field, value) => {
    setClientData((prevFilters) => ({ ...prevFilters, [field]: value }));
    if (field in inputError && value.trim()) {
      setInputError((prevErrors) => ({ ...prevErrors, [field]: "" }));
    }
  };

  const validateForm = () => {
    const nextErrors = {
      firstName: clientData.firstName.trim() ? "" : "First name is required",
      lastName: clientData.lastName.trim() ? "" : "Last name is required",
      username: clientData.username.trim() ? "" : "User name is required",
      phone: clientData.phone.trim() ? "" : "Phone is required",
      email: clientData.email.trim() ? "" : "Email is required",
    };

    setInputError(nextErrors);

    return !Object.values(nextErrors).some(Boolean);
  };

  const handleClose = () => {
    setOpen(false);
    setClientData(initialClientState);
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
        aria-describedby="alert-dialog-slide-description">
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">Add New Client</div>
          <div className="cursor-pointer" onClick={handleClose}>
            <PiXLight className="text-[25px]" />
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
            <div className="text-xl flex justify-start items-center gap-2 font-normal">
              <PiNotepad size={23} />
              <span>Client Detials</span>
            </div>
            <Divider />
            <table className="mt-4 border-separate border-spacing-y-[4px]">
              <tr>
                <td className="pb-4 text-lg">First Name </td>
                <td className="pb-4">
                  <TextField
                    className="relative"
                    size="small"
                    fullWidth
                    value={clientData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    error={Boolean(inputError.firstName)}
                    helperText={inputError.firstName}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+3px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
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
                    value={clientData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    error={Boolean(inputError.lastName)}
                    helperText={inputError.lastName}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+3px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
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
                    value={clientData.username}
                    onChange={(e) => handleChange("username", e.target.value)}
                    error={Boolean(inputError.username)}
                    helperText={inputError.username}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+3px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
                    }}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Email </td>
                <td className="pb-4">
                  <TextField
                    className="relative"
                    size="small"
                    fullWidth
                    value={clientData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    error={Boolean(inputError.email)}
                    helperText={inputError.email}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+3px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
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
                    value={clientData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    fullWidth
                    error={Boolean(inputError.phone)}
                    helperText={inputError.phone}
                    FormHelperTextProps={{
                      className:
                        "!absolute left-0 top-[calc(100%+3px)] !m-0 !text-[11px] leading-none whitespace-nowrap",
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
            className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            variant="contained"
            className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin">
            {isFetching ? "Submitting..." : "Submit"}
          </button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CreateClient;

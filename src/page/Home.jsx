import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import {
  addStudentApi,
  deleteStudentApi,
  getStudentApi,
  editStudentApi,
} from "../services/allAPI";
import Table from "react-bootstrap/Table";

const Home = () => {
  const [stdData, setStdData] = useState({
    stdName: "",
    phNO: "",
    email: "",
    course: "",
  });

  const [getData, setGetData] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getStudentData();
  }, []);

  const addClick = async () => {
    try {
      const apiResponse = await addStudentApi(stdData);
      if (apiResponse.status === 201) {
        alert("Successfully added");
        getStudentData();
        setStdData({
          stdName: "",
          phNO: "",
          email: "",
          course: "",
        });
      } else {
        alert("Error occurred while adding data");
      }
    } catch (error) {
      console.log(error);
      alert("Error occurred");
    }
  };

  const getStudentData = async () => {
    try {
      const apiResponse = await getStudentApi();
      if (apiResponse.status === 200) {
        setGetData(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
      alert("Error occurred");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      const apiResponse = await deleteStudentApi(id);
      if (apiResponse.status === 200) {
        alert("Deleted successfully");
        getStudentData();
      } else {
        alert("Error occurred while deleting");
      }
    } catch (error) {
      console.log(error);
      alert("Error occurred");
    }
  };

  const editFn = async () => {
    try {
      let reqBody = {
        stdName: stdData.stdName,
        phNO: stdData.phNO,
        email: stdData.email,
        course: stdData.course,
      };

      let apiResponse = await editStudentApi(editId, reqBody);

      if (apiResponse.status === 200) {
        alert("Updated successfully");
        getStudentData();
        setIsEdit(false);
        setEditId(null);
        setStdData({
          stdName: "",
          phNO: "",
          email: "",
          course: "",
        });
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      console.log(error);
      alert("Error occurred");
    }
  };

  const editClick = (editData) => {
    setStdData({
      stdName: editData.stdName,
      phNO: editData.phNO,
      email: editData.email,
      course: editData.course,
    });
    setEditId(editData.id);
    setIsEdit(true);
  };

  return (
    <>
      <Box
        className="m-5"
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
      >
        <h1 className="text-center">Student Management</h1>

        <TextField
          onChange={(e) => setStdData({ ...stdData, stdName: e.target.value })}
          label="Name"
          variant="filled"
          value={stdData.stdName}
        />

        <TextField
          onChange={(e) => setStdData({ ...stdData, phNO: e.target.value })}
          label="Phone Number"
          variant="filled"
          value={stdData.phNO}
        />

        <TextField
          onChange={(e) => setStdData({ ...stdData, email: e.target.value })}
          label="Email ID"
          variant="filled"
          value={stdData.email}
        />

        <TextField
          onChange={(e) => setStdData({ ...stdData, course: e.target.value })}
          label="Course"
          variant="filled"
          value={stdData.course}
        />

        {isEdit ? (
          <button className="btn btn-warning" onClick={editFn}>
            Edit Details
          </button>
        ) : (
          <button
            type="button"
            onClick={addClick}
            className="p-3 btn btn-success rounded text-white text-center"
          >
            Submit
          </button>
        )}
      </Box>

      {getData.length ? (
        <Table striped>
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Phone Number</th>
              <th>Email ID</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {getData.map((eachData, index) => (
              <tr key={eachData.id}>
                <td>{index + 1}</td>
                <td>{eachData.stdName}</td>
                <td>{eachData.phNO}</td>
                <td>{eachData.email}</td>
                <td>{eachData.course}</td>
                <td>
                  <button
                    className="btn btn-warning me-2"
                    onClick={() => editClick(eachData)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => onDeleteClick(eachData.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <h1 className="text-center">No record found</h1>
      )}
    </>
  );
};

export default Home;

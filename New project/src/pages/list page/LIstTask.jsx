import React, { useEffect, useState } from "react";
import "./ListTask.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/AxiosInstance";

function LIstTask() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [tasks, setTasks] = useState([]);
  const fetchTasks = async () => {
    try {
      const res = await axiosInstance.get("/list-task");
      console.log("res", res?.data);
      setTasks(res?.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    try {
      const response = await axiosInstance.delete("/delete-task", {
        data: { id },
      });

      alert("task is deleted");
    } catch (err) {
      console.error("Delete error:", err);
      alert(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleEdit = (task) => {
    navigate("/add-page", { state: task });
  };
  console.log("tasks", tasks);
  return (
    <div className="list-wrap">
      <h2>Task List</h2>

      <table className="task-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Name</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="4" className="no-data">
                No Data Found
              </td>
            </tr>
          ) : (
            tasks.map((task, index) => (
              <tr key={task.id}>
                <td>{index + 1}</td>
                <td>{task.NAME}</td>
                <td>
                  <img src={task.IMAGE} alt="task" className="task-image" />
                </td>
                <td>
                  <button className="btn edit" onClick={() => handleEdit(task)}>
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => deleteTask(task?.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default LIstTask;

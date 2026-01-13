import React, { useEffect, useState } from "react";
import "./AddPage.css";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import axiosInstance from "../../utils/AxiosInstance";

function AddPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const location = useLocation();
  const state = location.state;
  const [task, setTask] = useState();
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0]; // get the first selected file
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    if (!task) {
      alert("Task is required");
      return;
    }

    setLoading(true);

    let imageToSend = imagePreview;

    if (image instanceof File) {
      const reader = new FileReader();
      imageToSend = await new Promise((resolve, reject) => {
        reader.readAsDataURL(image);
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
      });
    }

    // ============ EDIT ============
    if (state) {
      try {
        await axiosInstance.put("/edit-task", {
          id: state.id,
          name: task,
          image: imageToSend,
        });

        alert("Task updated successfully");
        navigate(-1);
      } catch (err) {
        console.log("Edit error:", err);
        alert(err.response?.data?.message || "Failed to update task");
      } finally {
        setLoading(false);
      }

      return;
    }

    // ============ ADD ============
    if (!imageToSend) {
      alert("Image is required");
      setLoading(false);
      return;
    }

    try {
      await axiosInstance.post("/add-task", {
        name: task,
        image: imageToSend,
      });

      alert("Added successfully");
      setTask("");
      setImage(null);
      setImagePreview("");
    } catch (err) {
      console.log("Add error:", err);
      alert(err.response?.data?.message || "Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Safely check if state exists
    if (state?.NAME) {
      setTask(state.NAME);
    }
    if (state?.IMAGE) {
      setImagePreview(state.IMAGE);
      setImage(null);
    }
  }, [state]);
  console.log("token", state);
  console.log("image", image);
  return (
    <div className="addpage-wrap">
      <div className="ad-page-contents">
        <div className="ad-blog-task">
          <label>
            Task <span style={{ color: "red" }}>*</span>
          </label>
          <input
            placeholder="Enter Name"
            type="text"
            onChange={(e) => setTask(e.target.value)}
            value={task}
          />
        </div>
        <div className="ad-blog-task">
          <label>
            Image <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="file"
            accept="image/*" // allow only images
            onChange={handleImageChange}
          />
        </div>

        {/* Preview Selected Image */}
        {imagePreview && (
          <div className="image-preview">
            <img
              src={imagePreview}
              alt="Preview"
              style={{ width: "100%", marginTop: "10px" }}
            />
          </div>
        )}

        <div className="ad-blog-btn-wrap">
          <button className="ad-blog-btn" onClick={handleSubmit}>
            {loading ? <ClipLoader size={20} /> : state ? "Edit" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddPage;

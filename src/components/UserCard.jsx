import React from "react";
import { Trash2, FileText, Mail, Phone, User } from "lucide-react";
import "./UserCard.css";

const UserCard = ({  name, email, phone, jobTitle, status, resumeUrl, onDelete,id, setStatusFlag , }) => {

  
  async function onhandleChange(newStatus) {
    try {
      let res = await fetch(`https://refralmanagementbackend.onrender.com/api/candidates/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      let data = await res.json();
      console.log("Updated:", data);
setStatusFlag((prev)=>prev+1)
      alert("Status updated successfully");

    } catch (error) {
      console.error("Error updating status:", error);
    }
  }
async function onDelete() {
  try {
    let res = await fetch(`https://refralmanagementbackend.onrender.com/api/candidates/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    });

    let data = await res.json();
    console.log("Deleted:", data);

    alert("User deleted successfully");
setStatusFlag((prev)=>prev+1)
  } catch (err) {
    console.log("Delete Error:", err);
  }
}

  return (
    <div className="usercard-container">

      {/* Top Section */}
      <div className="usercard-top">
        <div className="user-icon">
          <User size={40} />
        </div>

        <div className="user-info">
          <h3 className="user-name">{name}</h3>

          <span className={`status-badge ${(status || "Pending").toLowerCase()}`}>
            {status || "Pending"}
          </span>
        </div>

        <Trash2 className="delete-icon" size={22} onClick={onDelete} />
      </div>

      {/* Details Section */}
      <div className="user-details">

        <p className="detail-item"><Mail size={18}/> {email}</p>
        <p className="detail-item"><Phone size={18}/> {phone}</p>
        <p className="detail-item"><FileText size={18}/> {jobTitle}</p>

        {resumeUrl && (
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="resume-link">
            View Resume
          </a>
        )}
      </div>

      {/* Status Update Dropdown */}
      <div className="update-status-section">
        <label>Update Status</label>

        <select
          className="status-select"
          defaultValue={status || "Pending"}
          onChange={(e) => onhandleChange(e.target.value)}
        >
          <option>Pending</option>
          <option>Reviewed</option>
          <option>Hired</option>
        </select>
      </div>

    </div>
  );
};

export default UserCard;

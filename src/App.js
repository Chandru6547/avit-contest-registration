import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StudentRegistration() {
  const [loading, setLoading] = useState(false);

  const batches = [
    "CSE-A",
    "CSE-B",
    "CSE-C",
    "CSM",
    "CSD",
    "CSC",
    "ECE",
    "EEE",
    "MECH",
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    regNo: "",
    phNo: "",
    college: "AVIT",
    year: 4,
    batch: "CSE-A",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      regNo: "",
      phNo: "",
      college: "AVIT",
      year: 4,
      batch: "CSE-A",
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

    try {
      const response = await fetch(
        "https://tssplatform.onrender.com/recreateStudentWithMail",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        toast.success("Account created successfully");
        resetForm();
      }
    } catch (err) {
      toast.error("Something went wrong");
    }

    setLoading(false);
  };
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <style>{`
        *{
          box-sizing:border-box;
        }

        body{
          margin:0;
          font-family:'Segoe UI',sans-serif;
        }

        .page{
          min-height:100vh;
          background: linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb);
          display:flex;
          justify-content:center;
          align-items:center;
          padding:30px;
        }

        .card{
          width:100%;
          max-width:850px;
          background:rgba(255,255,255,0.12);
          backdrop-filter:blur(18px);
          border:1px solid rgba(255,255,255,0.2);
          border-radius:24px;
          padding:40px;
          box-shadow:0 15px 40px rgba(0,0,0,0.25);
        }

        .title{
          text-align:center;
          color:white;
          font-size:34px;
          font-weight:700;
          margin-bottom:10px;
        }

        .subtitle{
          text-align:center;
          color:#dbeafe;
          margin-bottom:35px;
        }

        .grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:20px;
        }

        .field{
          display:flex;
          flex-direction:column;
        }

        label{
          color:white;
          margin-bottom:8px;
          font-size:14px;
          font-weight:600;
        }

        input,
        select{
          padding:15px;
          border:none;
          outline:none;
          border-radius:14px;
          background:rgba(255,255,255,0.18);
          color:white;
          font-size:15px;
          transition:.3s;
        }

        input::placeholder{
          color:#d1d5db;
        }

        input:focus,
        select:focus{
          background:rgba(255,255,255,0.25);
          box-shadow:0 0 0 3px rgba(96,165,250,.5);
        }

        select option{
          color:black;
        }

        .disabled{
          background:#dbeafe !important;
          color:#1e293b !important;
        }

        .full{
          margin-top:20px;
        }

        .note{
          margin-top:25px;
          background:rgba(255,255,255,0.1);
          padding:16px;
          border-radius:14px;
          color:white;
          text-align:center;
          font-size:15px;
        }

        .btn{
          width:100%;
          margin-top:25px;
          padding:16px;
          border:none;
          border-radius:16px;
          background:#06b6d4;
          color:white;
          font-size:17px;
          font-weight:700;
          cursor:pointer;
          transition:.3s;
        }

        .btn:hover{
          background:#0891b2;
          transform:translateY(-2px);
        }

        .btn:disabled{
          opacity:.7;
          cursor:not-allowed;
        }

        @media(max-width:768px){
          .grid{
            grid-template-columns:1fr;
          }

          .card{
            padding:25px;
          }

          .title{
            font-size:28px;
          }
        }
      `}</style>

      <div className="page">
        <div className="card">

          <div className="title">TSS Student Registration</div>

          <div className="subtitle">
            AVIT Final Year Student Portal
          </div>

          <form onSubmit={handleSubmit}>

            <div className="grid">

              <div className="field">
                <label>Student Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter student name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Register Number</label>
                <input
                  type="text"
                  name="regNo"
                  placeholder="Register Number"
                  value={formData.regNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phNo"
                  placeholder="Phone Number"
                  value={formData.phNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>College</label>
                <input
                  className="disabled"
                  value="AVIT"
                  disabled
                />
              </div>

              <div className="field">
                <label>Year</label>
                <input
                  className="disabled"
                  value="4"
                  disabled
                />
              </div>

            </div>

            <div className="field full">
              <label>Department / Batch</label>

              <select
                name="batch"
                value={formData.batch}
                onChange={handleChange}
              >
                {batches.map((batch) => (
                  <option key={batch} value={batch}>
                    {batch}
                  </option>
                ))}
              </select>
            </div>

            <div className="note">
              🔐 Password will be the student's Register Number
            </div>

            <button className="btn" disabled={loading}>
              {loading ? "Creating Student..." : "Create Student"}
            </button>

          </form>
        </div>
      </div>
    </>
  );
}
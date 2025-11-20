import React, { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';
import Card from '../components/Card';
import { Users, Clock, TrendingUp, UserCheck, FileX, User } from "lucide-react";
import Search from '../components/Search';
import "./Dash.css";
import UserCard from '../components/UserCard.jsx';
// import UserCard from '../components/userCard';

const DashBoard = () => {
  const [flag, setFlag] = useState(false);
  const [candidates, setCandidates] = useState([]);
  const [statusFlag,setStatusFlag]=useState(1)
  const [searchInput,setSearchInput]=useState("")
  const [selectedStatus,setSelectedStatus]=useState("all status")
  console.log(selectedStatus)
console.log(candidates)
  // Form State
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    jobTitle: "",
    resume: null,
  });

  // Fetch all candidates
  let [total,setTotal]=useState(0)
  async function fetchData() {
    try {
      let res = await fetch("https://refralmanagementbackend.onrender.com/api/candidates");
      let data = await res.json();
     setTotal(data)
      console.log("d")
      setCandidates(data);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);
  useEffect(() => {
    fetchData();
  }, [statusFlag,searchInput]);
   async function fetchByStatus(){
            try{
                let res = await fetch(`https://refralmanagementbackend.onrender.com/api/candidates?status=${selectedStatus}`)
                let data = await res.json()
                setCandidates(data)
            }catch(err){
            console.log(err)
        }
        }
console.log(searchInput)
useEffect(()=>{
    if(selectedStatus==="All Status"){
        fetchData()
    }
    else{
       fetchByStatus()
    }
},[selectedStatus])
useEffect(()=>{
    if(searchInput===""){
        return 
    }
    let timer 
    timer= setTimeout(async()=>{
        let res = await fetch(`https://refralmanagementbackend.onrender.com/api/candidates?search=${searchInput}`)
        let data = await res.json()
        // console.log("debounce",data)
        setCandidates(data)
       
    },1000)

    return()=>{
        clearTimeout(timer)
    }
},[searchInput])
  // Submit Referral Form
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      let formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("jobTitle", form.jobTitle);
      if (form.resume) formData.append("resume", form.resume);

      let res = await fetch("https://refralmanagementbackend.onrender.com/api/candidates", {
        method: "POST",
        body: formData,
      });

      let data = await res.json();
      console.log("Candidate Added:", data);

      fetchData();
      setFlag(false);

      // Reset form
      setForm({
        name: "",
        email: "",
        phone: "",
        jobTitle: "",
        resume: null,
      });

    } catch (err) {
      console.log("Submit Error:", err);
    }
  }

  return (
    <div>
      <NavBar flag={flag} setFlag={setFlag} />

      {/* Stats Cards */}
      <div className='cards' style={{ display: "flex" }}>
        <Card label="Total Candidate" value={total.length} icon={<Users />} />
        <Card label="Pending" value={candidates.filter(c => c.status === "Pending").length} icon={<Clock />} />
        <Card label="Review" value={candidates.filter(c => c.status === "Reviewed").length} icon={<TrendingUp />} />
        <Card label="Hired" value={candidates.filter(c => c.status === "Hired").length} icon={<UserCheck />} />
      </div>

      <Search  setSearchInput={setSearchInput} setSelectedStatus={setSelectedStatus}/>

      {/* Referral Form Dialog */}
      {flag && (
        <div className="dialog-overlay">
          <div className="dialog-box">

            <h2 className="dialog-title">Refer a Candidate</h2>
            <p className="dialog-sub">Fill out the form below to refer a candidate.</p>

            <form className="referral-form" onSubmit={handleSubmit}>

              <label>
                Candidate Name
                <input
                  type="text"
                  placeholder="John Doe"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  placeholder="john@example.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>

              <label>
                Phone Number
                <input
                  type="text"
                  placeholder="9876543210"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>

              <label>
                Job Title
                <input
                  type="text"
                  placeholder="Senior Developer"
                  required
                  value={form.jobTitle}
                  onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
                />
              </label>

              <label>
                Resume (Optional)
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setForm({ ...form, resume: e.target.files[0] })}
                />
                <small>PDF only</small>
              </label>

              <button type="submit" className="submit-ref-btn">Submit Referral</button>
              <button type="button" className="dialog-close-btn" onClick={() => setFlag(false)}>
                Cancel
              </button>
            </form>

          </div>
        </div>
      )}
<div className="user-list-container">
  {candidates.length > 0 ? (
    candidates.map((ele) => (
      <UserCard
        key={ele._id}
        name={ele.name}
        email={ele.email}
        phone={ele.phone}
        jobTitle={ele.jobTitle}
        status={ele.status}
        id={ele._id}
        statusflag={statusFlag}
        setStatusFlag={setStatusFlag}
        resumeUrl={ele.resumeUrl}
      />
    ))
  ) : (
    <h2>There are no referrals</h2>
  )}
</div>

    </div>
  );
};

export default DashBoard;

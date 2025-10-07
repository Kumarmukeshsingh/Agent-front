import React, { useEffect } from "react";
import { useState, ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";

function Home() {
  const token = localStorage.getItem("token");
  const [member, SetMember] = useState([]);
  const [loginAgent, setLoginAgent] = useState("");
  const [loginAgentphone, setLoginAgentphone] = useState("");
  const [loginAgentEmail, setLoginAgentEmail] = useState("");
  const [file, setFile] = useState();
  const [priview, setpreview] = useState(null);

  const navigate = useNavigate();
  useEffect(() => {
    setLoginAgent(localStorage.getItem("agentname"));
    setLoginAgentphone(localStorage.getItem("phone"));
    setLoginAgentEmail(localStorage.getItem("email"));
    fetchmember();
  }, []);

  const fetchmember = async () => {
    try {
      const url = "http://localhost:8081/api/member";
      const res = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      SetMember(data);
    } catch (error) {
      console.log(error);
    }
  };
  // const handleFileInput = (e) => {
  //   console.log(e.target.files);

  //   if (e.target.files) {
  //     setFile(e.target.files[0]);
  //   }
  // };

  // const handleFileSubmit = async (e) => {
  //   if (!file) {
  //     alert("plileease select file");
  //   }
  //   const formData = new FormData();
  //   formData.append("file", file);
  //   console.log("formdata--", formData);

  //   try {
  //     // https://httpbin.org/post
  //     const url = "http://localhost:8081/csv/file";
  //     const res = await fetch(url, {
  //       method: "POST",
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //         "content-type": file.type,
  //         "Content-Type": "multipart/form-data",
  //         "content-length": `${file.size}`, // 👈 Headers need to be a string
  //         "Access-Control-Allow-Origin": "*",
  //       },
  //       body: formData,
  //     });

  //     console.log("response--", res);
  //     if (res.ok) {
  //       const data = await res.json();
  //       console.log(data);

  //       console.log("upload  succesfully ");
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const handleDeleteContact = async (e) => {
    const id = e.target.id;
    const token = localStorage.getItem("token");
    // const url = "https://agent-server-395n.onrender.com/"
  
    try {
      const res = await fetch(`https://agent-server-395n.onrender.com/api/member/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
      const result = await res.json();
      console.log(result);
      SetMember(member.filter((item) => item._id != id));
      alert("delete successfull");
    } catch (error) {
      console.log(error.message);
    }
  };
  const handleLogout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("agentname");
    localStorage.removeItem("phone");
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };
  useEffect(() => {
    setTimeout(() => {
      handleLogout();
    }, 10000 * 30);
  }, []);
  return (
    <>
      <div className="">
        <div className=" rounded-lg bg-blue-50 p-3">
          <h1 className="text-xl font-bold">AGENT DETAILS </h1>
          <div className="  flex justify-between max-sm:flex-col">
            <h1>
              <span className="font-bold">NAME :</span> {loginAgent}
            </h1>
            <h1>
              <span className="font-bold">PHONE :</span> {loginAgentphone}
            </h1>
            <h1>
              <span className="font-bold">Email :</span> {loginAgentEmail}
            </h1>
          </div>
          <div>
            <button
              className="bg-blue-500 rounded-md p-1 pl-2 pr-2 text-white mt-2"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>

        {/* add data   */}
        <div className="flex justify-between gap-3 p-5 rounded-lg max-sm:flex-col">
          <div className="flex gap-5 max-sm:border  justify-center">
            <Link to="/create">
              <button className="bg-blue-400 p-1 rounded-xl pl-3 pr-3">
                ADD
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* show data */}
      {/* <div className="flex justify-between border p-1 m-2 pl-5 pr-5 rounded-md">
        <div className="flex flex-col justify-start">
          <h1 className="text-start">
            <span className="font-bold">Name : </span>
          </h1>
          <h1 className="text-start">
            <span className="font-bold">Pnone : </span>
          </h1>
          <h1 className="text-start">
            <span className="font-bold">Notes : </span>
          </h1>
        </div>
        <div className="flex flex-row">
          <Link to="/home">
            <button className="bg-green-300 p-1 pr-3 pl-3 rounded-md m-3">
              edit
            </button>
          </Link>

          <Link>
            <button
              className="bg-red-300 p-1 pr-3 pl-3 rounded-md m-3 "
              onClick={handleDeleteContact}
            >
              delete
            </button>
          </Link>
        </div>
      </div> */}
      {member.map((d) => {
        return (
          <div className="flex justify-between border p-1 m-2 pl-5 pr-5 rounded-md">
            <div className="flex flex-col justify-start" key={d._id}>
              <h1 className="text-start">
                <span className="font-bold">Name : </span>
                {d.name}
              </h1>
              <h1 className="text-start">
                <span className="font-bold">Pnone : </span>
                {d.phone}
              </h1>
              <div className="">
                <h1 className="text-start">
                  <span className="font-bold">Notes : </span> {d.notes}
                </h1>
              </div>
            </div>
            <div className="flex flex-row  max-sm:flex-col">
              <Link to="/update" state={d}>
                <button className="bg-green-300 p-1 pr-3 pl-3 rounded-md m-3">
                  edit
                </button>
              </Link>
              <Link>
                <button
                  className="bg-red-300 p-1 pr-3 pl-3 rounded-md m-3"
                  onClick={handleDeleteContact}
                  id={d._id}
                >
                  delete
                </button>
              </Link>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default Home;

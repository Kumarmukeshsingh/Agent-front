import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
function Update() {
  const navigate = useNavigate();
  const location = useLocation();
  const member = location.state;
  const id = member._id;
  console.log(id);

  const [loding, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const [input, setInput] = useState({
    name: "",
    phone: "",
    notes: "",
  });
  const token = localStorage.getItem("token");
  const handleInupt = (e) => {
    const { name, value } = e.target;
    const copyInput = { ...input };
    copyInput[name] = value;
    setInput(copyInput);
    setIsEmpty(false);

    // setInput({ ...input, [e.target.name]: e.target.value });
  };
  const handleUpdate = async (e) => {
    e.preventDefault();
    console.log(input);
    setLoading(true);
    try {
      const res = await fetch(`https://agent-server-395n.onrender.com/api/member/update/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify(input),
      });
      const ans = await res.json();
      console.log(ans);
      if (res.ok) {
        navigate("/home");
      }
      if (!res.ok) {
        // setError(true);
      }
      if (!input.name || !input.phone || !input.notes) {
        setIsEmpty(true);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      setError(true);
      // navigate("/update");
    }
  };

  return (
    <div className="flex justify-center rounded-lg ">
      <form
        onSubmit={handleUpdate}
        className="border m-10 p-10  w-80 rounded-lg bg-slate-400"
      >
        <h1 className="text-2xl font-bold">Update member</h1>
        <hr className=" mb-5" />
        <div className=" ">
          <label className="font-bold  " htmlFor="name">
            Name :{member.name}
          </label>
          <input
            className="m-2 rounded-md p-1"
            onChange={handleInupt}
            type="text"
            id="name"
            name="name"
            value={input.name}
          />
        </div>

        <div>
          <label className="font-bold">Phone: {member.phone}</label>
          <input
            className="m-2 rounded-md p-1"
            onChange={handleInupt}
            type="phone"
            id="phone"
            name="phone"
            value={input.phone}
          />
        </div>
        <div>
          <label className="font-bold">Notes:</label> <br />
          <textarea
            className="rounded-md p-2 border-none"
            onChange={handleInupt}
            type="text"
            name="notes"
            value={input.notes}
            rows="5"
            cols="25"
            placeholder={member.notes}
          ></textarea>
        </div>

        {isEmpty ? <p className="text-red-500"> all field are reqired.</p> : ""}
        <div>
          <button
            className="bg-blue-500 rounded-md p-1 pl-2 pr-2 font-bold hover:bg-blue-400"
            type="submit"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
}

export default Update;

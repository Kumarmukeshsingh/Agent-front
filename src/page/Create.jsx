import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Create() {
  const navigate = useNavigate();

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
    // setInput({ ...input, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(input);
    setLoading(true);
    try {
      const res = await fetch("https://agent-server-395n.onrender.com/api/member/create", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify(input),
      });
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
    }
  };
  return (
    <div className="flex justify-center rounded-lg ">
      <form
        onSubmit={handleSubmit}
        className="border m-10 p-10  w-80 rounded-lg bg-slate-400"
      >
        <h1 className="text-2xl font-bold">Create Member </h1>
        <hr className=" mb-5" />
        <div className=" ">
          <label className="font-bold  " htmlFor="name">
            Name :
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
          <label className="font-bold" htmlFor="phone">
            Phone:
          </label>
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
          ></textarea>
        </div>
        {isEmpty && <p className="text-red-500"> all field are reqired.</p>}
        <div>
          <button
            className="bg-blue-500 rounded-md p-1 pl-2 pr-2 font-bold hover:bg-blue-400"
            type="submit"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

export default Create;

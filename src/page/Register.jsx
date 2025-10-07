import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Register() {
  const navigate = useNavigate();

  const [loding, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const [input, setInput] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });
  const handleInupt = (e) => {
    // const { name, value } = e.target;
    // const copyInput = { ...input };
    // copyInput[name] = value;
    // setInput(copyInput);
    setInput({ ...input, [e.target.name]: e.target.value });
    setIsEmpty(false);
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    console.log(input);
    setLoading(true);
    // const url = "https://jsonplaceholder.typicode.com/todos";
    const url = "https://agent-server-395n.onrender.com/api/user/register";
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify(input),
      });
      console.log(res);

      if (res.ok) {
        navigate("/");
      }
      if (!res.ok) {
        // setError(true);
      }
      if (!input.email || !input.password || !input.username || !input.phone) {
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
        onSubmit={handleRegister}
        className="border m-10 p-10  w-80 rounded-lg bg-slate-400"
      >
        <h1 className="text-2xl font-bold">Agent Register</h1>
        <hr className=" mb-5" />
        <div className="">
          <label className="font-bold  ">Name :</label>
          <input
            className="m-2 rounded-md p-1"
            onChange={handleInupt}
            type="text"
            id="username"
            name="username"
            value={input.username}
          />
        </div>
        <div>
          <label className="font-bold">Email :</label>
          <input
            className="m-2 rounded-md p-1"
            onChange={handleInupt}
            type="email"
            id="email"
            name="email"
            value={input.email}
            required
          />
        </div>
        <div>
          <label className="font-bold">Phone:</label>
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
          <label className="font-bold ">Password :</label>
          <input
            className="m-2 rounded-md p-1"
            onChange={handleInupt}
            autoComplete="true"
            type="password"
            pattern ="(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*_=+-]).{8,16}"
            id="password"
            name="password"
            placeholder="Eample@123"
            value={input.password}
          />
        </div>
        {isEmpty ? (
          isEmpty ? (
            <p className="text-red-500"> all field are reqired.</p>
          ) : (
            ""
          )
        ) : error ? (
          <p className="text-red-500"> user alreday exist </p>
        ) : (
          ""
        )}
        <div>
          <button
            className="bg-blue-500 rounded-md p-1 pl-2 pr-2 font-bold hover:bg-blue-400"
            type="submit"
          >
            Register
          </button>
        </div>
        <div>
          <p className="text-sm">if already have an accout </p>
          <Link to="/" className="text-blue-700 text-sm hover:text-blue-900">
            got to login
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Register;

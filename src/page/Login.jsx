import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const handleInupt = (e) => {
    const { name, value } = e.target;
    const copyInput = { ...input };
    copyInput[name] = value;
    setInput(copyInput);
    // setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log(input);
    try {
      setLoading(true);
      const res = await fetch("https://agent-server-395n.onrender.com/api/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify(input),
      });

      if (res.ok) {
        navigate("/home");
      }
      if (!res.ok) {
        navigate("/");
        setError(true);
      }
      const result = await res.json();
      console.log(result);
      localStorage.setItem("token", result.accessToken);
      localStorage.setItem("agentname", result.user.username);
      localStorage.setItem("phone", result.user.phone);
      localStorage.setItem("email", result.user.email);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setError(true);
    }
  };
  return (
    <div className="flex justify-center rounded-lg ">
      <form
        onSubmit={handleLogin}
        className="border m-10 p-10  w-80 rounded-lg bg-slate-400"
      >
        <h1 className="text-2xl font-bold">Agent Login </h1>
        <hr className=" mb-5" />

        <div>
          <label className="font-bold" htmlFor="email">
            Email :
          </label>
          <input
            className="m-2 rounded-md p-1"
            onChange={handleInupt}
            type="email"
            id="email"
            name="email"
            value={input.email}
          />
        </div>

        <div>
          <label className="font-bold " htmlFor="password">
            Password :
          </label>
          <input
            className="m-2 rounded-md p-1"
            onChange={handleInupt}
            type="password"
            id="password"
            name="password"
            autoComplete="true"
            value={input.password}
          />
        </div>
        {error && <p1 className="text-red-500">wrong email and password</p1>}
        <div>
          <button
            className="bg-blue-500 rounded-md p-1 pl-2 pr-2 font-bold hover:bg-blue-400 cursor-pointer"
            type="submit"
          >
            Login
          </button>
        </div>
        <div>
          <p className="text-sm">if don't have an accout </p>
          <Link
            to="/register"
            className="text-blue-700 text-sm hover:text-blue-900"
          >
            got to Register
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;

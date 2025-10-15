"use client";

import { useContext, useEffect, useState } from "react";
import Login from "../Components/Auth/Login";
import EmployeeDashboard from "../Components/Dashboard/EmployeeDashboard";
import AdminDashboard from "../Components/Dashboard/AdminDashboard";
import { AuthContext } from "../context/AuthProvider";

export default function Page() {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [userData, setUserData] = useContext(AuthContext);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoggedInUserData(userData.data);
    }
  }, []);

  const handleLogin = (email, password) => {
    if (email === "admin@me.com" && password === "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (userData) {
      const employee = userData.find(
        (e) => e.email === email && e.password === password
      );
      if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee })
        );
      } else {
        alert("Invalid Credentials");
      }
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-white overflow-hidden">
      {/* 🎨 Background layers */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      <div className="absolute left-0 right-0 top-[-10%] h-[1000px] w-[1000px] mx-auto rounded-full bg-[radial-gradient(circle_400px_at_50%_300px,#fbfbfb36,#000)] blur-2xl opacity-70" />

      {/* Main Content */}
      <div className=" relative z-10 flex flex-col md:flex-row items-center justify-center min-h-screen px-4 md:px-16 lg:px-32 space-y-8 md:space-y-0 md:space-x-8">
        {!user && (
          <div className="w-full max-w-md">
            <Login handleLogin={handleLogin} />
          </div>
        )}

        {user === "admin" && (
          <div className="w-full max-w-7xl">
            <AdminDashboard changeUser={setUser} />
          </div>
        )}

        {user === "employee" && (
          <div className="w-full max-w-4xl">
            <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
          </div>
        )}
      </div>
    </div>
  );
}

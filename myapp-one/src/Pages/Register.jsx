import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Field_image from "../assets/Field_image.jpg";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("farmer");
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", password: "", confirmPassword: "",
    address: "", company: "", area: "", crop: "", size: "", certificate: null
  });
  const [certName, setCertName] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
    if (files) setCertName(files[0].name);
  };

  const validateForm = () => {
    for (let key in form) {
      if ((key !== "company" && key !== "size" && key !== "crop") && !form[key]) {
        alert(`${key.replace(/([A-Z])/g, " $1")} is required`);
        return false;
      }
    }
    if (!/^\d{10}$/.test(form.phone)) { alert("Phone must be 10 digits"); return false; }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) { alert("Enter a valid email"); return false; }
    if (form.password !== form.confirmPassword) { alert("Passwords do not match"); return false; }
    if (role === "farmer" && (isNaN(form.size) || Number(form.size) <= 0)) { alert("Land size must be positive"); return false; }
    if (!form.certificate) { alert(role === "farmer" ? "Upload Crop Certificate" : "Upload Business License"); return false; }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      // Create FormData
      const formData = new FormData();
      formData.append("fullName", form.fullName);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("password", form.password);
      formData.append("address", form.address);
      formData.append("role", role);
      formData.append("area", form.area);
      formData.append("crop", form.crop);
      formData.append("size", form.size);
      formData.append("company", form.company);
      formData.append("certificate", form.certificate);

      const res = await axios.post("http://localhost:5000/api/users/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Registered successfully:", res.data);

      // Store locally & navigate
      localStorage.setItem("username", form.fullName);
      localStorage.setItem("justLoggedIn", "true");
      navigate("/success");
    } catch (err) {
      console.error("Registration error:", err.response?.data || err.message);
      alert(err.response?.data?.error || "Registration failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
         style={{ background: `url(${Field_image}) center/cover no-repeat` }}>
      <form onSubmit={handleSubmit} className="bg-white/80 w-full max-w-md p-6 rounded-xl shadow-lg backdrop-blur-sm space-y-3">
        <h2 className="text-2xl font-bold text-center text-green-700">Register</h2>

        {/* Role Switch */}
        <div className="flex border rounded overflow-hidden">
          {["farmer", "contractor"].map(r => (
            <button key={r} type="button" onClick={() => setRole(r)}
              className={`flex-1 py-2 font-semibold ${role === r ? "bg-green-600 text-white" : "bg-gray-100"}`}>
              {r[0].toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        {/* Common Inputs */}
        {["fullName", "email", "phone", "password", "confirmPassword", "address"].map(f => (
          <input key={f} name={f} value={form[f]} onChange={handleChange}
            type={f.includes("password") ? "password" : f === "email" ? "email" : f === "phone" ? "tel" : "text"}
            placeholder={f.replace(/([A-Z])/g, " $1")}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-green-400" required />
        ))}

        {/* Role-specific */}
        {role === "farmer" ? (
          <>
            <input name="area" placeholder="Farm Location" value={form.area} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input name="crop" placeholder="Crop Type" value={form.crop} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input name="size" placeholder="Land Size (acres)" value={form.size} onChange={handleChange} className="w-full p-2 border rounded" required />
          </>
        ) : (
          <>
            <input name="company" placeholder="Company / Business Name" value={form.company} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input name="area" placeholder="Service Area" value={form.area} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input name="crop" placeholder="Equipment / Services" value={form.crop} onChange={handleChange} className="w-full p-2 border rounded" required />
          </>
        )}

        {/* Upload */}
        <div className="border rounded p-3 text-sm bg-gray-50">
          <label className="block font-medium mb-2">
            {role === "farmer" ? "Upload Crop Certificate" : "Upload Business License"}
          </label>
          <label htmlFor="certificate"
            className="cursor-pointer px-4 py-2 bg-green-600 text-white rounded inline-block hover:bg-green-700">
            {certName ? "Change File" : "Choose File"}
          </label>
          <input id="certificate" type="file" name="certificate"
            accept=".pdf,.jpg,.jpeg,.png" onChange={handleChange} className="hidden" />
          {certName && <p className="text-xs mt-1 text-gray-600 truncate">{certName}</p>}
        </div>

        <label className="flex items-center text-sm">
          <input type="checkbox" required className="mr-2" /> I agree to the Terms & Conditions
        </label>

        <button type="submit"
          className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Register as {role}
        </button>
      </form>
    </div>
  );
};

export default Register;

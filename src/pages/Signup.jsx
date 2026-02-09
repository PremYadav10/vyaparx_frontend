import { useState } from "react";
import api from "../services/api";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    shop_name: "",
    gst_number: "",
    username: "",
    password: "",
    mobile: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", form);
      alert("Signup successful");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow w-full max-w-md"
      >
        <h2 className="text-xl font-bold mb-4">Create Account</h2>

        <Input label="Shop Name" name="shop_name" onChange={handleChange} />
        <Input label="GST Number" name="gst_number" onChange={handleChange} />
        <Input label="Username" name="username" onChange={handleChange} />
        <Input label="Password" type="password" name="password" onChange={handleChange} />
        <Input label="Mobile" name="mobile" onChange={handleChange} />

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Signup
        </button>
      </form>
    </div>
  );
};

export default Signup;

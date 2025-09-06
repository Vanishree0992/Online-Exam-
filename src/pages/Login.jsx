import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import useForm from "../hooks/useForm";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const { values, handleChange } = useForm({ username: "", role: "student" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.username) {
      alert("Please enter username");
      return;
    }
    login(values.username, values.role);
    navigate("/exam");
  };

  return (
    <div className="container">
      <h2>Online Exam Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={values.username}
          onChange={handleChange}
        />
        <select name="role" value={values.role} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
        <button type="submit" className="primary">Login</button>
      </form>
    </div>
  );
};

export default Login;

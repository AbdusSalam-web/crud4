import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const [userData, setUserData] = useState({
    name: "",
    password: "",
    age: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/user", userData);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <section>
        <form action="" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">User Name:</label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="User Name"
              value={userData.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="password">User Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Your passwrod here"
              value={userData.password}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="age">User Age:</label>
            <input
              type="number"
              name="age"
              min={18}
              max={75}
              id="age"
              placeholder="Your age"
              value={userData.age}
              onChange={handleChange}
            />
          </div>
          <button type="submit">Add user</button>
        </form>
      </section>
    </>
  );
};

export default Add;

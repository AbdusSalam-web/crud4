import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Update = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editData, setEditData] = useState({
    name: "",
    password: "",
    age: "",
  });
  useEffect(() => {
    const fetchUser = async () => {
      const response = await axios.get("http://localhost:5000/user");
      const user = response.data.find((u) => u.id === id);
      setEditData(user);
    };
    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/user/${id}`, editData);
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
              value={editData.name}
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
              value={editData.password}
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
              value={editData.age}
              onChange={handleChange}
            />
          </div>
          <button type="submit">Update user</button>
        </form>
      </section>
    </>
  );
};

export default Update;

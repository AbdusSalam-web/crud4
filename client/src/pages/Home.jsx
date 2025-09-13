import { useEffect, useState } from "react";
import axiox from "axios";
import { Link } from "react-router-dom";
const Home = () => {
  const [data, setData] = useState([]);
  const getBackendData = async () => {
    try {
      const response = await axiox.get("http://localhost:5000/user");
      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getBackendData();
  }, []);

    
    
    
    
  return (
    <>
      <section>
        {data.map((item) => {
          return (
            <div key={item.id}>
              <p> {item.name} </p>
              <p> {item.password} </p>
              <p> {item.age} </p>
              <div>
                <button>
                  <Link to={`update/${item.id}`}>Update</Link>
                </button>
                <button>Delete</button>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
};

export default Home;

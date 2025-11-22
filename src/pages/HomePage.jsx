import axios from "axios";
import { useEffect, useState } from "react";
const HomePage = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("https://dummyjson.com/recipes")
      .then((res) => setData(res.data.recipes))
      .catch((err) => console.log(err, "Xatolik"));
  }, []);
  return (
    <div className=" p-4">
      <main className="h-[650px] grid grid-cols-5 gap-5">
        {data.map((product) => {
          return (
           
              <div key={product.id} className="flex flex-col gap-2  p-2 bg-gray-300 rounded-xl">
                <img className="w-full rounded-xl" src={product.image} alt="" />
                <h2>{product.name}</h2>
              </div>
          );
        })}
      </main>
    </div>
  );
};

export default HomePage;

import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import ProductCard from "../components/ProductCard";

export default function Menu() {
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    let url = "/foods";
    if (category !== "all") url += `?category=${category}`;
    axiosClient.get(url).then((res) => setFoods(res.data));
  }, [category]);

  return (
    <div className="container mt-4">
      <h2>Thực đơn</h2>
      <div className="btn-group mb-4">
        <button onClick={() => setCategory("all")}>Tất cả</button>
        <button onClick={() => setCategory("main")}>Món chính</button>
        <button onClick={() => setCategory("drink")}>Đồ uống</button>
        <button onClick={() => setCategory("dessert")}>Tráng miệng</button>
      </div>
      <div className="row">
        {foods.map((item) => (
          <div className="col-md-3 mb-3" key={item.id}>
            <ProductCard food={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { Link } from "react-router-dom";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axiosClient.get("/orders").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Lịch sử đơn hàng</h2>
      {orders.map((order) => (
        <div key={order.id} className="mb-3 border p-3">
          <p>Mã đơn: {order.id}</p>
          <p>Tổng tiền: {order.total} đ</p>
          <Link to={`/orders/${order.id}`}>Xem chi tiết</Link>
        </div>
      ))}
    </div>
  );
}

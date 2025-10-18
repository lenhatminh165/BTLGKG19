import axiosClient from "../api/axiosClient";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const handleCheckout = async () => {
    await axiosClient.post("/orders", { items: cart });
    localStorage.removeItem("cart");
    alert("Đặt hàng thành công!");
    navigate("/orders");
  };

  return (
    <div className="container mt-4">
      <h2>Thanh toán</h2>
      <p>Kiểm tra lại đơn hàng của bạn trước khi thanh toán.</p>
      <button onClick={handleCheckout}>Xác nhận thanh toán</button>
    </div>
  );
}

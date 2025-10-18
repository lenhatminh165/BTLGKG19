import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Support() {
  const [message, setMessage] = useState("");

  const sendSupport = async () => {
    await axiosClient.post("/support", { message });
    alert("Gửi yêu cầu thành công!");
    setMessage("");
  };

  return (
    <div className="container mt-4">
      <h2>Hỗ trợ khách hàng</h2>
      <textarea
        className="form-control mb-3"
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Nhập nội dung yêu cầu hỗ trợ..."
      ></textarea>
      <button onClick={sendSupport}>Gửi</button>
    </div>
  );
}

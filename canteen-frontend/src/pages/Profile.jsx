import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Profile() {
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    axiosClient.get("/user").then((res) => setUser(res.data));
  }, []);

  const handleSave = async () => {
    await axiosClient.put("/user", user);
    alert("Cập nhật thành công!");
  };

  return (
    <div className="container mt-4">
      <h2>Thông tin cá nhân</h2>
      <input
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
        className="form-control mb-3"
        placeholder="Họ tên"
      />
      <input value={user.email} className="form-control mb-3" readOnly />
      <button onClick={handleSave}>Lưu thay đổi</button>
    </div>
  );
}

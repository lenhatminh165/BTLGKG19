// src/admin/FoodList.jsx
import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { Button, Table, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

const STORAGE_BASE = "http://127.0.0.1:8000/storage"; // đổi khi deploy

export default function FoodList() {
  const [foods, setFoods] = useState([]);
  const [q, setQ] = useState(""); // tìm kiếm đơn giản theo tên
  const [category, setCategory] = useState("all");

  const fetchFoods = async () => {
    // nếu backend đã hỗ trợ filter, có thể truyền query vào
    // ví dụ: /foods?search=${q}&category=${category}
    const res = await axiosClient.get("/foods");
    setFoods(res.data || []);
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa món này?")) return;
    await axiosClient.delete(`/foods/${id}`);
    setFoods((prev) => prev.filter((f) => f.id !== id));
  };

  // lọc tạm trên client (nếu backend chưa hỗ trợ)
  const filtered = foods.filter((f) => {
    const matchName = f.name?.toLowerCase().includes(q.toLowerCase());
    const matchCat = category === "all" ? true : f.category === category;
    return matchName && matchCat;
  });

  return (
    <div className="container mt-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <h3 className="m-0">🍱 Danh sách món ăn</h3>
        <div className="d-flex gap-2">
          <Form.Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ minWidth: 160 }}
          >
            <option value="all">Tất cả loại</option>
            <option value="main">Món chính</option>
            <option value="drink">Đồ uống</option>
            <option value="dessert">Tráng miệng</option>
          </Form.Select>
          <Form.Control
            placeholder="Tìm theo tên món…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ minWidth: 220 }}
          />
          <Link to="/admin/foods/add">
            <Button variant="success">+ Thêm món</Button>
          </Link>
        </div>
      </div>

      <Table striped bordered hover responsive>
        <thead className="align-middle">
          <tr>
            <th style={{ width: 70 }}>ID</th>
            <th style={{ width: 120 }}>Ảnh</th>
            <th>Tên món</th>
            <th style={{ width: 140 }}>Giá (₫)</th>
            <th style={{ width: 130 }}>Loại</th>
            <th style={{ width: 190 }}>Thao tác</th>
          </tr>
        </thead>
        <tbody className="align-middle">
          {filtered.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center text-muted">
                Chưa có món phù hợp.
              </td>
            </tr>
          )}

          {filtered.map((food) => {
            const imgUrl = food.image
              ? `${STORAGE_BASE}/${food.image}`
              : "/no-image.png"; // đặt file vào public/no-image.png (frontend)

            return (
              <tr key={food.id}>
                <td>{food.id}</td>
                <td>
                  {/* Ảnh với fallback nếu link hỏng */}
                  <img
                    src={imgUrl}
                    alt={food.name}
                    width="100"
                    height="70"
                    style={{ objectFit: "cover", borderRadius: 8 }}
                    onError={(e) => {
                      e.currentTarget.src = "/no-image.png";
                    }}
                  />
                </td>
                <td>
                  <div className="fw-semibold">{food.name}</div>
                  {food.description && (
                    <small
                      className="text-muted d-block"
                      style={{ maxWidth: 420 }}
                    >
                      {food.description}
                    </small>
                  )}
                </td>
                <td className="fw-bold text-danger">
                  {Number(food.price).toLocaleString("vi-VN")}
                </td>
                <td>
                  {food.category === "main" && "Món chính"}
                  {food.category === "drink" && "Đồ uống"}
                  {food.category === "dessert" && "Tráng miệng"}
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Link to={`/admin/foods/edit/${food.id}`}>
                      <Button variant="warning" size="sm">
                        Sửa
                      </Button>
                    </Link>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(food.id)}
                    >
                      Xóa
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}

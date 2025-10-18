import React, { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Form, Image } from "react-bootstrap";

export default function FoodForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [food, setFood] = useState({
    name: "",
    description: "",
    price: "",
    category: "main",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (id) {
      axiosClient.get(`/foods/${id}`).then((res) => {
        setFood({
          name: res.name,
          description: res.description || "",
          price: res.price,
          category: res.category,
        });
        if (res.image) {
          setPreview(`http://127.0.0.1:8000/storage/${res.image}`);
        }
      });
    }
  }, [id]);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    if (f) setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append("name", food.name);
    form.append("description", food.description);
    form.append("price", food.price);
    form.append("category", food.category);
    if (file) form.append("image", file);

    if (id) {
      await axiosClient.post(`/foods/${id}?_method=PUT`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } else {
      await axiosClient.post("/foods", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }

    navigate("/admin/foods");
  };

  return (
    <div className="container mt-4">
      <h3>{id ? "✏️ Sửa món ăn" : "➕ Thêm món mới"}</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Tên món</Form.Label>
          <Form.Control
            value={food.name}
            onChange={(e) => setFood({ ...food, name: e.target.value })}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Mô tả</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={food.description}
            onChange={(e) => setFood({ ...food, description: e.target.value })}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Giá (VNĐ)</Form.Label>
          <Form.Control
            type="number"
            min="0"
            value={food.price}
            onChange={(e) => setFood({ ...food, price: e.target.value })}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Loại</Form.Label>
          <Form.Select
            value={food.category}
            onChange={(e) => setFood({ ...food, category: e.target.value })}
          >
            <option value="main">Món chính</option>
            <option value="drink">Đồ uống</option>
            <option value="dessert">Tráng miệng</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Ảnh món ăn</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
          {preview && (
            <div className="mt-3">
              <Image
                src={preview}
                alt="preview"
                thumbnail
                style={{ maxWidth: 220 }}
              />
            </div>
          )}
        </Form.Group>

        <Button variant="primary" type="submit">
          {id ? "Cập nhật" : "Thêm mới"}
        </Button>
      </Form>
    </div>
  );
}

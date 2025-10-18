import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import { Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [notice, setNotice] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setNotice("");
    await axiosClient.post("/auth/register", form);
    setNotice("Đăng ký thành công. Kiểm tra email để nhập OTP.");
    setTimeout(
      () => nav(`/verify-otp?email=${encodeURIComponent(form.email)}`),
      600
    );
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 480 }}>
      <h3>Đăng ký</h3>
      {notice && <Alert variant="success">{notice}</Alert>}
      <Form onSubmit={submit}>
        <Form.Group className="mb-3">
          <Form.Label>Họ tên</Form.Label>
          <Form.Control
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Mật khẩu</Form.Label>
          <Form.Control
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </Form.Group>
        <Button type="submit">Đăng ký & Nhận OTP</Button>
      </Form>
    </div>
  );
}

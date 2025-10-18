import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import { Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await axiosClient.get("/sanctum/csrf-cookie", { withCredentials: true });
      await axiosClient.post("/auth/login", form, { withCredentials: true });
      nav("/");
    } catch (e) {
      setErr(e?.response?.data?.message || "Đăng nhập thất bại.");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 420 }}>
      <h3>Đăng nhập</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      <Form onSubmit={submit}>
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
        <Button type="submit">Đăng nhập</Button>
      </Form>
    </div>
  );
}

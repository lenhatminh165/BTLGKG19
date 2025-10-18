import React, { useState, useMemo } from "react";
import axiosClient from "../api/axiosClient";
import { Form, Button, Alert } from "react-bootstrap";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const [params] = useSearchParams();
  const email = useMemo(() => params.get("email") || "", [params]);
  const nav = useNavigate();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const verify = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    await axiosClient.post("/auth/verify-otp", { email, code });
    setMsg("Xác thực thành công. Bạn có thể đăng nhập.");
    setTimeout(() => nav("/login"), 800);
  };

  const resend = async () => {
    setErr("");
    setMsg("");
    await axiosClient.post("/auth/resend-otp", { email });
    setMsg("Đã gửi lại OTP. Vui lòng kiểm tra email.");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 420 }}>
      <h3>Xác thực email</h3>
      <p>
        Email: <strong>{email}</strong>
      </p>
      {msg && <Alert variant="success">{msg}</Alert>}
      {err && <Alert variant="danger">{err}</Alert>}

      <Form onSubmit={verify}>
        <Form.Group className="mb-3">
          <Form.Label>Mã OTP (6 số)</Form.Label>
          <Form.Control
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        </Form.Group>
        <div className="d-flex gap-2">
          <Button type="submit">Xác thực</Button>
          <Button variant="secondary" type="button" onClick={resend}>
            Gửi lại OTP
          </Button>
        </div>
      </Form>
    </div>
  );
}

import React from "react";
import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container className="mt-4">
      {/* Banner chính */}
      <div
        className="p-5 mb-5 rounded text-center text-light"
        style={{
          background: "linear-gradient(90deg, #ff8a00, #e52e71)",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h1 className="fw-bold">🍽️ Canteen Online</h1>
        <p className="fs-5">
          Đặt món ăn ngon mỗi ngày – tiện lợi, nhanh chóng, an toàn!
        </p>
        <Button
          as={Link}
          to="/menu"
          variant="light"
          size="lg"
          className="fw-bold"
        >
          Xem thực đơn hôm nay
        </Button>
      </div>

      {/* Danh mục nổi bật */}
      <h3 className="mb-4">✨ Món nổi bật</h3>

      <div className="d-flex justify-content-center gap-3 mb-4">
        <Button as={Link} to="/cart" variant="primary">
          🛒 Xem giỏ hàng
        </Button>
        <Button as={Link} to="/orders" variant="outline-secondary">
          🕓 Lịch sử đơn hàng
        </Button>
      </div>

      <div className="text-center text-muted">
        <p>
          Khám phá hàng trăm món ăn ngon, nước uống mát lạnh, tráng miệng hấp
          dẫn mỗi ngày.
        </p>
        <p>💚 Canteen Online – Đặt món dễ dàng, nhận ngay trong vài phút!</p>
      </div>
    </Container>
  );
}

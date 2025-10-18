import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <Container>
        <Row>
          <Col md={4}>
            <h5>Canteen Online</h5>
            <p>
              Đặt món nhanh – an toàn – tiện lợi cho mỗi ngày đi học và đi làm.
            </p>
          </Col>
          <Col md={4}>
            <h5>Liên hệ</h5>
            <p>Email: support@canteen.vn</p>
            <p>Hotline: 0123 456 789</p>
          </Col>
          <Col md={4}>
            <h5>Kết nối</h5>
            <p>🌐 Facebook | Instagram | TikTok</p>
          </Col>
        </Row>
        <hr />
        <p className="text-center m-0">
          © {new Date().getFullYear()} Canteen Online. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import {
  Navbar,
  Nav,
  Container,
  Form,
  FormControl,
  Button,
} from "react-bootstrap";

export default function Header() {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm py-3">
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary">
          🍽️ Canteen Online
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          {/* Menu */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Trang chủ
            </Nav.Link>
            <Nav.Link as={Link} to="/menu">
              Thực đơn
            </Nav.Link>
            <Nav.Link as={Link} to="/orders">
              Đơn hàng
            </Nav.Link>
            <Nav.Link as={Link} to="/support">
              Hỗ trợ
            </Nav.Link>
          </Nav>

          {/* Search */}
          <Form className="d-flex me-3">
            <FormControl
              type="search"
              placeholder="Tìm món ăn..."
              className="me-2"
            />
            <Button variant="outline-primary">Tìm</Button>
          </Form>

          {/* Actions */}
          <Nav>
            <Nav.Link as={Link} to="/cart">
              🛒 Giỏ hàng
            </Nav.Link>
            <Nav.Link as={Link} to="/login">
              Đăng nhập
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

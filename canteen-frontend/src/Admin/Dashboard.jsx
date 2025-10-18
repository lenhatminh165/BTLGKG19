import React from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

export default function Dashboard() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">📊 Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-3 mb-4">
          <Card>
            <Card.Body>
              <Card.Title>Quản lý món ăn</Card.Title>
              <Card.Text>Xem, thêm, sửa, xóa món ăn.</Card.Text>
              <Link to="/admin/foods">
                <Button variant="primary">Truy cập</Button>
              </Link>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-3 mb-4">
          <Card>
            <Card.Body>
              <Card.Title>Đơn hàng</Card.Title>
              <Card.Text>Theo dõi trạng thái và lịch sử đơn hàng.</Card.Text>
              <Link to="/admin/orders">
                <Button variant="success">Xem đơn</Button>
              </Link>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-3 mb-4">
          <Card>
            <Card.Body>
              <Card.Title>Người dùng</Card.Title>
              <Card.Text>Quản lý tài khoản người dùng hệ thống.</Card.Text>
              <Link to="/admin/users">
                <Button variant="warning">Quản lý</Button>
              </Link>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-3 mb-4">
          <Card>
            <Card.Body>
              <Card.Title>Hỗ trợ khách hàng</Card.Title>
              <Card.Text>Xem yêu cầu hỗ trợ từ người dùng.</Card.Text>
              <Link to="/admin/supports">
                <Button variant="info">Xem hỗ trợ</Button>
              </Link>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
}

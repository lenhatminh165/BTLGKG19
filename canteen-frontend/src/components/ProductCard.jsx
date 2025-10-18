// src/components/ProductCard.jsx
import React from "react";
import { Button } from "react-bootstrap";

export default function ProductCard({ food }) {
  return (
    <div className="card shadow-sm border-0">
      <img
        src={`http://localhost:8000/storage/${food.image}`}
        className="card-img-top"
        alt={food.name}
      />
      <div className="card-body">
        <h5 className="card-title">{food.name}</h5>
        <p className="card-text text-muted">{food.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold text-danger">{food.price}₫</span>
          <Button variant="success" size="sm">
            + Thêm
          </Button>
        </div>
      </div>
    </div>
  );
}

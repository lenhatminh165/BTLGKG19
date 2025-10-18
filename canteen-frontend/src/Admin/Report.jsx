import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { Card } from "react-bootstrap";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function Report() {
  const [revenue, setRevenue] = useState([]);
  const [topFoods, setTopFoods] = useState([]);
  const [summary, setSummary] = useState({ totalRevenue: 0, totalOrders: 0 });

  useEffect(() => {
    // API mẫu – bạn có thể thay bằng API backend của bạn
    axiosClient.get("/reports/revenue").then((res) => setRevenue(res.data));
    axiosClient.get("/reports/top-foods").then((res) => setTopFoods(res.data));
    axiosClient.get("/reports/summary").then((res) => setSummary(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📈 Báo cáo & Thống kê</h2>

      {/* Thống kê tổng */}
      <div className="row mb-4">
        <div className="col-md-6">
          <Card className="p-3 shadow-sm">
            <h5>Tổng doanh thu tháng</h5>
            <h3 className="text-success fw-bold">
              {summary.totalRevenue.toLocaleString()}₫
            </h3>
          </Card>
        </div>
        <div className="col-md-6">
          <Card className="p-3 shadow-sm">
            <h5>Tổng đơn hàng tháng</h5>
            <h3 className="text-primary fw-bold">{summary.totalOrders}</h3>
          </Card>
        </div>
      </div>

      {/* Biểu đồ doanh thu */}
      <h4 className="mb-3">💰 Doanh thu theo ngày</h4>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenue}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>

      {/* Biểu đồ món bán chạy */}
      <h4 className="mt-5 mb-3">🍽️ Món bán chạy</h4>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={topFoods}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {topFoods.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

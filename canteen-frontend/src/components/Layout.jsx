import React from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="container mt-4 mb-5">{children}</main>
      <Footer />
    </>
  );
}

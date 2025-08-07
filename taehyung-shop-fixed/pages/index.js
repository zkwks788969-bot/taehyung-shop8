import React from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import "../styles.css";

const products = [
  {
    id: 1,
    name: "AI 스마트 노트",
    price: 12000,
    image: "https://via.placeholder.com/300x200?text=AI+%EB%85%B8%ED%8A%B8",
  },
  {
    id: 2,
    name: "감성 스티커팩",
    price: 5000,
    image: "https://via.placeholder.com/300x200?text=%EC%8A%A4%ED%8B%B0%EC%BB%A4",
  },
  {
    id: 3,
    name: "디지털 플래너",
    price: 8000,
    image: "https://via.placeholder.com/300x200?text=%ED%94%8C%EB%9E%98%EB%84%88",
  },
];

export default function Home() {
  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">태형 스토어 🛒</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <Card key={product.id} className="hover:shadow-xl transition">
            <img src={product.image} alt={product.name} className="rounded-t-xl" />
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-lg mb-4">{product.price.toLocaleString()}원</p>
              <Button className="w-full">장바구니 담기</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

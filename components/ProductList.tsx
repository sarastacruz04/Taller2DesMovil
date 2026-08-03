// Lista donde se ve cada elemento
import React, { useState } from "react";
import {FlatList, View, StyleSheet,} from "react-native";

import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  likes: number;
}

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Laptop Gamer",
    price: "$4.500.000",
    image: "https://picsum.photos/id/1/300/200",
    likes: 0,
  },
  {
    id: "2",
    name: "Mouse Logitech",
    price: "$120.000",
    image: "https://picsum.photos/id/20/300/200",
    likes: 0,
  },
  {
    id: "3",
    name: "Teclado Mecánico",
    price: "$250.000",
    image: "https://picsum.photos/id/30/300/200",
    likes: 0,
  },
  {
    id: "4",
    name: "Monitor 27 pulgadas",
    price: "$900.000",
    image: "https://picsum.photos/id/40/300/200",
    likes: 0,
  },
  {
    id: "5",
    name: "Audífonos Gamer",
    price: "$300.000",
    image: "https://picsum.photos/id/50/300/200",
    likes: 0,
  },
  {
    id: "6",
    name: "Webcam HD",
    price: "$180.000",
    image: "https://picsum.photos/id/60/300/200",
    likes: 0,
  },
  {
    id: "7",
    name: "Silla Gamer",
    price: "$800.000",
    image: "https://picsum.photos/id/70/300/200",
    likes: 0,
  },
  {
    id: "8",
    name: "SSD 1TB",
    price: "$350.000",
    image: "https://picsum.photos/id/80/300/200",
    likes: 0,
  },
];

export default function ProductList() {
  const [products, setProducts] =
    useState<Product[]>(initialProducts);

  const handleLike = (id: string) => {
    setProducts((previousProducts) =>
      previousProducts.map((product) =>
        product.id === id
          ? {
              ...product,
              likes: product.likes + 1,
            }
          : product
      )
    );
  };

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onLike={() => handleLike(item.id)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 12,
  },
});
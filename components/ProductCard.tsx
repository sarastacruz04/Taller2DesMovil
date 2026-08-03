// Presentacion de cada producto, es un componente reutilizable porque no tiene logica de negocio, solo muestra la informacion que le llega por props
import React from "react";
import {View, Text, Image, Pressable, StyleSheet,} from "react-native";

interface Product {
  id: string;
  name: string;
  price: string;
  image: any;
  likes: number;
}

interface ProductCardProps {
  product: Product;
  onLike: () => void;
}

export default function ProductCard({
  product,
  onLike,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {product.name}
      </Text>

      <Text style={styles.price}>
        {product.price}
      </Text>

      <Pressable
        style={styles.button}
        onPress={onLike}
      >
        <Text style={styles.buttonText}>
          ❤️ Me gusta
        </Text>
      </Pressable>

      <Text style={styles.likes}>
        Likes: {product.likes}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 16,
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
  },

  name: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },

  price: {
    color: "#2dd4bf",
    fontSize: 16,
    marginTop: 4,
  },

  button: {
    marginTop: 12,
    backgroundColor: "#0d9488",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  likes: {
    color: "#cbd5e1",
    marginTop: 10,
    textAlign: "center",
  },
});
import type { Product } from "./CartContext"

// TODO: Replace with API call
export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Leche Fresca",
    price: 2500,
    image: "https://i.pinimg.com/736x/73/f4/2e/73f42ec91029ae81cbc4590a1133def2.jpg",
    category: "Lácteos",
    stock: 50,
    description: "Leche entera fresca, 1 litro",
  },
  {
    id: "2",
    name: "Pan baguette",
    price: 2000,
    image: "https://i.pinimg.com/1200x/57/78/26/57782649a68a63afd5a8bc0c641d9fa7.jpg",
    category: "Panadería",
    stock: 30,
    description: "Pan blanco recién horneado",
  },
  {
    id: "3",
    name: "Huevos (12 unidades)",
    price: 3000,
    image: "https://i.pinimg.com/736x/87/c3/96/87c396051341d8efc0c0511f292cf81f.jpg",
    category: "Lácteos",
    stock: 35,
    description: "Huevos frescos de granja, docena",
  },
  {
    id: "4",
    name: "Jugo de Frutas",
    price: 1500,
    image: "https://i.pinimg.com/736x/ef/38/0d/ef380d0751de611987577afd6fe8871b.jpg",
    category: "Bebidas",
    stock: 25,
    description: "Jugo 100% puro de frutas, 1L",
  },
  {
    id: "5",
    name: "Café",
    price: 17000,
    image: "https://i.pinimg.com/1200x/5c/d6/c1/5cd6c1b9fe66caed2f533cc00e728ff9.jpg",
    category: "Bebidas",
    stock: 20,
    description: "Café molido premium, 250g",
  },
  {
    id: "6",
    name: "Fideos",
    price: 2500,
    image: "http://i.pinimg.com/736x/cc/62/09/cc6209341376560cb28b76876dfde759.jpg",
    category: "Almacén",
    stock: 60,
    description: "Spaghetti italiano, 500g",
  },
  {
    id: "7",
    name: "Salsa de Tomate",
    price: 800,
    image: "https://i.pinimg.com/736x/89/59/e8/8959e8f6f789d36ed5ea0f981b25a1d7.jpg",
    category: "Almacén",
    stock: 45,
    description: "Salsa de tomate clásica para pastas",
  },
  {
    id: "8",
    name: "Chocolate",
    price: 1500,
    image: "https://i.pinimg.com/736x/7d/87/e1/7d87e1ec9382ee6b1c7c1945643050ac.jpg",
    category: "Snacks",
    stock: 100,
    description: "Barra de chocolate con leche, 100g",
  },
  {
    id: "9",
    name: "Papas Fritas",
    price: 2700,
    image: "https://i.pinimg.com/1200x/eb/58/04/eb5804becff9da49099ef38799f8455e.jpg",
    category: "Snacks",
    stock: 80,
    description: "Papas fritas clásicas saladas",
  },
  {
    id: "10",
    name: "Agua Mineral",
    price: 1200,
    image: "https://i.pinimg.com/1200x/55/4e/ba/554eba1468feefccfcbcb61bca7dfc7e.jpg",
    category: "Bebidas",
    stock: 200,
    description: "Agua mineral natural, 1.5L",
  }
]

export const categories = [
  { 
    name: "Lácteos", 
    image: "https://i.pinimg.com/736x/ad/e7/31/ade7313f46b89e824429e3dfdcf1b323.jpg"
  },
  { 
    name: "Panadería",
    image: "https://i.pinimg.com/736x/10/5a/a2/105aa216193627fb6443d2babc457fe4.jpg"
   },
  { 
    name: "Bebidas",
    image: "https://i.pinimg.com/736x/9c/5b/f0/9c5bf046a181098dc5104168a8e471da.jpg"
   },
  { 
    name: "Almacén",
    image: "https://i.pinimg.com/1200x/ca/4d/e6/ca4de69d990e903daa7096e83f09528e.jpg"
  },
  { 
    name: "Snacks",
    image: "https://i.pinimg.com/736x/b4/41/d2/b441d24bd1f16d4efe43eac0c54421a0.jpg"
   },
  { 
    name: "Verduras",
    image: "https://i.pinimg.com/736x/83/1b/74/831b74968a3505dcba70a89560b90a6d.jpg"
   },
]


// TODO: replace real backend API call
export const hardcodedUser = {
  username: "admin",
  password: "admin123",
  name: "Administrador",
  email: "admin@minimarket24-7.com.ar",
}

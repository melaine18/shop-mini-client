export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
  categoryId?: number;
};

export const products: Product[] = [
  { id: 1, name: "Áo thun basic", price: 150000, image: "https://i.ibb.co/DPFfp9pm/vn-11134207-7r98o-lussg9i3uxwl08.png", category: "Thời trang", stock: 12, description: "Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt." },
  { id: 2, name: "Quần jean slim", price: 420000, image: "https://i.ibb.co/tP3HmzCq/00400102400-o1.png", category: "Thời trang", stock: 5, description: "Quần jean co giãn nhẹ, ống đứng ôm vừa." },
  { id: 3, name: "Tai nghe Bluetooth", price: 690000, image: "https://i.ibb.co/hFxk35xx/3ad990af171596624984a9ee462ea2d1.png", category: "Điện tử", stock: 0, description: "Tai nghe không dây, pin 20 giờ, kết nối Bluetooth 5.3." },
  { id: 4, name: "Bình giữ nhiệt 500ml", price: 185000, image: "https://i.ibb.co/bMV1pCDK/f99d9f7d-898e-4d87-9975-7b492bd61f7c.png", category: "Gia dụng", stock: 20, description: "Bình inox 2 lớp, giữ nóng 12 giờ, giữ lạnh 24 giờ." },
  { id: 5, name: "Balo laptop 15 inch", price: 550000, image: "https://i.ibb.co/ZpHVkrvr/images.png", category: "Phụ kiện", stock: 8, description: "Balo chống sốc cho laptop đến 15,6 inch, nhiều ngăn." },
  { id: 6, name: "Chuột không dây", price: 3900000, image: "https://i.ibb.co/B2GHKj5R/Razer-Viper-V3-Pro-SE.jpg", category: "Điện tử", stock: 15, description: "Chuột không dây 2.4 GHz, pin AA dùng khoảng 12 tháng." },
];


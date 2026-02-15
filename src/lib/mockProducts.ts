export interface Product {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  image: string;
  category: string;
}

export const SIGNATURE_PRODUCTS: Product[] = [
  { id: "1", name: "호텔 컬렉션 구스 다운 이불", nameEn: "Hotel Collection Goose Down Duvet", price: 890000, image: "/images/packshot-duvet.jpg", category: "Bedding" },
  { id: "2", name: "미디엄 하이 구스 다운 베개", nameEn: "Medium High Goose Down Pillow", price: 320000, image: "/images/packshot-pillow.jpg", category: "Pillows" },
  { id: "3", name: "리넨 침구 커버 세트", nameEn: "Linen Bedding Cover Set", price: 450000, image: "/images/packshot-linen-set.jpg", category: "Bedding" },
  { id: "4", name: "스칼렙 퀼트", nameEn: "Sculptural Quilt", price: 520000, image: "/images/packshot-quilt.jpg", category: "Bedding" },
  { id: "5", name: "구스 다운 베개 듀오", nameEn: "Goose Down Pillow Duo", price: 580000, image: "/images/packshot-pillow-duo.jpg", category: "Pillows" },
];

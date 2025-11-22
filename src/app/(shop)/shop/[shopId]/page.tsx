"use client";

import { use } from "react";
import { useCart } from "@/app/context/CartContext";
import { DUMMY_DATA } from "@/constants/dummy-data";

export default function ShopItemPage({
  params,
}: {
  params: Promise<{ shopId: string }>;
}) {
  const { shopId } = use(params);
  const item = DUMMY_DATA.find((i) => i.id === shopId);
  const { addToCart } = useCart();

  if (!item) return <div>상품을 찾을 수 없습니다.</div>;
  return (
    <div>
      <div className="max-w-3xl mx-auto bg-gray-200">
        <div className="px-5 py-10">
          <h1 className="text-3xl font-bold mb-5">{item.name}</h1>
          <p>Language: {item.language}</p>
          <p>Version: {item.version}</p>
          <p>Bio: {item.bio}</p>
          <button
            className="bg-blue-600 text-white py-2 px-4 cursor-pointer"
            onClick={() => item && addToCart(item)}
          >
            장바구니 추가
          </button>
        </div>
      </div>
    </div>
  );
}

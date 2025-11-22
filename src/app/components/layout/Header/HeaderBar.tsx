"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

import Link from "next/link";

export default function HeaderBar() {
  const [isBagopen, setIsBagOpen] = useState(false);
  const pathname = usePathname();
  const { cart, removeFromCart } = useCart();

  return (
    <div className="flex items-center justify-around">
      <div>
        <ul className="flex gap-5">
          <Link
            href="/"
            className={`${pathname === "/" ? "font-bold" : "font-normal"}`}
          >
            Home
          </Link>
          <Link
            href="/shop"
            className={`${
              pathname.startsWith("/shop") ? "font-bold" : "font-normal"
            }`}
          >
            Shop
          </Link>
        </ul>
      </div>
      {/* 장바구니 아이콘 */}
      <div
        className="py-10 flex cursor-pointer"
        onClick={() => setIsBagOpen(true)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-10 h-10"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
          />
        </svg>
        {/* 장바구니 아이템 수 표시 */}
        {cart.length > 0 && <span>+{cart.length}</span>}
      </div>
      {/* 장바구니 */}
      {isBagopen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100">
          <div className="bg-white p-6 rounded w-80">
            <h2 className="text-lg font-bold mb-4">장바구니</h2>
            {cart.length === 0 ? (
              <p>장바구니가 비어 있습니다.</p>
            ) : (
              <ul>
                {cart.map((item, index) => (
                  <li
                    key={`${item.id}-${index}`}
                    className="flex justify-between mb-2"
                  >
                    <span>{item.name}</span>
                    <button
                      className="bg-red-300 px-4"
                      onClick={() => removeFromCart(item.id)}
                    >
                      삭제
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              onClick={() => setIsBagOpen(false)}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

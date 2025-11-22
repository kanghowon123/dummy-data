"use client";

import Link from "next/link";

import { DUMMY_DATA } from "@/constants/dummy-data";

export default function ShopPage() {
  return (
    <div>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-[36px] font-bold text-center py-5">SHOP</h1>
        <div className="grid xl:grid-cols-4 grid-cols-2 gap-5 xl:px-0 px-5">
          {DUMMY_DATA.map((item) => (
            <div key={item.id} className="relative bg-amber-100 p-3 group ">
              {/* hover 시 전체를 살짝 어둡게 만드는 오버레이 */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 duration-300 "></div>
              <p>
                <span className="font-bold">name: </span> {item.name}
              </p>
              <div className="flex justify-between">
                <p>
                  <span className="font-bold">language: </span>
                  {item.language}
                </p>
                <p>
                  <span className="font-bold">version: </span>
                  {item.version}
                </p>
              </div>
              <p>
                <span className="font-bold">bio: </span>
                {item.bio}
              </p>
              {/* 호버시 버튼 */}
              <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-white py-2 px-4 group-hover:opacity-100 opacity-0 z-10">
                <Link href={`/shop/${item.id}`}>자세히 보기</Link>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

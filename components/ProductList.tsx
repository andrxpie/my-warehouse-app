"use client";

import { useState } from "react";

export interface Product {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
}

interface ProductListProps {
  products: Product[];
  editingId: string | null;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onUpdateQuantity: (id: string, amount: number) => void;
}

export default function ProductList({
  products,
  editingId,
  onDelete,
  onEdit,
  onUpdateQuantity,
}: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase();
    const nameMatch = product.name.toLowerCase().includes(query);
    const skuMatch = product.sku.toLowerCase().includes(query);
    return nameMatch || skuMatch;
  });

  return (
    <section>
      <h2 className="text-2xl text-gray-700 font-semibold mb-4 select-none">
        Список товарів на складі
      </h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍 Пошук за назвою або артикулом..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-2 border-2 rounded-lg border-gray-300 text-gray-700 focus:border-accent focus:outline-none transition-colors"
        />
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full table-auto">
          <thead className="border-b-2 border-accent">
            <tr>
              <th className="p-4 text-left font-semibold text-gray-700">
                Назва
              </th>
              <th className="p-4 text-left font-semibold text-gray-700">
                Артикул
              </th>
              <th className="p-4 text-left font-semibold text-gray-700">
                Ціна (грн)
              </th>
              <th className="p-4 text-left font-semibold text-gray-700">
                Кількість
              </th>
              <th className="p-4 text-left font-semibold text-gray-700">
                Дії зі складом
              </th>
              <th className="p-4 text-left font-semibold text-gray-700">
                Керування
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">
                  Товарів не знайдено
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-gray-600 font-medium">
                    {product.name}
                  </td>
                  <td className="p-4 text-gray-500 font-mono text-sm">
                    {product.sku}
                  </td>
                  <td className="p-4 text-gray-600">
                    {product.price.toFixed(2)}
                  </td>
                  <td className="p-4 text-gray-600 font-bold">
                    <span
                      className={`px-2 py-1 rounded ${
                        product.quantity === 0
                          ? "bg-red-100 text-red-700"
                          : product.quantity < 10
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {product.quantity}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2 select-none">
                      <button
                        title="Прийняти поставку (+10)"
                        onClick={() =>
                          editingId !== product.id &&
                          onUpdateQuantity(product.id, 10)
                        }
                        disabled={editingId === product.id}
                        className={`px-3 py-1 text-white rounded text-xs transition-colors ${
                          editingId === product.id
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-accent hover:bg-secondary cursor-pointer"
                        }`}
                      >
                        +10
                      </button>
                      <button
                        title="Відвантажити замовлення (-1)"
                        onClick={() =>
                          editingId !== product.id &&
                          onUpdateQuantity(product.id, -1)
                        }
                        disabled={editingId === product.id}
                        className={`px-3 py-1 text-white rounded text-xs transition-colors ${
                          editingId === product.id
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-accent hover:bg-secondary cursor-pointer"
                        }`}
                      >
                        -1
                      </button>
                    </div>
                  </td>

                  <td className="p-4 flex flex-col gap-1 select-none">
                    <button
                      onClick={() => onEdit(product.id)}
                      className="px-3 py-1 bg-accent text-white rounded-t-lg text-xs hover:bg-secondary cursor-pointer transition-all"
                    >
                      Редагувати
                    </button>
                    <button
                      onClick={() => onDelete(product.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-b-lg text-xs hover:bg-red-700 cursor-pointer transition-all"
                    >
                      Видалити
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

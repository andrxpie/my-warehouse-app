"use client";

import React, { useState } from "react";

export interface ProductData {
  name: string;
  sku: string;
  quantity: number;
  price: number;
}

interface ProductFormProps {
  onSubmit: (data: ProductData) => void;
  editingProduct: ProductData | null;
  onCancelEdit: () => void;
  onShowAlert: (message: string) => void;
}

export default function ProductForm({
  onSubmit,
  editingProduct,
  onCancelEdit,
  onShowAlert,
}: ProductFormProps) {
  // Ініціалізуємо стан відразу значеннями з editingProduct (або дефолтними)
  // Завдяки 'key' у page.tsx, цей компонент буде перестворюватися при зміні товару,
  // тому ці значення завжди будуть свіжими.
  const [name, setName] = useState(editingProduct?.name ?? "");
  const [sku, setSku] = useState(editingProduct?.sku ?? "");
  const [quantity, setQuantity] = useState(editingProduct?.quantity ?? 0);
  const [price, setPrice] = useState(editingProduct?.price ?? 0);

  const resetForm = () => {
    setName("");
    setSku("");
    setQuantity(0);
    setPrice(0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !sku) {
      onShowAlert("Будь ласка, заповніть назву та артикул.");
      return;
    }
    if (price < 0) {
      onShowAlert("Ціна не може бути від'ємною.");
      return;
    }
    if (quantity < 0) {
      onShowAlert("Кількість не може бути від'ємною.");
      return;
    }

    onSubmit({ name, sku, quantity, price });

    // Якщо ми додаємо новий товар (editingProduct === null), компонент не "перемонтується" (key залишається "new-product"),
    // тому нам потрібно очистити форму вручну.
    // Якщо ми редагуємо, батьківський компонент змінить режим, key зміниться, і форма скинеться сама.
    if (!editingProduct) {
      resetForm();
    }
  };

  return (
    <section className="p-6 mb-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl text-gray-700 font-semibold select-none mb-4">
        {editingProduct ? "Редагувати наявний товар" : "Додати новий товар"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 items-end gap-4"
      >
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-gray-700 text-sm">Назва товару</h3>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 border-2 rounded-lg border-accent text-gray-700 w-full"
            placeholder="Наприклад: Ноутбук"
          />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-gray-700 text-sm">Артикул (SKU)</h3>
          <input
            type="text"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="p-2 border-2 rounded-lg border-accent text-gray-700 w-full"
            placeholder="ABC-123"
          />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-gray-700 text-sm">Кількість</h3>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="p-2 border-2 rounded-lg border-accent text-gray-700 w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-gray-700 text-sm">Ціна (грн)</h3>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="p-2 border-2 rounded-lg border-accent text-gray-700 w-full"
          />
        </div>

        <div className="md:col-span-4 flex gap-2 mt-4">
          <button
            type="submit"
            className="flex-1 p-2 text-gray-700 border-b-4 border-accent rounded-lg font-bold hover:bg-accent hover:border-secondary hover:border-b-4 hover:text-white transition-all select-none cursor-pointer"
          >
            {editingProduct ? "Оновити товар" : "Зберегти новий товар"}
          </button>

          {editingProduct && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg font-medium hover:bg-gray-100 transition-all"
            >
              Скасувати
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

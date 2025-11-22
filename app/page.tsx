"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import ProductForm, { ProductData } from "@/components/ProductForm";
import ProductList, { Product } from "@/components/ProductList";

const initialProducts: Product[] = [
  {
    id: "1",
    name: 'Ноутбук "Pro"',
    sku: "NB-PRO-001",
    quantity: 15,
    price: 45000,
  },
  {
    id: "2",
    name: "Миша бездротова",
    sku: "MS-WL-002",
    quantity: 120,
    price: 850,
  },
  {
    id: "3",
    name: 'Монітор 27"',
    sku: "MN-27-003",
    quantity: 30,
    price: 7200
  },
];

export default function WarehousePage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [updatingProductId, setUpdatingProductId] = useState<string | null>(
    null
  );

  const [modal, setModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "alert" | "confirm";
    onConfirm?: () => void;
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "alert",
  });

  const showAlert = (message: string) => {
    setModal({
      isOpen: true,
      title: "Повідомлення",
      message,
      type: "alert",
    });
  };

  const showConfirm = (message: string, onConfirm: () => void) => {
    setModal({
      isOpen: true,
      title: "Підтвердження",
      message,
      type: "confirm",
      onConfirm,
    });
  };

  const closeModal = () => {
    setModal((prev) => ({ ...prev, isOpen: false }));
  };

  const handleFormSubmit = (data: ProductData) => {
    if (updatingProductId) {
      setProducts(
        products.map((product) =>
          product.id === updatingProductId ? { ...product, ...data } : product
        )
      );
      setUpdatingProductId(null);
      showAlert(`Товар "${data.name}" успішно оновлено!`);
    } else {
      const newProduct: Product = {
        id: crypto.randomUUID(),
        ...data,
      };
      setProducts([newProduct, ...products]);
      showAlert(`Товар "${data.name}" успішно додано!`);
    }
  };

  const handleEditClick = (id: string) => {
    setUpdatingProductId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setUpdatingProductId(null);
  };

  const handleDeleteClick = (id: string) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    showConfirm(
      `Ви впевнені, що хочете видалити товар "${product.name}"? Цю дію неможливо скасувати.`,
      () => {
        setProducts(products.filter((p) => p.id !== id));
        if (updatingProductId === id) {
          setUpdatingProductId(null);
        }
      }
    );
  };

  const handleUpdateQuantity = (id: string, amount: number) => {
    setProducts(
      products.map((product) => {
        if (product.id === id) {
          const newQuantity = Math.max(0, product.quantity + amount);
          return { ...product, quantity: newQuantity };
        }
        return product;
      })
    );
  };

  const productToEdit = updatingProductId
    ? products.find((p) => p.id === updatingProductId) || null
    : null;

  return (
    <main className="container mx-auto p-8 bg-white rounded-lg shadow-2xl min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-gray-700 select-none flex items-center gap-3">
        <span>📦</span> Warehouse App
      </h1>
      <ProductForm
        key={productToEdit ? productToEdit.id : "new-product"}
        onSubmit={handleFormSubmit}
        editingProduct={productToEdit}
        onCancelEdit={handleCancelEdit}
        onShowAlert={showAlert}
      />
      <ProductList
        products={products}
        editingId={updatingProductId}
        onDelete={handleDeleteClick}
        onEdit={handleEditClick}
        onUpdateQuantity={handleUpdateQuantity}
      />
      <Modal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={closeModal}
        onConfirm={modal.onConfirm}
      />
    </main>
  );
}

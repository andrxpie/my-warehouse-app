"use client";

import { useState } from "react";

interface Product {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
}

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
  { id: "3", name: 'Монітор 27"', sku: "MN-27-003", quantity: 30, price: 7200 },
];

export default function WarehousePage() {
  const [activeAction, setActiveAction] = useState<"add" | "edit">("add");

  const [products, setProducts] = useState<Product[]>(initialProducts);

  const [updatingProductId, setUpdatingProductId] = useState<string | null>(
    null
  );
  const [newName, setNewName] = useState("");
  const [newSku, setNewSku] = useState("");
  const [newQuantity, setNewQuantity] = useState(0);
  const [newPrice, setNewPrice] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newName || !newSku) {
      alert("Будь ласка, заповніть назву та артикул.");
      return;
    }
    if (newPrice < 0) {
      alert("Ціна не може бути від'ємною.");
      return;
    }
    if (newQuantity < 0) {
      alert("Кількість не може бути від'ємною.");
      return;
    }

    const newProduct: Product = {
      id: crypto.randomUUID(),
      name: newName,
      sku: newSku,
      quantity: newQuantity,
      price: newPrice,
    };

    setProducts([newProduct, ...products]);

    setNewName("");
    setNewSku("");
    setNewQuantity(0);
    setNewPrice(0);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm("Ви впевнені, що хочете видалити цей товар?")) {
      const updatedProducts = products.filter((product) => product.id !== id);
      setProducts(updatedProducts);
    }
  };

  const handleUpdateProduct = (e: React.FormEvent, id: string) => {
    e.preventDefault();

    if (!newName || !newSku) {
      alert("Будь ласка, заповніть назву та артикул.");
      return;
    }
    if (newPrice < 0) {
      alert("Ціна не може бути від'ємною.");
      return;
    }
    if (newQuantity < 0) {
      alert("Кількість не може бути від'ємною.");
      return;
    }

    setProducts(
      products.map((product) => {
        if (product.id === id) {
          return {
            ...product,
            name: newName,
            sku: newSku,
            quantity: newQuantity,
            price: newPrice,
          };
        }
        return product;
      })
    );

    setActiveAction("add");
    setUpdatingProductId(null);
    setNewName("");
    setNewSku("");
    setNewQuantity(0);
    setNewPrice(0);
  };

  const handleUpdateProductForm = (id: string) => {
    setUpdatingProductId(id);
    const productToEdit = products.find((product) => product.id === id);

    if (productToEdit) {
      setActiveAction("edit");
      setNewName(productToEdit.name);
      setNewSku(productToEdit.sku);
      setNewQuantity(productToEdit.quantity);
      setNewPrice(productToEdit.price);
    }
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

  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase();
    const nameMatch = product.name.toLowerCase().includes(query);
    const skuMatch = product.sku.toLowerCase().includes(query);

    return nameMatch || skuMatch;
  });

  return (
    <main className="container mx-auto p-8 bg-white rounded-lg shadow-2xl">
      <h1 className="text-4xl font-bold mb-8 text-gray-700 select-none">
        📦 Warehouse
      </h1>

      {/* --- Секція форми --- */}
      <section className="p-6 mb-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl text-gray-700 font-semibold select-none mb-4">
          {activeAction === "add"
            ? "Додати новий товар"
            : "Редагувати наявний товар"}
        </h2>

        <form
          onSubmit={
            activeAction === "add"
              ? handleAddProduct
              : (e) => handleUpdateProduct(e, updatingProductId!)
          }
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 items-end gap-2"
        >
          <h3 className="font-semibold text-gray-700">Назва товару</h3>
          <h3 className="font-semibold text-gray-700">Артикул (SKU)</h3>
          <h3 className="font-semibold text-gray-700">Кількість</h3>
          <h3 className="font-semibold text-gray-700">Ціна (грн)</h3>

          <input
            name="productName"
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="p-2 border-2 rounded-lg border-accent text-gray-700"
          />
          <input
            name="productSku"
            type="text"
            value={newSku}
            onChange={(e) => setNewSku(e.target.value)}
            className="p-2 border-2 rounded-lg border-accent text-gray-700"
          />
          <input
            name="productQuantity"
            type="number"
            value={newQuantity}
            onChange={(e) => setNewQuantity(Number(e.target.value))}
            className={"p-2 border-2 rounded-lg border-accent text-gray-700"}
          />
          <input
            name="productPrice"
            type="number"
            placeholder="Ціна"
            value={newPrice}
            onChange={(e) => setNewPrice(Number(e.target.value))}
            className="p-2 border-2 rounded-lg border-accent text-gray-700"
          />
          <button
            type="submit"
            className="md:col-span-4 p-2 text-gray-700 border-b-4 border-accent rounded-lg font-bold hover:bg-accent hover:border-secondary hover:border-b-4 hover:text-white transition-all select-none cursor-pointer mt-4"
          >
            {activeAction === "add" ? "Зберегти новий товар" : "Оновити товар"}
          </button>
        </form>
      </section>

      {/* --- Секція Таблиці --- */}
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

            <tbody>А
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-gray-600">{product.name}</td>
                  <td className="p-4 text-gray-600">{product.sku}</td>
                  <td className="p-4 text-gray-600">
                    {product.price.toFixed(2)}
                  </td>
                  <td className="p-4 text-gray-600 font-medium">
                    {product.quantity}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2 select-none">
                      <button
                        title="Прийняти поставку (+10)"
                        onClick={() =>
                          updatingProductId !== product.id &&
                          handleUpdateQuantity(product.id, 10)
                        }
                        className={`px-3 py-1 text-white rounded text-xs transition-colors ${
                          activeAction === "edit" &&
                          updatingProductId === product.id
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-accent hover:bg-secondary cursor-pointer"
                        }`}
                      >
                        +10
                      </button>
                      <button
                        title="Відвантажити замовлення (-1)"
                        onClick={() =>
                          updatingProductId !== product.id &&
                          handleUpdateQuantity(product.id, -1)
                        }
                        className={`px-3 py-1 text-white rounded text-xs transition-colors ${
                          activeAction === "edit" &&
                          updatingProductId === product.id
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
                      onClick={() => {
                        handleUpdateProductForm(product.id);
                      }}
                      className="px-3 py-1 bg-accent text-white rounded-t-lg text-xs hover:bg-secondary cursor-pointer transition-all"
                    >
                      Редагувати
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-b-lg text-xs hover:bg-red-700 cursor-pointer transition-all"
                    >
                      Видалити
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
"use client";

interface ModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  type: "alert" | "confirm";
  onClose: () => void;
  onConfirm?: () => void;
}

export default function Modal({
  isOpen,
  title,
  message,
  type,
  onClose,
  onConfirm,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/50 backdrop-blur-sm p-4 md:p-0">
      <div className="relative w-full max-w-md rounded-lg bg-white shadow-2xl ring-1 ring-gray-200">
        {/* Заголовок */}
        <div className="flex items-center justify-between rounded-t border-b p-4">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            type="button"
            className="ml-auto inline-flex items-center rounded-lg bg-transparent p-1.5 text-sm text-gray-400 hover:bg-gray-200 hover:text-gray-900"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              ></path>
            </svg>
            <span className="sr-only">Закрити</span>
          </button>
        </div>

        {/* Тіло повідомлення */}
        <div className="p-6 space-y-6">
          <p className="text-base leading-relaxed text-gray-600">{message}</p>
        </div>

        {/* Кнопки дій */}
        <div className="flex items-center justify-end space-x-2 rounded-b border-t border-gray-200 p-4">
          {type === "confirm" ? (
            <>
              <button
                onClick={onClose}
                className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200"
              >
                Скасувати
              </button>
              <button
                onClick={() => {
                  if (onConfirm) onConfirm();
                  onClose();
                }}
                className="rounded-lg bg-red-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300"
              >
                Видалити
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="rounded-lg bg-accent px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-secondary focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
              Зрозуміло
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

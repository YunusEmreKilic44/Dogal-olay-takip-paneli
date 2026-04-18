import React from "react";
import { createPortal } from "react-dom";

const EventModal = ({
  title = "Modal Title",
  description = "...",
  onCloseModal,
  onConfirm,
}) => {
  return createPortal(
    <div
      onClick={onCloseModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 text-white"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded bg-emerald-600 shadow-xl"
      >
        <div className="border-b border-white/20 p-4">
          <h3>{title}</h3>
        </div>
        <div className="p-4">
          <p>{description}</p>
        </div>
        <div className="flex justify-between p-4">
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded bg-red-900 p-2 px-4"
          >
            Sil
          </button>
          <button
            type="button"
            onClick={onCloseModal}
            className="cursor-pointer rounded bg-blue-500 p-2"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modal"),
  );
};

export default EventModal;

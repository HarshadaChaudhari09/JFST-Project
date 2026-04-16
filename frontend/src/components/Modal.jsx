import React, { useState } from "react";
import { toast } from "react-toastify";
import {
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

/**
 * Reusable Modal Component
 */
const Modal = ({
  isOpen,
  title,
  message,
  children,
  onConfirm,
  onCancel,
  isLoading = false,
  type = "confirm",
}) => {
  if (!isOpen) return null;

  const isWarning = type === "warning";
  const isSuccess = type === "success";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          {isWarning ? (
            <ExclamationTriangleIcon className="w-12 h-12 text-yellow-600" />
          ) : isSuccess ? (
            <CheckCircleIcon className="w-12 h-12 text-green-600" />
          ) : null}
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold text-center mb-2">{title}</h2>

        {/* Message */}
        {message && <p className="text-gray-600 text-center mb-6">{message}</p>}

        {/* Content */}
        {children}

        {/* Buttons */}
        <div className="flex gap-3 justify-center mt-6">
          {onCancel && (
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
              disabled={isLoading}
            >
              Cancel
            </button>
          )}
          {onConfirm && (
            <button
              onClick={onConfirm}
              className={`px-4 py-2 rounded-lg text-white font-medium ${
                isWarning
                  ? "bg-yellow-600 hover:bg-yellow-700"
                  : "bg-primary-600 hover:bg-primary-700"
              } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              disabled={isLoading}
            >
              {isLoading ? "Loading..." : "Confirm"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;

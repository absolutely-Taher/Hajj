"use client";

import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { createContext, useContext, useEffect } from "react";
import { createPortal } from "react-dom";

const ModalContext = createContext(null);

// Main Modal component that provides context
const Modal = ({
  isOpen,
  onClose,
  size = "md",
  children,
  customClasses = "",
}) => {
  // Size classes for the modal
  const sizeClasses = {
    sm: "w-full max-w-md",
    md: "w-full max-w-lg",
    lg: "w-full max-w-2xl",
    xl: "w-full max-w-4xl",
  };

  // Stop propagation to prevent closing when clicking inside the modal
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  // Optional: Add effect for ESC key to close modal
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
    }

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  const contextValue = {
    onClose,
  };

  // Don't render if modal isn't open
  if (!isOpen) return null;

  return createPortal(
    <ModalContext.Provider value={contextValue}>
      <div className="fixed inset-0 flex items-center justify-center z-99 p-4 rtl">
        <div className="fixed inset-0 bg-[#000000aa]" onClick={onClose}></div>
        <div
          className={`${sizeClasses[size]} ${customClasses} bg-white rounded-lg shadow-xl z-10 overflow-hidden`}
          onClick={handleModalClick}
        >
          {children}
        </div>
      </div>
    </ModalContext.Provider>,
    document.body
  );
};

// Child components
Modal.Header = function ModalHeader({
  children,
  showCloseButton = true,
  className = "",
}) {
  const { onClose } = useContext(ModalContext);

  return (
    <div
      className={`flex justify-between items-center border-b p-4 ${className}`}
    >
      <div className="text-lg font-semibold">{children}</div>

      {showCloseButton && (
        <button
          onClick={onClose}
          className="text-gray-500 w-8 h-8 rounded-full hover:bg-grey-300 cursor-pointer"
          aria-label="Close"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      )}
    </div>
  );
};

Modal.Body = function ModalBody({ children, className = "" }) {
  return <div className={className}>{children}</div>;
};

Modal.Footer = function ModalFooter({ children, className = "" }) {
  return (
    <div className={`border-t p-4 bg-gray-50 ${className}`}>{children}</div>
  );
};

export default Modal;

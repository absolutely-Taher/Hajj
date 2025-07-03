"use client";

import InvoiceGenerator from "./InvoiceGenerator";

const { useState } = require("react");
const { default: Button } = require("./Button");
const { faFileInvoice } = require("@fortawesome/free-solid-svg-icons");
const { FontAwesomeIcon } = require("@fortawesome/react-fontawesome");
const { default: Modal } = require("./Modal");

export default function ViewInvoiceButton({ type, requestData }) {
  const [openModal, setOpenModal] = useState(false);

  const onOpenModal = () => {
    setOpenModal(true);
  };
  const onCloseModal = () => {
    setOpenModal(false);
  };

  return (
    <>
      <Button
        onClick={onOpenModal}
        type="custom"
        classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
      >
        <FontAwesomeIcon icon={faFileInvoice} className="ml-2" />
        عرض الفاتورة
      </Button>

      <Modal isOpen={openModal} onClose={onCloseModal} size="lg">
        <Modal.Body className="p-0">
          <InvoiceGenerator type={type} requestData={requestData} />
        </Modal.Body>
      </Modal>
    </>
  );
}

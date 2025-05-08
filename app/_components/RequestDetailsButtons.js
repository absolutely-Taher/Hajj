"use client";

import { useState } from "react";

import Button from "./Button";
import Modal from "./Modal";

// import dummyPdf from "@/public/dummy.pdf";
// import dummyPdf from "../dummy.pdf";

import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function RequestDetailsButtons() {
  const [openModal, setOpenModal] = useState(false);

  function onOpenModal() {
    setOpenModal(true);
  }

  function onCloseModal() {
    setOpenModal(false);
  }

  return (
    <>
      <Button rounded="full" classes="my-3 w-full">
        تواصل مع العميل
      </Button>

      <Button
        onClick={onOpenModal}
        rounded="full"
        type="secondary_border"
        classes="w-full"
      >
        عرض المستندات
      </Button>

      {openModal && (
        <Modal size="xl" isOpen={openModal} onClose={onCloseModal}>
          <Modal.Header>المستندات</Modal.Header>

          <Modal.Body className="">
            <h2>PDF Viewer</h2>
            <div>
              <Document
                // file="https://arxiv.org/pdf/2205.15649"
                file="/dummy.pdf"
                // file="https://drive.google.com/drive/u/0/my-drive"
                // file={dummyPdf}
              >
                <Page pageNumber={1} />
              </Document>
            </div>
          </Modal.Body>

          <Modal.Footer></Modal.Footer>
        </Modal>
      )}
    </>
  );
}

export default RequestDetailsButtons;

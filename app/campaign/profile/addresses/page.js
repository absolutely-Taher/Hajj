"use client";

import AddEditAddressForm from "@/app/_components/AddEditAddressForm";
import AddressesList from "@/app/_components/AddressesList";
import Modal from "@/app/_components/Modal";
import { faMapMarkerAlt, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function Page() {
  const addresses = useSelector((state) => state.addresses.addresses);

  return (
    <main className="bg-white rounded-2xl shadow-md p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary-500" />
          عناوين التوصيل
        </h1>
      </header>

      {addresses.length === 0 ? (
        <div className="text-center py-12">
          <FontAwesomeIcon
            icon={faMapMarkerAlt}
            className="text-gray-400 text-4xl mb-3"
          />
          <p className="text-gray-500">لا توجد عناوين مسجلة حالياً</p>
          <div className="mx-auto w-full mt-10">
            <AddAddressButton classes="p-10 w-full" />
          </div>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AddAddressButton />

          <AddressesList addresses={addresses} />
        </section>
      )}
    </main>
  );
}

function AddAddressButton({ classes = "" }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpenModal(true)}
        className={`bg-primary-100 hover:bg-primary-200 text-primary-400 cursor-pointer border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all flex flex-col justify-center items-center h-full ${classes}`}
      >
        <span className="text-7xl">
          <FontAwesomeIcon icon={faPlus} />
        </span>
        <span>إضافة عنوان جديد</span>
      </button>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header showCloseButton>إضافة عنوان جديد</Modal.Header>
        <Modal.Body className="p-4">
          <AddEditAddressForm
            onSubmit={() => {
              setOpenModal(false);
              toast.success("تم إضافة العنوان بنجاح");
            }}
          />
        </Modal.Body>
      </Modal>
    </>
  );
}

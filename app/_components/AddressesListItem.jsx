import {
  faEdit,
  faLocationDot,
  faPhone,
  faTrash,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import AddEditAddressForm from "./AddEditAddressForm";
import Modal from "./Modal";

function AddressesListItem({ address }) {
  return (
    <article
      key={address._id}
      className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all bg-gray-50 flex flex-col h-full"
    >
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faLocationDot}
            className="text-primary-400 text-lg"
          />
          <span className="font-bold text-gray-800">
            {address.city}, {address.state}
          </span>
        </div>

        <div className="flex gap-1">
          <EditAddressButton address={address} />

          {/* <form
            onSubmit={(e) => {
              e.preventDefault();
              deleteAddressAction(address.id);
            }}
          >
            <DeleteAddressButton />
          </form> */}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-gray-700">
          <FontAwesomeIcon icon={faUser} className="text-gray-400" />
          <span>
            {address.first_name} {address.last_name}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <FontAwesomeIcon icon={faPhone} className="text-gray-400" />
          <span>{address.phone_number}</span>
        </div>

        <div className="text-gray-600 text-sm mt-2 flex gap-x-3 gap-y-1 flex-wrap">
          <span>الشارع: {address.street}</span>
          <br />
          <span>الرمز البريدي: {address.postal_code}</span>
          <br />
          <span>المنطقة: {address.state}</span>
          <br />
          <span>المدينة: {address.city}</span>
          <br />
          <span>الحي: {address.district}</span>
          <br />
          <span>الشارع: {address.street}</span>
        </div>

        <div className="flex justify-between flex-wrap text-xs text-gray-400 mt-2">
          <span>
            تاريخ الإضافة:{" "}
            {format(address.createdAt, "dd MMM, yyyy", { locale: ar })}
            {/* {new Date(address.createdAt).toLocaleDateString("ar-SA")} */}
          </span>

          <span>
            تاريخ التعديل:{" "}
            {format(address.updatedAt, "dd MMM, yyyy", { locale: ar })}
            {/* {new Date(address.updatedAt).toLocaleDateString("ar-SA")} */}
          </span>
        </div>
      </div>
    </article>
  );
}

function DeleteAddressButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className={` transition-colors p-1 rounded-full w-7 h-7 flex justify-center items-center ${
        pending
          ? "text-gray-600 bg-gray-600/50 hover:bg-gray-600/50 hover:text-gray-600 cursor-not-allowed"
          : "text-red-600 cursor-pointer hover:bg-red-600/50 hover:text-red-800"
      }`}
      title="حذف العنوان"
    >
      <FontAwesomeIcon icon={faTrash} />
    </button>
  );
}

function EditAddressButton({ address }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpenModal(true)}
        className="text-blue-600 cursor-pointer hover:bg-blue-600/50 hover:text-blue-800 transition-colors p-1 rounded-full w-7 h-7 flex justify-center items-center"
        title="تعديل العنوان"
      >
        <FontAwesomeIcon icon={faEdit} />
      </button>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header showCloseButton>إضافة عنوان جديد</Modal.Header>
        <Modal.Body className="p-4">
          <AddEditAddressForm
            address={address}
            onSubmit={() => setOpenModal(false)}
          />
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AddressesListItem;

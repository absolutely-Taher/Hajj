"use client";

import Button from "@/app/_components/Button";
import FilePicker from "@/app/_components/FilePicker";
import Modal from "@/app/_components/Modal";
import Spinner from "@/app/_components/Spinner";
import { updateUserFilesAction } from "@/app/_lib/actions/auth-action";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";

function ChangeFiles({ user }) {
  const [openModal, setOpenModal] = useState(false);

  const [commercialRegistery, setCommercialRegistery] = useState([]);
  const [workPermit, setWorkPermit] = useState([]);
  const [hajjReference, setHajjReference] = useState([]);

  const [formState, formAction, isPending] = useActionState(
    updateUserFilesAction,
    {
      workPermit: workPermit,
      hajjReference: hajjReference,
      commercialRegistery: commercialRegistery,

      error: "",
      message: "",
    }
  );

  const { error, message } = formState;

  function onSubmit(formData) {
    if (user?.status === "pending") {
      toast.warning("لم يتم الموافقة علي الحساب بعد!");
      return;
    }

    formData.append("role", user?.role);
    formData.append("country", user?.country);

    formData.delete("workPermit");
    formData.delete("hajjReference");
    formData.delete("commercialRegistery");

    workPermit.forEach((file) => {
      formData.append("workPermit", file);
    });
    hajjReference.forEach((file) => {
      formData.append("hajjReference", file);
    });
    commercialRegistery.forEach((file) => {
      formData.append("commercialRegistery", file);
    });

    formAction(formData);
  }

  useEffect(() => {
    if (message) {
      toast.success(message);
      onCloseModal();
    } else if (error) {
      toast.error(typeof error === "string" ? error : "حدث خطأ ما");
    }

    formState.message = "";
    formState.error = "";
  }, [error, message, formState]);

  function onOpenModal() {
    setOpenModal(true);
  }
  function onCloseModal() {
    setOpenModal(false);

    setCommercialRegistery([]);
    setWorkPermit([]);
    setHajjReference([]);
  }

  return (
    <>
      <Button onClick={onOpenModal}>
        <FontAwesomeIcon icon={faEdit} />
        تغيير الترخيصات
      </Button>

      <Modal
        // size="xl"
        isOpen={openModal}
        onClose={onCloseModal}
        customClasses="overflow-y-auto"
      >
        <Modal.Header>تغيير المستندات القانونية</Modal.Header>
        <form action={onSubmit}>
          <Modal.Body className="p-4">
            <div className="space-y-4 p-6">
              {user?.role === "Campaign" && user?.country === "SA" && (
                <FilePicker
                  documents={hajjReference}
                  setDocuments={setHajjReference}
                  label="برجاء رفع تصريح من وزارة الحج"
                  name="hajjReference"
                  id="hajjReference"
                  size={32}
                  error={error?.hajjReference?.errors?.[0] || ""}
                />
              )}

              {user?.role !== "Charity" && (
                <FilePicker
                  documents={commercialRegistery}
                  setDocuments={setCommercialRegistery}
                  label="برجاء رفع السجل التجاري"
                  name="commercialRegistery"
                  id="commercialRegistery"
                  size={32}
                  error={error?.commercialRegistery?.errors?.[0] || ""}
                />
              )}

              {user?.role !== "Campaign" && (
                <FilePicker
                  documents={workPermit}
                  setDocuments={setWorkPermit}
                  label="برجاء رفع تصريح العمل"
                  name="workPermit"
                  id="workPermit"
                  size={32}
                  error={error?.workPermit?.errors?.[0] || ""}
                />
              )}

              {error && (
                <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
                  {error}
                </p>
              )}
            </div>
          </Modal.Body>
          <Modal.Footer>
            <div className="flex gap-2">
              <Button
                disabled={isPending}
                buttonType="button"
                type="danger"
                onClick={onCloseModal}
              >
                {/* <FontAwesomeIcon icon={faEdit} /> */}
                {isPending ? <Spinner /> : "إلغاء"}
              </Button>

              <Button disabled={isPending} onClick={onOpenModal}>
                {/* <FontAwesomeIcon icon={faEdit} /> */}
                {isPending ? <Spinner /> : "تأكيد"}
              </Button>
            </div>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  );
}

export default ChangeFiles;

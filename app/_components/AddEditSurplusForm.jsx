"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  addSurplusAction,
  editSurplusAction,
} from "../_lib/actions/surplus-action";
import Button from "./Button";
import FilePicker from "./FilePicker";
import ImageThumbnails from "./ImageThumbnails";
import Input from "./Input";
import Spinner from "./Spinner";
import TextArea from "./TextArea";

function AddEditSurplusForm({ onSubmit, leftover = null }) {
  const isEditSession = Boolean(leftover);

  const [deletedImages, setDeletedImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [oldImages, setOldImages] = useState(
    isEditSession ? leftover.images : []
  );

  const images = [...oldImages, ...newImages];

  const [formState, formAction, isPending] = useActionState(
    isEditSession ? editSurplusAction : addSurplusAction,
    {
      title: leftover?.title || "",
      description: leftover?.description || "",

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  useEffect(() => {
    if (message) {
      onSubmit();
      toast.success(message + " hellooooo");
    }
  }, [message, onSubmit]);

  const handleSubmit = (formState) => {
    formState.delete("images");

    newImages.forEach((image) => {
      formState.append("images", image);
    });

    if (leftover) {
      oldImages.forEach((image) => {
        formState.append("oldImages", JSON.stringify(image));
      });

      deletedImages.forEach((image) => {
        formState.append("deletedImages", JSON.stringify(image));
      });

      formState.append("id", leftover._id);
    }

    formAction(formState);
  };

  return (
    <form
      className="p-4"
      action={handleSubmit}
      noValidate
      aria-label="إضافة فائض جديد"
    >
      <fieldset disabled={isPending} className="space-y-4 border-0">
        <Input
          name="title"
          label="اسم الفائض"
          placeholder="مثال: أرز بسمتي فاخر"
          defaultValue={formState.title}
          required
          autoComplete="title"
          disabled={isPending}
          error={error?.title?.errors[0]}
        />

        <TextArea
          name="description"
          label="الوصف"
          placeholder="اكتب وصفًا مختصرًا للفائض..."
          defaultValue={formState.description}
          required
          classes="h-24"
          disabled={isPending}
          error={error?.description?.errors[0]}
        />

        {/* Images */}
        <FilePicker
          label="ارفع صور للفائض (1-5 صور)"
          documents={newImages}
          setDocuments={setNewImages}
          error={
            error?.images?.errors[0] ||
            error?.images?.items?.[0].properties?.type?.errors?.[0] ||
            error?.images?.items?.[0].errors?.[0]
          }
          size="sm"
          isLoading={isPending}
          extensions={{ "image/jpg": [], "image/jpeg": [] }}
          extensionsLabel="JPG"
          id="images"
          name="images"
        />

        <ImageThumbnails
          images={images}
          onDeleteOld={(index) => {
            setDeletedImages((pre) => [...pre, oldImages[index]]);
            setOldImages((pre) => pre.filter((_, i) => i !== index));
          }}
          onDeleteNew={(index) => {
            setNewImages((pre) => pre.filter((_, i) => i !== index));
          }}
        />

        {/* Submit Button */}
        <div className="flex justify-center gap-2 mt-6">
          <Button
            type="regular"
            size="lg"
            rounded="full"
            disabled={isPending}
            classes="w-full max-w-xs"
          >
            {isPending ? (
              <Spinner />
            ) : (
              `${leftover ? "تعديل الفائض" : "إضافة فائض"}`
            )}
          </Button>

          {leftover && (
            <Button
              buttonType="button"
              type="danger"
              size="lg"
              rounded="full"
              disabled={isPending}
              onClick={() => {}}
              classes="w-full max-w-xs"
            >
              {isPending ? <Spinner /> : "إالغاء"}
            </Button>
          )}
        </div>

        {formState.error?.message && (
          <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
            {formState.error.message
              ? formState.error.message
              : "وقعت مشكلة غير متوقعة"}
          </p>
        )}
      </fieldset>
    </form>
  );
}

export default AddEditSurplusForm;

"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  addProductAction,
  editProductAction,
} from "../_lib/actions/products-action";
import Button from "./Button";
import FilePicker from "./FilePicker";
import ImageThumbnails from "./ImageThumbnails";
import Input from "./Input";
import Spinner from "./Spinner";
import TextArea from "./TextArea";

function AddEditSupplyForm({ onSubmit, supply = null }) {
  const isEditSession = Boolean(supply);

  const [deletedImages, setDeletedImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [oldImages, setOldImages] = useState(
    isEditSession ? supply.images : []
  );

  const images = [...oldImages, ...newImages];

  const [formState, formAction, isPending] = useActionState(
    isEditSession ? editProductAction : addProductAction,
    {
      title: supply?.title || "منتج 5",
      desc: supply?.desc || "منتج فاخر من الآخر",
      discount: supply?.discount || 15,
      price: supply?.price || 10,
      stock: supply?.stock || 1050,
      minimumOrderQuantity: supply?.minimumOrderQuantity || 12,

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  useEffect(
    function () {
      if (message) {
        onSubmit();
        toast.success(message);
      }
    },
    [message, onSubmit]
  );

  const handleSubmit = (formState) => {
    formState.delete("images");

    newImages.forEach((image) => {
      formState.append("images", image);
    });

    if (supply) {
      oldImages.forEach((image) => {
        formState.append("oldImages", JSON.stringify(image));
      });

      deletedImages.forEach((image) => {
        formState.append("deletedImages", JSON.stringify(image));
      });

      formState.append("slug", supply.slug);
    }

    formAction(formState);
  };

  return (
    <form
      className="p-8 rtl max-h-[80vh] overflow-y-auto"
      action={handleSubmit}
      noValidate
      aria-label="إضافة منتج جديد"
    >
      <fieldset disabled={isPending} className="space-y-4 border-0">
        <Input
          name="title"
          label="اسم المنتج"
          placeholder="مثال: أرز بسمتي فاخر"
          defaultValue={formState.title}
          required
          autoComplete="title"
          disabled={isPending}
          error={error?.title?.errors[0]}
        />

        <TextArea
          name="desc"
          label="الوصف"
          placeholder="اكتب وصفًا مختصرًا للمنتج..."
          defaultValue={formState.desc}
          required
          classes="h-24"
          disabled={isPending}
          error={error?.desc?.errors[0]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Minimum Order Quantity */}
          <Input
            name="minimumOrderQuantity"
            label="الحد الأدنى للطلب"
            type="number"
            defaultValue={formState.minimumOrderQuantity}
            required
            autoComplete="minimumOrderQuantity"
            disabled={isPending}
            error={error?.minimumOrderQuantity?.errors[0]}
          />

          {/* Stock */}
          <Input
            name="stock"
            label="المخزون المتاح"
            type="number"
            defaultValue={formState.stock}
            required
            autoComplete="stock"
            disabled={isPending}
            error={error?.stock?.errors[0]}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price */}
          <Input
            name="price"
            label="السعر (بالريال)"
            type="number"
            defaultValue={formState.price}
            required
            autoComplete="price"
            disabled={isPending}
            error={error?.price?.errors[0]}
          />

          {/* Discount */}
          <Input
            name="discount"
            label="الخصم (%)"
            type="number"
            defaultValue={formState.discount}
            required
            min={0}
            autoComplete="discount"
            disabled={isPending}
            error={error?.discount?.errors[0]}
          />
        </div>

        {/* Images */}
        <FilePicker
          label="ارفع صور المنتج (1-5 صور)"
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
            {isPending ? <Spinner /> : "إضافة المنتج"}
          </Button>

          {supply && (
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

export default AddEditSupplyForm;

"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { addMealAction, editMealAction } from "../_lib/actions/meals-action";
import Button from "./Button";
import FilePicker from "./FilePicker";
import ImageThumbnails from "./ImageThumbnails";
import Input from "./Input";
import Spinner from "./Spinner";
import Tag from "./Tag";
import TextArea from "./TextArea";

function AddEditMealForm({ onSubmit, meal = null }) {
  const isEditSession = Boolean(meal);

  const [deletedImages, setDeletedImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [oldImages, setOldImages] = useState(isEditSession ? meal.images : []);
  const [tags, setTags] = useState(isEditSession ? meal.tags : []);
  const [tagInput, setTagInput] = useState("");

  const images = [...oldImages, ...newImages];

  const [formState, formAction, isPending] = useActionState(
    isEditSession ? editMealAction : addMealAction,
    {
      title: meal?.title || "وجبة 5",
      desc: meal?.desc || "وجبة فاخرة من الآخر",
      discount: meal?.discount || 15,
      price: meal?.price || 10,
      stock: meal?.stock || 1050,
      minimumOrderQuantity: meal?.minimumOrderQuantity || 12,
      tags: meal?.tags || [],

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  useEffect(() => {
    if (message) {
      toast.success(message);
      onSubmit();
    }
    // if (Object.keys(error).length) toast.error(error.message);
  }, [message, onSubmit]);

  const handleSubmit = (formState) => {
    const activeEl = document.activeElement;

    if (activeEl?.name === "tag") {
      if (tagInput === "") return;

      setTags((prev) => [...prev, tagInput]);
      setTagInput("");

      return;
    }

    formState.delete("images");

    newImages.forEach((image) => {
      formState.append("images", image);
    });

    if (meal) {
      oldImages.forEach((image) => {
        formState.append("oldImages", JSON.stringify(image));
      });

      deletedImages.forEach((image) => {
        formState.append("deletedImages", JSON.stringify(image));
      });

      formState.append("slug", meal.slug);
    }
    tags.forEach((tag) => {
      formState.append("tags", tag);
    });

    formAction(formState);
  };

  return (
    <form
      className="p-8 pt-4 rtl max-h-[80vh] overflow-y-auto"
      action={handleSubmit}
      noValidate
      aria-label="إضافة وجبة جديدة"
    >
      <fieldset disabled={isPending} className="space-y-4 border-0">
        <Input
          name="title"
          label="اسم الوجبة"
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
          placeholder="اكتب وصفًا مختصرًا للوجبة..."
          defaultValue={formState.desc}
          required
          classes="h-20"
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

        <div className="flex items-center  flex-wrap border-1 border-gray-300 rounded-md">
          <ul className="flex flex-wrap">
            {tags.map((tag, index) => (
              <li key={index} className="mr-1">
                <Tag
                  className="mt-2"
                  onDelete={() =>
                    setTags((pre) => [...pre.filter((tg) => tag !== tg)])
                  }
                  label={tag}
                />
              </li>
            ))}
          </ul>
          <input
            name="tag"
            onKeyDown={(e) => {
              if (
                e.key !== "Enter" ||
                e.target.name !== "tag" ||
                tagInput === ""
              )
                return;

              e.preventDefault();
              setTags((pre) => [...pre, tagInput]);
              setTagInput("");
            }}
            placeholder="أضف صنف للوجبة"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            className="basis-full min-w-16 grow p-2 focus:outline-none"
          />
        </div>

        {/* Images */}
        <FilePicker
          label="ارفع صور الوجبة (1-5 صور)"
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
              `${meal ? "تعديل الوجبة" : "إضافة وجبة"}`
            )}
          </Button>

          {meal && (
            <Button
              buttonType="button"
              type="danger"
              size="lg"
              rounded="full"
              disabled={isPending}
              onClick={onSubmit}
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

export default AddEditMealForm;

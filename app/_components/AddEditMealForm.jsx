"use client";

import { useActionState, useEffect, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import { addMealAction, editMealAction } from "../_lib/actions/meals-action";
import { MEALS_TAGS } from "../_lib/utils/constants";
import Button from "./Button";
import FilePicker from "./FilePicker";
import ImageThumbnails from "./ImageThumbnails";
import Input from "./Input";
import Spinner from "./Spinner";
import TextArea from "./TextArea";

function AddEditMealForm({ onSubmit, meal = null }) {
  const isEditSession = Boolean(meal);

  const [deletedImages, setDeletedImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [oldImages, setOldImages] = useState(isEditSession ? meal.images : []);
  const [selectedTags, setSelectedTags] = useState(
    isEditSession
      ? meal.tags.map(
          (tag) =>
            MEALS_TAGS.find((option) => option.value === tag) || {
              value: tag,
              label: tag,
            }
        )
      : []
  );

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

    // Convert selected tags to string values for form submission
    selectedTags.forEach((tag) => {
      formState.append("tags", tag.value);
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

        {/* Tags Multiple Select */}
        <div className="w-full">
          <label htmlFor="tags" className="block mb-1 text-sm text-gray-700">
            أصناف الوجبة
          </label>
          <Select
            inputId="tags"
            name="tags"
            isMulti
            options={MEALS_TAGS}
            value={selectedTags}
            onChange={(selectedOptions) =>
              setSelectedTags(selectedOptions || [])
            }
            classNamePrefix="react-select"
            placeholder="اختر أصناف الوجبة..."
            isSearchable
            isDisabled={isPending}
            styles={{
              control: (base, state) => ({
                ...base,
                borderColor: error?.tags?.errors?.[0] ? "#f87171" : "#d1d5db",
                boxShadow: state.isFocused ? "0 0 0 2px #2563eb" : undefined,
                borderRadius: "0.5rem",
                minHeight: "48px",
                fontSize: "1rem",
                direction: "rtl",
                backgroundColor: "#fff",
              }),
              multiValue: (base) => ({
                ...base,
                backgroundColor: "#f3f4f6",
                borderRadius: "0.375rem",
                padding: "2px",
              }),
              multiValueLabel: (base) => ({
                ...base,
                color: "#374151",
                fontSize: "0.875rem",
                fontWeight: "500",
              }),
              multiValueRemove: (base) => ({
                ...base,
                color: "#6b7280",
                ":hover": {
                  backgroundColor: "#fef2f2",
                  color: "#dc2626",
                },
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? "#2563eb"
                  : state.isFocused
                  ? "#f3f4f6"
                  : "#fff",
                color: state.isSelected ? "#fff" : "#374151",
                ":active": {
                  backgroundColor: "#2563eb",
                },
              }),
              menu: (base) => ({
                ...base,
                borderRadius: "0.5rem",
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              }),
            }}
            theme={(theme) => ({
              ...theme,
              borderRadius: 8,
              colors: {
                ...theme.colors,
                primary25: "#f3f4f6",
                primary: "#2563eb",
                danger: "#f87171",
                neutral0: "#fff",
                neutral20: "#d1d5db",
                neutral30: "#9ca3af",
                neutral50: "#6b7280",
                neutral80: "#374151",
              },
            })}
            aria-invalid={!!error?.tags?.errors?.[0]}
          />
          {error?.tags?.errors?.[0] && (
            <p className="text-sm mt-1 text-red-500">{error.tags.errors[0]}</p>
          )}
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

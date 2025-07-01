"use client";

import { useActionState, useEffect } from "react";
import { addEditAddressAction } from "../_lib/actions/addresses-action";
import Button from "./Button";
import Input from "./Input";
import Spinner from "./Spinner";

function AddEditAddressForm({ onSubmit, address = null }) {
  const isEditSession = Boolean(address);

  const [formState, formAction, isPending] = useActionState(
    addEditAddressAction, // Replace with your add/edit address actions
    {
      first_name: address?.first_name || "عبدالرحمن",
      last_name: address?.last_name || "محمد",
      phone_number: address?.phone_number || "01020348458",
      // building: address?.building || "",
      // apartment: address?.apartment || "",
      // floor: address?.floor || "",
      street: address?.street || "البوابة",
      city: address?.city || "المدينة",
      state: address?.state || "مكة",
      postal_code: address?.postal_code || "61681",

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  useEffect(() => {
    if (message) onSubmit();
  }, [message, onSubmit]);

  const handleSubmit = (formState) => {
    formState.append("addressID", address?.id ?? "");

    formAction(formState);
  };

  return (
    <form
      className="p-4 rtl"
      action={handleSubmit}
      noValidate
      aria-label={isEditSession ? "تعديل العنوان" : "إضافة عنوان جديد"}
    >
      <fieldset disabled={isPending} className="space-y-6 border-0">
        {/* <legend className="text-2xl font-bold text-primary-500 mb-6 block text-center">
          {isEditSession ? "تعديل العنوان" : "إضافة عنوان جديد"}
        </legend> */}

        {/* Name Section */}
        <section className="flex flex-wrap gap-3">
          <Input
            name="first_name"
            label="الاسم الأول"
            placeholder="الاسم الأول"
            defaultValue={formState.first_name}
            required
            containerClasses="flex-1"
            autoComplete="given-name"
            disabled={isPending}
            error={error?.first_name?.errors?.[0]}
          />
          <Input
            name="last_name"
            label="اسم العائلة"
            placeholder="اسم العائلة"
            defaultValue={formState.last_name}
            required
            containerClasses="flex-1"
            autoComplete="family-name"
            disabled={isPending}
            error={error?.last_name?.errors?.[0]}
          />
        </section>

        {/* Contact Section */}
        <section className="flex flex-wrap gap-3">
          <Input
            name="phone_number"
            label="رقم الهاتف"
            placeholder="رقم الهاتف"
            defaultValue={formState.phone_number}
            required
            containerClasses="flex-1"
            autoComplete="tel"
            disabled={isPending}
            error={error?.phone_number?.errors?.[0]}
          />
          <Input
            name="postal_code"
            label="الرمز البريدي"
            placeholder="الرمز البريدي"
            defaultValue={formState.postal_code}
            required
            containerClasses="flex-1"
            autoComplete="postal-code"
            disabled={isPending}
            error={error?.postal_code?.errors?.[0]}
          />
        </section>

        {/* Divider */}
        <div className="border-t border-gray-200 my-2"></div>

        {/* Address Details Section */}
        <h3 className="text-lg font-semibold text-secondary-800 mb-2 mt-4">
          تفاصيل العنوان
        </h3>
        {/* <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            name="building"
            label="المبنى"
            placeholder="رقم أو اسم المبنى"
            defaultValue={formState.building}
            autoComplete="given-building"
            disabled={isPending}
            error={error?.building?.errors?.[0]}
          />
          <Input
            name="apartment"
            label="الشقة"
            placeholder="رقم الشقة"
            defaultValue={formState.apartment}
            autoComplete="given-apartment"
            disabled={isPending}
            error={error?.apartment?.errors?.[0]}
          />
          <Input
            name="floor"
            label="الطابق"
            placeholder="رقم الطابق"
            defaultValue={formState.floor}
            autoComplete="given-floor"
            disabled={isPending}
            error={error?.floor?.errors?.[0]}
          />
        </section> */}

        <section className="flex flex-wrap gap-3">
          <Input
            name="street"
            label="الشارع"
            placeholder="الشارع"
            defaultValue={formState.street}
            required
            containerClasses="flex-1"
            autoComplete="given-street"
            disabled={isPending}
            error={error?.street?.errors?.[0]}
          />
          <Input
            name="city"
            label="المدينة"
            placeholder="المدينة"
            defaultValue={formState.city}
            required
            containerClasses="flex-1"
            autoComplete="given-city"
            disabled={isPending}
            error={error?.city?.errors?.[0]}
          />
        </section>

        <Input
          name="state"
          label="المنطقة / المحافظة"
          placeholder="اسم المنطقة أو المحافظة"
          defaultValue={formState.state}
          required
          autoComplete="given-state"
          disabled={isPending}
          error={error?.state?.errors?.[0]}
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
            ) : isEditSession ? (
              "حفظ التعديلات"
            ) : (
              "إضافة العنوان"
            )}
          </Button>

          {isEditSession && (
            <Button
              buttonType="button"
              type="danger"
              size="lg"
              rounded="full"
              disabled={isPending}
              onClick={() => onSubmit()}
              classes="w-full max-w-xs"
            >
              إلغاء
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

export default AddEditAddressForm;

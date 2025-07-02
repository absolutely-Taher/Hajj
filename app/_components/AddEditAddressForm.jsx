"use client";

import { useActionState, useEffect, useState } from "react";
import { addEditAddressAction } from "../_lib/actions/addresses-action";
import { SAUDI_STATES } from "../_lib/utils/constants";
import Button from "./Button";
import Input from "./Input";
import SaudiStatesDropdownInput from "./SaudiStatesDropdownInput";
import Spinner from "./Spinner";

function AddEditAddressForm({ onSubmit, address = null }) {
  const isEditSession = Boolean(address);

  const [state, setState] = useState({
    value: address?.state || "SA-02",
    label:
      SAUDI_STATES.find((opt) => opt.value === address?.state)?.label ||
      "مكة المكرمة",
  });

  const [formState, formAction, isPending] = useActionState(
    addEditAddressAction,
    {
      first_name: address?.first_name || "عبدالرحمن",
      last_name: address?.last_name || "محمد",
      phone_number: address?.phone_number || "01020348458",
      postal_code: address?.postal_code || "12345",

      address:
        address?.address || "مكة المكرمة, حي العزيزية, شارع الملك عبدالعزيز",

      state: state.label,
      city: address?.city || "مكة المكرمة",
      district: address?.district || "حي العزيزية",
      street: address?.street || "شارع الملك عبدالعزيز",

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  useEffect(() => {
    if (message) onSubmit();
  }, [message, onSubmit]);

  const handleSubmit = (formState) => {
    formState.delete("state");

    formState.append("addressID", address?.id ?? "");
    formState.append("state", state.label ?? "");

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

        <SaudiStatesDropdownInput
          value={state}
          onChange={setState}
          error={error?.state?.errors?.[0]}
        />

        <section className="flex flex-wrap gap-3">
          <Input
            name="city"
            label="المدينة"
            placeholder="المدينة"
            defaultValue={formState.city}
            containerClasses="flex-1"
            autoComplete="given-city"
            disabled={isPending}
            error={error?.city?.errors?.[0]}
          />
          <Input
            name="district"
            label="الحي"
            placeholder="الحي"
            defaultValue={formState.district}
            containerClasses="flex-1"
            autoComplete="given-district"
            disabled={isPending}
            error={error?.district?.errors?.[0]}
          />
          <Input
            name="street"
            label="الشارع"
            placeholder="الشارع"
            defaultValue={formState.street}
            containerClasses="flex-1"
            autoComplete="given-street"
            disabled={isPending}
            error={error?.street?.errors?.[0]}
          />
        </section>

        <Input
          name="address"
          label="(اختياري)العنوان التفصيلي"
          placeholder="العنوان التفصيلي"
          defaultValue={formState.address}
          containerClasses="flex-1"
          autoComplete="given-address"
          disabled={isPending}
          error={error?.address?.errors?.[0]}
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

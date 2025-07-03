"use client";

import Button from "@/app/_components/Button";
import Input from "@/app/_components/Input";
import Spinner from "@/app/_components/Spinner";
import UpdateUserPassword from "@/app/_components/UpdateUserPassword";
import { profitPercentAction } from "@/app/_lib/actions/payment-action";
import { faPercentage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function Page() {
  return (
    <section className="flex flex-col items-center gap-4">
      <UpdateUserPassword />

      <ProfitPercentageInput />
    </section>
  );
}

function ProfitPercentageInput() {
  const profit = useSelector((state) => state.system.system.profitPercent);

  const [profitPercent, setProfitPercent] = useState(profit ?? "");
  const [formState, formAction, isPending] = useActionState(
    profitPercentAction,
    {
      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  // Show toast and clear messages
  useEffect(() => {
    if (error.message) {
      toast.error(
        typeof error.message === "string" ? error.message : "حدث خطأ ما"
      );
    }
    if (message) {
      toast.success(message);
    }
    formState.error = {};
    formState.message = "";
  }, [error, message, formState]);

  function onSubmit(formData) {
    formData.append("profitPercent", profitPercent);

    formAction(formData);
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6 text-right">
      <header className="mb-6 flex flex-col items-center gap-2">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-500 mb-2">
          <FontAwesomeIcon icon={faPercentage} size="lg" />
        </span>
        <h1 className="text-2xl font-bold text-primary-600">نسبة الربح</h1>
      </header>

      <form
        action={onSubmit}
        className="space-y-2"
        aria-label="نموذج تغيير نسبة الربح"
      >
        <Input
          name="profitPercent"
          type="number"
          min={0}
          max={100}
          // defaultValue={profitPercent}
          value={profitPercent}
          onChange={(e) => setProfitPercent(e.target.value)}
        />

        {Number(profitPercent) !== profit && (
          <Button className="w-full" disabled={isPending} aria-busy={isPending}>
            {isPending ? <Spinner size="sm" /> : "تحديث نسبة الربح"}
          </Button>
        )}
      </form>
    </div>
  );
}

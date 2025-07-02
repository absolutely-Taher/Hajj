"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import {
  addNote,
  approveUserRequests,
  rejectUserRequests,
} from "../api/adminAPI";

export async function approveUserRequestsAction(_, formData) {
  const requestID = formData.get("requestID");

  if (!requestID) {
    return {
      error: "مفقود معرف الطلب",
      message: "",
    };
  }

  const resData = await approveUserRequests(requestID);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
    };
  }

  revalidatePath(`/admin/new-users`);
  revalidatePath(`/admin/new-users/**`);

  console.log(resData);

  return {
    error: "",
    message: resData.message,
  };
}

const rejectionReasonSchema = z.object({
  rejectionReason: z.string().min(1, "هذا الحقل مطلوب"),
});
export async function rejectUserRequestsAction(_, formData) {
  const requestID = formData.get("requestID");
  const rejectionReason = formData.get("rejectionReason");

  const validInputs = rejectionReasonSchema.safeParse({
    rejectionReason,
  });

  if (!validInputs.success) {
    return {
      rejectionReason,

      error: z.treeifyError(validInputs.error).properties,
    };
  }

  const resData = await rejectUserRequests(requestID, rejectionReason);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
    };
  }

  revalidatePath(`/admin/new-users`);
  revalidatePath(`/admin/new-users/**`);

  return {
    error: "",
    message: resData.message,
  };
}

const noteSchema = z.object({
  note: z.string().min(1, "هذا الحقل مطلوب"),
});
export async function addNoteAction(_, formData) {
  const itemID = formData.get("itemID");
  const itemType = formData.get("itemType");
  const note = formData.get("note");

  const validInputs = noteSchema.safeParse({
    note,
  });

  if (!validInputs.success) {
    return {
      note,

      error: z.treeifyError(validInputs.error).properties,
    };
  }

  const resData = await addNote(itemID, itemType, note);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
    };
  }

  revalidatePath(`/admin`);

  return {
    error: "",
    message: resData.message,
  };
}

"use client";

import Button from "@/app/_components/Button";
import CountryDropdownInput from "@/app/_components/CountryDropdownInput";
import FilePicker from "@/app/_components/FilePicker";
import Input from "@/app/_components/Input";
import Modal from "@/app/_components/Modal";
import Spinner from "@/app/_components/Spinner";
import { updateCampaignProfileAction } from "@/app/_lib/actions/auth-action";
import { useCountryList } from "@/app/_lib/hooks/useCountryList";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import {
  useActionState,
  useCallback,
  useEffect,
  useReducer,
  useState,
} from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

// Form state reducer
const formStateReducer = (state, action) => {
  switch (action.type) {
    case "SET_MESSAGE":
      return { ...state, message: action.payload, error: {} };
    case "SET_ERROR":
      return { ...state, error: action.payload, message: "" };
    case "RESET":
      return { ...state, message: "", error: {} };
    default:
      return state;
  }
};

export default function Page() {
  const user = useSelector((state) => state.auth.user);

  const countryList = useCountryList();

  const [isClient, setIsClient] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [commercialRegistery, setCommercialRegistery] = useState([]);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "جاري التحميل ...");
  const [pilgrimsCount, setPilgrimsCount] = useState(
    user?.pilgrimsCount || "جاري التحميل ..."
  );
  const [phone, setPhone] = useState(user?.phone || "جاري التحميل ...");
  const [country, setCountry] = useState(null);

  const [dateJoined, setDateJoined] = useState("");
  const [dateUpdated, setDateUpdated] = useState("");

  // Use reducer for form state management
  const [formState, dispatch] = useReducer(formStateReducer, {
    message: "",
    error: {},
  });

  const [actionState, formAction, isPending] = useActionState(
    updateCampaignProfileAction,
    {
      name: name,
      phone: phone,
      error: {},
      message: "",
    }
  );

  const { error, message } = actionState;

  // Helper function to find country object
  const findCountryObject = useCallback(
    (countryCode) => {
      if (!countryCode || !countryList.length) return null;
      return (
        countryList.find((country) => country.value === countryCode) || null
      );
    },
    [countryList]
  );

  // Sync country state when countryList loads or user changes
  useEffect(() => {
    if (user?.country && countryList.length > 0) {
      const countryObj = findCountryObject(user.country);
      setCountry(countryObj);
    }
  }, [user?.country, countryList, findCountryObject]);

  function onOpenModal() {
    setOpenModal(true);
  }
  function onCloseModal() {
    setOpenModal(false);

    setCommercialRegistery([]);
  }

  function onSubmit(formData) {
    // For The Actual logic
    if (
      user?.country !== "SA" &&
      country?.value === "SA" &&
      commercialRegistery.length === 0
    ) {
      onOpenModal();
      return;
    }

    formData.delete("email");

    formData.append("pilgrimsCount", pilgrimsCount);
    formData.append("country", country?.value + " ");
    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("pilgrimsCount", pilgrimsCount);

    if (user?.country !== "SA" && country?.value === "SA") {
      formData.append("isChangingToSaudi", true);

      formData.delete("commercialRegistery");
      commercialRegistery.forEach((file) => {
        formData.append("commercialRegistery", file);
      });
    }

    if (user.status === "pending") {
      toast.warn("لم يتم الموافقة علي الحساب بعد!");
      handleCancel();
      return;
    }
    formAction(formData);
  }

  useEffect(
    function () {
      setIsClient(true);

      setDateJoined(
        format(new Date(user?.createdAt || Date.now()), "dd MMM, yyyy", {
          locale: ar,
        })
      );
      setDateUpdated(
        format(new Date(user?.updatedAt || Date.now()), "dd MMM, yyyy", {
          locale: ar,
        })
      );
    },
    [user?.createdAt, user?.updatedAt]
  );

  useEffect(() => {
    setName(user?.name || "جاري التحميل ...");
    setPilgrimsCount(user?.pilgrimsCount || "جاري التحميل ...");
    setPhone(user?.phone || "جاري التحميل ...");
  }, [user]);

  const handleCancel = useCallback(
    function () {
      setIsEditing(false);

      setName(user?.name);
      setPhone(user?.phone);
      setPilgrimsCount(user?.pilgrimsCount);

      // Find and set the correct country object
      const countryObj = findCountryObject(user?.country);
      setCountry(countryObj);
    },
    [setIsEditing, setCountry, findCountryObject, setPhone, user]
  );

  useEffect(() => {
    // Update local form state from action state
    if (message) {
      dispatch({ type: "SET_MESSAGE", payload: message });
    }
    if (error && Object.keys(error).length) {
      dispatch({ type: "SET_ERROR", payload: error });
    }
  }, [message, error, dispatch]);

  useEffect(() => {
    if (formState.message && !Object.keys(formState.error).length) {
      toast.success(formState.message);
      onCloseModal();
    } else if (formState.error && Object.keys(formState.error).length) {
      toast.error(
        typeof formState.error?.message === "string"
          ? formState.error?.message
          : "حدث خطأ ما"
      );
    }

    // Inline handleCancel logic
    setIsEditing(false);
    setName(user?.name);
    setPhone(user?.phone);
    setPilgrimsCount(user?.pilgrimsCount);

    // Find and set the correct country object
    const countryObj = findCountryObject(user?.country);
    setCountry(countryObj);

    // Reset local form state
    if (
      formState.message ||
      (formState.error && Object.keys(formState.error).length)
    ) {
      dispatch({ type: "RESET" });
    }
  }, [formState.message, formState.error, user, findCountryObject, dispatch]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex-2/3">
      <form action={onSubmit} className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">
            المعلومات الشخصية
          </h3>

          <div className="flex gap-3">
            {isEditing && (
              <Button
                disabled={isPending}
                buttonType="button"
                type="danger"
                onClick={handleCancel}
              >
                <span>
                  <FontAwesomeIcon icon={faPenToSquare} />
                </span>
                <span>إلغاء</span>
              </Button>
            )}

            {!isEditing && (
              <Button
                disabled={isPending}
                buttonType="button"
                onClick={() => setIsEditing((pre) => !pre)}
              >
                <span>
                  <FontAwesomeIcon icon={faPenToSquare} />
                </span>
                <span>تعديل</span>
              </Button>
            )}

            {isEditing && (
              <Button
                disabled={isPending}
                // buttonType={!isEditing ? "submit" : "button"}
                // onClick={() => setIsEditing((pre) => !pre)}
              >
                <span>
                  <FontAwesomeIcon icon={faPenToSquare} />
                </span>
                <span>حفظ</span>
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <Input
            name="name"
            id="name"
            label="الإسم"
            placeholder="الإسم"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={formState.error?.name?.errors[0]}
            disabled={isPending}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing
                ? ""
                : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
            }`}
          />

          <Input
            name="pilgrimsCount"
            id="pilgrimsCount"
            type="number"
            min={10}
            label="عدد الحجاج/المعتمرين"
            placeholder="عدد الحجاج/المعتمرين"
            autoComplete="pilgrimsCount"
            value={pilgrimsCount}
            onChange={(e) => setPilgrimsCount(e.target.value)}
            error={formState.error?.pilgrimsCount?.errors[0]}
            disabled={isPending}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing
                ? ""
                : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
            }`}
          />

          {!isEditing ? (
            <div>
              <span className="block mb-1 text-sm text-gray-700">الدولة</span>
              <span className="w-full ">{country?.label ?? "السعودية"}</span>
            </div>
          ) : (
            <CountryDropdownInput
              value={country || null}
              onChange={setCountry}
              disabled={isPending}
              error={formState.error?.country?.errors?.[0]}
            />
          )}

          <Input
            name="email"
            id="email"
            autoComplete="email"
            label="البريد الإلكتروني"
            placeholder="البريد الإلكتروني"
            value={user?.email}
            disabledNoStyle={true}
            classes={`font-medium px-[0px] py-[0px] border-[0px] cursor-text rounded-none`}
          />

          <Input
            name="phone"
            id="phone"
            label="رقم الهاتف"
            placeholder="رقم الهاتف"
            autoComplete="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={formState.error?.phone?.errors[0]}
            disabled={isPending}
            disabledNoStyle={!isEditing}
            classes={`font-medium ${
              isEditing
                ? ""
                : "px-[0px] py-[0px] border-[0px] cursor-text rounded-none"
            }`}
          />
        </div>
      </form>

      <div className="mb-8">
        <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-primary">معلومات الحساب</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">تاريخ الانضمام</span>
            <span className="font-medium">
              {isClient ? dateJoined : "جاري التحميل ..."}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-sm text-gray-500">حالة الحساب</span>
            <span
              className={`font-medium py-1 px-2 rounded-full w-fit ${
                user?.status === "approved"
                  ? "bg-green-100 text-green-600"
                  : user?.status === "pending"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {isClient
                ? user?.status === "approved"
                  ? "مفعل"
                  : user?.status === "pending"
                  ? "جاري المعاينة"
                  : "غير مفعل"
                : "جاري التحميل ..."}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-sm text-gray-500">آخر تعديل</span>
            <span className="font-medium">
              {isClient ? dateUpdated : "جاري التحميل ..."}
            </span>
          </div>
        </div>
      </div>

      <Modal
        // size="xl"
        isOpen={openModal}
        onClose={onCloseModal}
        customClasses="overflow-y-auto"
      >
        <Modal.Header>أدخل السجل التجاري للحملة</Modal.Header>
        <form action={onSubmit}>
          <Modal.Body className="p-4">
            <div className="space-y-4">
              <FilePicker
                documents={commercialRegistery}
                setDocuments={setCommercialRegistery}
                label="برجاء رفع تصريح من وزارة الحج"
                name="commercialRegistery"
                id="commercialRegistery"
                size={32}
                error={formState.error?.commercialRegistery?.errors?.[0] || ""}
              />

              {/* {formState?.error && (
                <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
                  {formState?.error?.message}
                </p>
              )} */}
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

              <Button disabled={isPending}>
                {/* <FontAwesomeIcon icon={faEdit} /> */}
                {isPending ? <Spinner /> : "تأكيد"}
              </Button>
            </div>
          </Modal.Footer>
        </form>
      </Modal>
    </div>
  );
}

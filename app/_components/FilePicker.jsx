"use client";

import { faFileArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

function FilePicker({
  size = 64,
  documents,
  setDocuments,
  error,
  label,
  extensions = {
    "image/*": [],
    "application/pdf": [],
    "application/msword": [],
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      [],
  },
  extensionsLabel,
  name,
  id,
}) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      setDocuments((pre) => [...pre, ...acceptedFiles]);
    },
    [setDocuments]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: extensions,
    multiple: true,
    maxFiles: 5 - documents.length,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        htmlFor="documents"
        className={`flex flex-col justify-center ${
          size > 45 ? "items-center" : "items-start"
        } p-6 w-full h-${size} border-2 border-primary-400 border-dashed rounded-lg cursor-pointer ${
          !isDragActive
            ? "bg-primary-100 hover:bg-primary-200"
            : "bg-primary-200"
        }`}
      >
        <input {...getInputProps()} id={id} name={name} />
        <div
          className={`flex gap-4 ${
            size > 45 && "flex-col"
          } justify-start items-center`}
        >
          <FontAwesomeIcon
            icon={faFileArrowUp}
            className="text-7xl text-primary-500"
          />
          <div className={`${size > 45 && "text-center"}`}>
            {isDragActive ? (
              <p className="text-green-600 text-lg">أفلت الملف</p>
            ) : (
              <>
                <p className="mb-1 text-sm text-primary-500">{label}</p>
                <p className="text-xs text-primary-500">
                  {extensionsLabel} (MAX. 5MB)
                </p>
                <p className="mt-2 ltr: max-w-50 text-sm text-primary-500 truncate">
                  {documents
                    ? `تم رفع ${
                        documents.length === 1
                          ? "ملف واحد"
                          : documents.length === 2
                          ? "ملفين"
                          : documents.length + " ملفات "
                      }`
                    : "لم يتم رفع أي مستندات أو صور"}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
      {documents.length > 0 && (
        <button
          onClick={() => {
            setDocuments([]);
          }}
          className="-mt-2 mx-auto p-2 rounded-full text-xs cursor-pointer hover:text-red-600 transition-colors duration-300"
        >
          حذف المستندات المرفوعة
        </button>
      )}
      {error && (
        <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
          {error}
        </p>
      )}
    </div>
  );
}

export default FilePicker;

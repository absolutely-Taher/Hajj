"use client";

import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "./Button";
import Modal from "./Modal";
import Avatar from "./Avatar";
import { useState } from "react";
import Link from "next/link";

function UserTableRaw({ user, index }) {
  // const keys = Object.keys(user); {, labels}

  // const [openDetails, setOpenDetails] = useState(false);

  // function onOpenDetails() {
  //   setOpenDetails(true);
  // }
  // function onCloseDetails() {
  //   setOpenDetails(false);
  // }

  return (
    <>
      <tr key={user.id}>
        <th scope="row">{index + 1}</th>
        <td>{user.name}</td>
        <td>{user.companyName}</td>
        <td>{user.phone}</td>
        <td>{user.dateJoined}</td>
        <td className="flex justify-center">
          <Link href={`/admin/users/${user.id}`}>
            <Button>
              <span>المزيد</span>
              <span className="text-sm">
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </span>
            </Button>
          </Link>
        </td>
      </tr>

      <>
        {/* <Modal isOpen={openDetails} onClose={onCloseDetails}>
        <Modal.Header>تفاصيل المستخدم</Modal.Header>

        <Modal.Body className="">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar classes="w-[96px]" />

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-gray-600 text-sm">{labels.name}:</h3>
                  <p>{user.name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="text-gray-600 text-sm">
                    {labels.companyName}:
                  </h3>
                  <p>{user.companyName}</p>
                </div>
              </div>
            </div>

            <p className="text-gray-600 border-r-4 border-primary-300 pr-3">
              {user.description}
            </p>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {/* {user.numberOfPeople && (
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-gray-600 text-[10px]">
                    {labels.numberOfPeople}:
                  </h3>
                  <p>{user.numberOfPeople}</p>
                </div>
              )}
              {user.rating && (
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-gray-600 text-[10px]">
                    {labels.rating}:
                  </h3>
                  <p>{user.rating}</p>
                </div>
              )}
              {user.location && (
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-gray-600 text-[10px]">
                    {labels.location}:
                  </h3>
                  <p>{user.location}</p>
                </div>
              )}
              <div className="flex flex-col gap-0.5">
                <h3 className="text-gray-600 text-[10px]">
                  {labels.dateJoined}:
                </h3>
                <p>{user.dateJoined}</p>
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-gray-600 text-[10px]">{labels.phone}:</h3>
                <p>{user.phone}</p>
              </div> */}

        {/*{keys.map((key, index) => {
                if (
                  key === "id" ||
                  key === "image" ||
                  key === "description" ||
                  key === "name" ||
                  key === "companyName"
                )
                  return null;

                return (
                  <div key={index} className="flex flex-col gap-0.5">
                    <h3 className="text-gray-600 text-[10px]">
                      {labels[key]}:
                    </h3>
                    <p>{user[key]}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <div className="flex justify-end">
            <Button onClick={onCloseDetails}>حسنا</Button>
          </div>
        </Modal.Footer>
      </Modal> */}
      </>
    </>
  );
}

export default UserTableRaw;

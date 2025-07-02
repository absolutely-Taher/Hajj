"use client";

import {
  faLocationDot,
  faMailBulk,
  faMapLocationDot,
  faPhone,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function AddressPicker({ addresses, addressID, setAddressID }) {
  return (
    <div className="flex flex-col gap-2">
      {addresses.map((address) => (
        <label key={address.id} className="custom-role-pick">
          <input
            type="radio"
            name="address"
            value={address.id}
            checked={addressID === address.id}
            onChange={() => setAddressID(address.id)}
            className="appearance-none absolute"
          />
          <span
            className={`flex gap-2 border border-gray-300 rounded-lg p-4 transition duration-200 cursor-pointer hover:bg-primary-100 ${
              addressID === address.id
                ? "bg-primary-100 border-primary-400"
                : ""
            }`}
          >
            <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
              <FontAwesomeIcon icon={faLocationDot} />
            </span>

            <div className="flex-1">
              <div className="flex flex-col mb-2">
                <h3 className="text-lg space-x-1 font-bold text-primary-700">
                  <FontAwesomeIcon icon={faUser} />
                  <span>
                    {address.first_name} {address.last_name}
                  </span>
                </h3>

                <div className="flex items-center gap-3">
                  <p className="flex items-center gap-1">
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="text-sm text-primary-500"
                    />
                    <span className="text-gray-600">
                      {address.phone_number}
                    </span>
                  </p>

                  <p className="flex items-center gap-1">
                    <FontAwesomeIcon
                      icon={faMailBulk}
                      className="text-sm text-primary-500"
                    />
                    <span className="text-gray-600">{address.postal_code}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 justify-between text-gray-600">
                <p className="flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-primary-500"
                  />
                  <span>
                    شارع: {address.state}, {address.city}
                  </span>
                </p>

                <p className="flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faMapLocationDot}
                    className="text-primary-500"
                  />
                  <span>
                    {address.district}, {address.street}
                  </span>
                </p>
              </div>
            </div>
          </span>
        </label>
      ))}
    </div>
  );
}

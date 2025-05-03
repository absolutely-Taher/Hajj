"use client";

import Image from "next/image";
import avatar from "../../public/default-user.svg";

function Avatar({ classes = "" }) {
  return (
    <Image
      alt="Logo of the app"
      src={avatar}
      // width={width}
      // height={height}
      // sizes="100vh"
      className={`max-w-full h-auto w-[32px] ${classes}`}
    />
  );
}

export default Avatar;

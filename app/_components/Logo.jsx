"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "../../public/logo.svg";

function Logo({ classes = "", onClick, url = "/" }) {
  // let width, height; { size = "md" }
  // switch (size) {
  //   case "sm":
  //     width = 64;
  //     height = 64;
  //     break;
  //   case "md":
  //     width = 128;
  //     height = 128;
  //     break;
  //   case "lg":
  //     width = 200;
  //     height = 200;
  //     break;
  //   default:
  //     width = 128;
  //     height = 128;
  // }

  return (
    <Link
      onClick={onClick}
      href={url}
      className="flex justify-center items-center"
    >
      <Image
        alt="Logo of the app"
        src={logo}
        // priority
        // width={width}
        // height={height}
        // sizes="100vh"
        className={`max-w-full h-auto w-[48px] ${classes}`}
      />
    </Link>
  );
}

export default Logo;

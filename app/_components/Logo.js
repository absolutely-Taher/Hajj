"use client";

import Image from "next/image";

function Logo({ size }) {
  return (
    <figure className="relative">
      <Image src="logo.svg" width={100} height={100} alt="شعار الموقع" />
    </figure>
  );
}

export default Logo;

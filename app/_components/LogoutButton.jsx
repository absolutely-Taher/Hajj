import { cloneElement } from "react";
import { useFormStatus } from "react-dom";

function LogoutButton({ children }) {
  const { pending } = useFormStatus();

  return cloneElement(children, { pending });
}

export default LogoutButton;

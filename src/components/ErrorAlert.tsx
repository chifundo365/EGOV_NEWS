import { FaExclamationTriangle } from "react-icons/fa";

export default function ErrorAlert({
  message = "Something went wrong. Please try again.",
}) {
  return (
    <div
      className="mt-3 alert alert-danger d-flex align-items-center justify-content-center text-center"
      role="alert"
    >
      <FaExclamationTriangle className="me-2" size={20} />
      <span>{message}</span>
    </div>
  );
}

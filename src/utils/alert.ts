import Swal from "sweetalert2";
import type { ErrorObject } from "../shared/entities/error";

export const fireAlertError = (error: ErrorObject) => {
  switch (error.status) {
    case 401:
      Swal.fire({
        title: "Session is expired, please reload or login again",
        icon: "error",
        showCloseButton: true,
        showDenyButton: true,
        confirmButtonText: "Ok",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = '/login';
        }
      });
      break;

    default:
      Swal.fire(error.message, "", "error");
      break;

  }
}

export const fireSuccessAlert = (message: string, html: string = "") => {
  Swal.fire(message, html, "success")
} 
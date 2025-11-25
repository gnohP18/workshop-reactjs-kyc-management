import { memo } from "react";
import { Link } from "react-router-dom";
import type { KycSubmission } from "../../../types";

const getStatusClasses = (status: KycSubmission["status"]): string => {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
    case "Pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
    case "Inactive":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
  }
};

interface KYCTableRowProps {
  item: KycSubmission;
}

const KYCTableRow = memo(({ item }: KYCTableRowProps) => {
  return (
    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
      {/* Cột Name (Link) */}
      <td className="p-4 text-base font-semibold whitespace-nowrap text-gray-900 dark:text-white">
        <Link
          to={`/clients/${item.id}/profile`}
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          {item.name}
        </Link>
      </td>

      {/* Cột Status (Badge) */}
      <td className="p-4 text-base font-normal whitespace-nowrap text-gray-900 dark:text-white">
        <span
          className={`inline-flex items-center rounded-full px-3 py-0.5 text-sm font-medium ${getStatusClasses(item.status)}`}
        >
          {item.status}
        </span>
      </td>

      {/* Cột Date */}
      <td className="p-4 text-base font-normal whitespace-nowrap text-gray-900 dark:text-white">
        {item.date}
      </td>

      {/* Cột Actions */}
      <td className="space-x-3 p-4 text-right whitespace-nowrap">
        <button
          onClick={() => console.log(`Approving ${item.name}`)}
          className="text-sm font-medium text-green-600 transition hover:text-green-800 dark:text-green-500 dark:hover:text-green-400"
        >
          Approve
        </button>

        <button
          onClick={() => console.log(`Rejecting ${item.name}`)}
          className="text-sm font-medium text-red-600 transition hover:text-red-800 dark:text-red-500 dark:hover:text-red-400"
        >
          Reject
        </button>
      </td>
    </tr>
  );
});

export default KYCTableRow;

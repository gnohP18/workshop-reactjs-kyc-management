// File: components/tables/user/UserTableRow.tsx

import { memo } from "react";
import { Link } from "react-router-dom";
import type { User } from "../../../types";

interface Props {
  user: User;
}

const UserTableRow = memo(({ user }: Props) => (
  <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
    <td className="flex items-center justify-center">
      <img src={user.image} className="h-10 w-10" />
    </td>
    <td className="p-4 text-base font-semibold">{`${user.firstName} ${user.maidenName} ${user.lastName}`}</td>
    <td className="p-4">{user.email}</td>
    <td className="p-4">{user.phone}</td>
    <td className="p-4">{user.role}</td>

    <td className="space-x-3 p-4 text-right">
      <Link
        to={`/clients/${user.id}/profile`}
        className="text-blue-600 hover:text-blue-800"
      >
        View
      </Link>
      <button className="text-red-600 hover:text-red-800">Delete</button>
    </td>
  </tr>
));

export default UserTableRow;

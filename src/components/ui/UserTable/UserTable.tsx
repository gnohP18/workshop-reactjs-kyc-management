// File: components/tables/user/UserTable.tsx

import { useCallback, useMemo, useState } from "react";
import type { User } from "../../../types";
import UserSearchBar from "./UserSearchBar";
import UserTableHeader from "./UserTableHeader";
import UserTableRow from "./UserTableRow";

type SortField = keyof User;
type SortOrder = "asc" | "desc";

interface UserTableProps {
  data: User[];
}

const UserTable = ({ data }: UserTableProps) => {
  const [sortConfig, setSortConfig] = useState<{
    field: SortField | null;
    order: SortOrder;
  }>({ field: null, order: "asc" });

  const [searchText, setSearchText] = useState("");

  // 1. Lọc
  const filteredData = useMemo(() => {
    if (!searchText) return data;
    const s = searchText.toLowerCase();

    return data.filter(
      (item) =>
        item.name.toLowerCase().includes(s) ||
        item.email.toLowerCase().includes(s) ||
        item.phone.toLowerCase().includes(s),
    );
  }, [searchText, data]);

  // 2. Sắp xếp
  const sortedData = useMemo(() => {
    if (!sortConfig.field) return filteredData;

    const sorted = [...filteredData];
    sorted.sort((a, b) => {
      const av = a[sortConfig.field!] as any;
      const bv = b[sortConfig.field!] as any;
      if (av < bv) return sortConfig.order === "asc" ? -1 : 1;
      if (av > bv) return sortConfig.order === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredData, sortConfig]);

  const handleSort = useCallback((field: SortField) => {
    setSortConfig((prev) => ({
      field,
      order: prev.field === field && prev.order === "asc" ? "desc" : "asc",
    }));
  }, []);

  return (
    <div className="flow-root">
      <UserSearchBar searchText={searchText} onSearchChange={setSearchText} />

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <UserTableHeader sortConfig={sortConfig} onSort={handleSort} />

          <tbody className="divide-y divide-gray-200 bg-white dark:bg-gray-800">
            {sortedData.length ? (
              sortedData.map((user) => (
                <UserTableRow key={user.id} user={user} />
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-4 text-center text-gray-500 dark:text-gray-400"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;

// File: components/tables/user/UserTableHeader.tsx

import { memo } from "react";
import type { User } from "../../../types";

type SortField = keyof User;
type SortOrder = "asc" | "desc";

interface UserTableHeaderProps {
  sortConfig: { field: SortField | null; order: SortOrder };
  onSort: (field: SortField) => void;
}

const getSortIcon = (
  field: SortField,
  config: UserTableHeaderProps["sortConfig"],
) => {
  if (config.field !== field) return "⇵";
  return config.order === "asc" ? "▲" : "▼";
};

const HeaderCell = memo(
  ({
    field,
    label,
    sortConfig,
    onSort,
  }: {
    field: SortField;
    label: string;
    sortConfig: any;
    onSort: (field: SortField) => void;
  }) => (
    <th
      scope="col"
      className="cursor-pointer p-4 text-left text-xs font-medium text-gray-500 uppercase hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-600"
      onClick={() => onSort(field)}
    >
      <div className="flex items-center">
        {label} {getSortIcon(field, sortConfig)}
      </div>
    </th>
  ),
);

const UserTableHeader = memo(({ sortConfig, onSort }: UserTableHeaderProps) => (
  <thead className="bg-gray-50 dark:bg-gray-700">
    <tr>
      <HeaderCell
        field="name"
        label="Name"
        sortConfig={sortConfig}
        onSort={onSort}
      />
      <HeaderCell
        field="email"
        label="Email"
        sortConfig={sortConfig}
        onSort={onSort}
      />
      <HeaderCell
        field="phone"
        label="Phone"
        sortConfig={sortConfig}
        onSort={onSort}
      />
      <HeaderCell
        field="role"
        label="Role"
        sortConfig={sortConfig}
        onSort={onSort}
      />

      <th className="p-4 text-right text-xs font-medium text-gray-500 uppercase">
        Actions
      </th>
    </tr>
  </thead>
));

export default UserTableHeader;

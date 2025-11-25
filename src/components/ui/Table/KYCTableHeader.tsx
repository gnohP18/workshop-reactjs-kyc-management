import { memo } from "react";
import type { SortField, SortOrder } from "../../../types";

interface KYCTableHeaderProps {
  sortConfig: { field: SortField | null; order: SortOrder };
  onSort: (field: SortField) => void;
}

const getSortIcon = (
  field: SortField,
  config: KYCTableHeaderProps["sortConfig"],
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
    sortConfig: KYCTableHeaderProps["sortConfig"];
    onSort: (field: SortField) => void;
  }) => (
    <th
      scope="col"
      className="cursor-pointer p-4 text-left text-xs font-medium text-gray-500 uppercase transition duration-150 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-600"
      onClick={() => onSort(field)}
    >
      <div className="flex items-center">
        {label} {getSortIcon(field, sortConfig)}
      </div>
    </th>
  ),
);
HeaderCell.displayName = "HeaderCell";

const KYCTableHeader = memo(({ sortConfig, onSort }: KYCTableHeaderProps) => {
  return (
    <thead className="bg-gray-50 dark:bg-gray-700">
      <tr>
        {/* Cột Name */}
        <HeaderCell
          field="name"
          label="Name"
          sortConfig={sortConfig}
          onSort={onSort}
        />

        {/* Cột Status */}
        <HeaderCell
          field="status"
          label="Status"
          sortConfig={sortConfig}
          onSort={onSort}
        />

        {/* Cột Date */}
        <HeaderCell
          field="date"
          label="Date"
          sortConfig={sortConfig}
          onSort={onSort}
        />

        {/* Cột Actions (Không Sắp xếp) */}
        <th
          scope="col"
          className="p-4 text-right text-xs font-medium text-gray-500 uppercase dark:text-gray-400"
        >
          Actions
        </th>
      </tr>
    </thead>
  );
});

export default KYCTableHeader;

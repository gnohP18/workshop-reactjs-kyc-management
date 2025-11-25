// File: components/tables/KYCTable.tsx (Component chính)

import { useCallback, useMemo, useState } from "react";

// Import các components đã tách
import type { KycSubmission } from "../../../types";
import KYCSearchBar from "./KYCSearchBar";
import KYCTableHeader from "./KYCTableHeader";
import KYCTableRow from "./KYCTableRow";

type SortField = keyof KycSubmission;
type SortOrder = "asc" | "desc";

interface KYCTableProps {
  data: KycSubmission[];
}

const KYCTable = (props: KYCTableProps) => {
  const [sortConfig, setSortConfig] = useState<{
    field: SortField | null;
    order: SortOrder;
  }>({
    field: null,
    order: "asc",
  });
  const [searchText, setSearchText] = useState("");

  // --- 1. Logic Lọc (Filtering) ---
  const filteredData = useMemo(() => {
    if (!searchText) return props.data;

    const lowerCaseSearch = searchText.toLowerCase();
    return props.data.filter(
      (item) =>
        item.name.toLowerCase().includes(lowerCaseSearch) ||
        item.status.toLowerCase().includes(lowerCaseSearch) ||
        item.date.includes(searchText),
    );
  }, [searchText, props.data]);

  // --- 2. Logic Sắp xếp (Sorting) ---
  const sortedData = useMemo(() => {
    if (!sortConfig.field) return filteredData as KycSubmission[];

    const sortableData = [...filteredData];
    sortableData.sort((a, b) => {
      const aValue = a[sortConfig.field!];
      const bValue = b[sortConfig.field!];

      if (aValue < bValue) {
        return sortConfig.order === "asc" ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.order === "asc" ? 1 : -1;
      }
      return 0;
    });
    return sortableData as KycSubmission[];
  }, [filteredData, sortConfig]);

  // Hàm xử lý click tiêu đề cột để sắp xếp
  const handleSort = useCallback((field: SortField) => {
    setSortConfig((currentConfig) => {
      const isAsc =
        currentConfig.field === field && currentConfig.order === "asc";
      return {
        field,
        order: isAsc ? "desc" : "asc",
      };
    });
  }, []);

  return (
    <div className="flow-root">
      {/* 1. Thanh Tìm kiếm */}
      <KYCSearchBar searchText={searchText} onSearchChange={setSearchText} />

      {/* 2. Bảng */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          {/* Header (Sorting Logic) */}
          <KYCTableHeader sortConfig={sortConfig} onSort={handleSort} />

          {/* Body */}
          <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
            {sortedData.length > 0 ? (
              sortedData.map((item) => (
                // Row (Status Badge, Actions Logic)
                <KYCTableRow key={item.id} item={item} />
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-center text-gray-500 dark:text-gray-400"
                >
                  No KYC submissions found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KYCTable;

import { memo } from "react";

interface KYCSearchBarProps {
  searchText: string;
  onSearchChange: (text: string) => void;
}

const KYCSearchBar = memo(
  ({ searchText, onSearchChange }: KYCSearchBarProps) => (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search by Name, Status, or Date..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring-blue-500 md:w-1/3 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
      />
    </div>
  ),
);

export default KYCSearchBar;

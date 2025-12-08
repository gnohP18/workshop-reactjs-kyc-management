// File: components/tables/user/UserSearchBar.tsx

interface Props {
  searchText: string;
  onSearchChange: (v: string) => void;
}

const UserSearchBar = ({ searchText, onSearchChange }: Props) => {
  return (
    <div className="mb-4">
      <input
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search users..."
        className="w-full rounded-md border p-3 dark:bg-gray-700 dark:text-white"
      />
    </div>
  );
};

export default UserSearchBar;

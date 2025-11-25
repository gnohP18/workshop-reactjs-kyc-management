import type { ReactNode } from "react";

interface ProfileWrapperProps {
  children: ReactNode;
  title: string;
  gridCols?: string;
}

const ProfileWrapper = (props: ProfileWrapperProps) => (
  <div className="flex flex-col rounded-xl border border-gray-100 bg-white p-4 shadow duration-300 hover:shadow-md dark:bg-gray-800">
    <span className="mb-3 text-xl font-bold text-blue-700 dark:text-blue-400">
      {props.title}
    </span>
    <div
      className={`grid ${props.gridCols || "grid-cols-1 sm:grid-cols-2"} gap-4 p-2`}
    >
      {props.children}
    </div>
  </div>
);

export default ProfileWrapper;

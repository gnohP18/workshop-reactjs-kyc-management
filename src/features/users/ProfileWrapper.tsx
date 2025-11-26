import { motion, type Variants } from "motion/react";
import type { HTMLAttributes, ReactNode } from "react";

interface ProfileWrapperProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  title: string;
  gridCols?: string;
  variants?: Variants;
}

const ProfileWrapper = (props: ProfileWrapperProps) => (
  <motion.div
    variants={props.variants}
    className="flex flex-col rounded-xl border border-gray-100 bg-white p-4 shadow duration-300 hover:shadow-md dark:bg-gray-800"
  >
    <span className="mb-3 text-xl font-bold text-blue-700 dark:text-blue-400">
      {props.title}
    </span>
    <div
      className={`grid ${props.gridCols || "grid-cols-1 sm:grid-cols-2"} gap-4 p-2`}
    >
      {props.children}
    </div>
  </motion.div>
);

export default ProfileWrapper;

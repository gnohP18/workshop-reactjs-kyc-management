import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import LoadingPanel from "../../components/common/LoadingPanel";
import KYCTable from "../../components/ui/Table/KYCTable";
import { CONTAINER_VARIANTS } from "../../shared/config/animation";
import type { KycSubmission } from "../../types";
import { UserService } from "../users/user.service";

const LIMIT = 5;

const ReviewPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<KycSubmission[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchList = async () => {
      setIsLoading(true);
      await UserService.getListUser({ limit: LIMIT, skip: (page - 1) * LIMIT })
        .then((res) => {
          setTotal(res.total);
          const users = res.users;
          setData(
            users.map((el) => {
              return {
                id: el.id,
                name: `${el.firstName} ${el.maidenName} ${el.lastName}`,
                status: "Active",
                date: "2024-11-25",
              } as KycSubmission;
            }),
          );
        })
        .finally(() => setIsLoading(false));
    };

    fetchList();
  }, [page]);

  const totalPages = Math.ceil(total / LIMIT);

  if (isLoading) {
    return <LoadingPanel />;
  }

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={CONTAINER_VARIANTS}
      className="h-full w-full"
    >
      <KYCTable data={data} />
      <div className="mt-4 flex w-full justify-center gap-3">
        <p className="text-cyan-700">
          Page {page}/{totalPages} - Total {total}
        </p>

        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className={`flex items-center justify-center rounded-lg border border-slate-300 p-3 ${
            page === 1 ? "cursor-not-allowed opacity-40" : ""
          }`}
        >
          <FaArrowLeft />
        </button>

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className={`flex items-center justify-center rounded-lg border border-slate-300 p-3 ${
            page === totalPages ? "cursor-not-allowed opacity-40" : ""
          }`}
        >
          <FaArrowRight />
        </button>
      </div>
    </motion.div>
  );
};

export default ReviewPage;

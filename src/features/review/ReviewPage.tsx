import KYCTable from "../../components/ui/Table/KycTable";
import type { KycSubmission } from "../../types";

const initialData: KycSubmission[] = [
  { id: 1, name: "John Doe", status: "Active", date: "2024-12-01" },
  { id: 2, name: "Jane Smith", status: "Pending", date: "2024-12-05" },
  { id: 3, name: "Michael Johnson", status: "Inactive", date: "2024-11-20" },
  { id: 4, name: "Alice Brown", status: "Pending", date: "2024-12-03" },
  { id: 5, name: "Robert Green", status: "Active", date: "2024-11-25" },
];

const ReviewPage = () => {
  return (
    <div>
      <KYCTable data={initialData} />
    </div>
  );
};

export default ReviewPage;

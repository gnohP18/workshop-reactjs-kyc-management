import { motion } from "motion/react";
import { useState } from "react";
import KYCSearchBar from "../../components/ui/Table/KYCSearchBar";
import { CONTAINER_VARIANTS } from "../../shared/config/animation";

const ClientList = () => {
  const [searchText, setSearchText] = useState("");

  return (
    <motion.div variants={CONTAINER_VARIANTS} className="flow-root">
      <KYCSearchBar searchText={searchText} onSearchChange={setSearchText} />
      ClientList
    </motion.div>
  );
};

export default ClientList;

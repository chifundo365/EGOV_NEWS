import React from "react";
import { FaFolderOpen } from "react-icons/fa";

interface NoDataFoundProps {
  message?: string;
}

const NoDataFound: React.FC<NoDataFoundProps> = ({ message = "No data found." }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <FaFolderOpen size={60} className="text-secondary mb-3" />
      <h5 className="text-muted">{message}</h5>
    </div>
  );
};

export default NoDataFound;

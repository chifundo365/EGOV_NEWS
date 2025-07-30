import { Link } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import NoDataFound from "./NoDataFound";
import { FiCheckSquare } from 'react-icons/fi';
import { useState } from "react";

type Council = {
  _id: string;
  name: string;
};

type props = {
  councils?: Council[];
  selectedCouncilId?: string | null;
  onSelectCouncil?: (councilId: string | null) => void;
};

export const CouncilListFilter = ({ councils, selectedCouncilId, onSelectCouncil }: props) => {
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false)
  return (
    <div className="bg-white border border-top-0 p-3">
      {councils?.length === 0 && (
        <NoDataFound message="NO Data Found... Can Not Apply a Filter Currently" />
      )}

      {councils && councils.length > 0 && visible && (
        <Link
          to="#"
          className="d-block p-3 w-100 text-white text-center text-decoration-none mb-3"
          style={{ background: isClicked ? "#101627ff" : "#41444bff" }}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (onSelectCouncil) onSelectCouncil(null);
            setIsClicked(!isClicked);
            setVisible(false);
          }}
        >
          View All <FiCheckSquare style={{ marginLeft: "5px" }} />
        </Link>
      )}
      

      {councils?.map((council) => (
        <Link
          key={council._id}
          to="#"
          className={`d-block w-100 text-white text-decoration-none mb-3 ${
            selectedCouncilId === council._id ? "bg-info" : ""
          }`}
          style={{ background: "#39569E" }}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (onSelectCouncil) onSelectCouncil(council._id);
            setVisible(true);
          }}
        >
          <div
            style={{ height: "100%" }}
            className="d-flex align-items-center justify-content-start"
          >
            <div
              style={{
                width: "65px",
                height: "100%",
                backgroundColor: "#34427e",
              }}
              className="d-flex align-items-center justify-content-center mr-4"
            >
              <FaTag
                color="white"
                size="20"
                style={{
                  height: "100%",
                  width: "auto",
                  fontSize: "24px",
                  padding: "20px",
                  margin: "0",
                }}
              />
            </div>

            <span className="font-weight-medium">{council.name}</span>
          </div>
        </Link>
      ))}
    </div>
  );
};


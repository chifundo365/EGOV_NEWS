import { Link } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import NoDataFound from "./NoDataFound";

type Council = {
  _id: string;
  name: string;
};

type props = {
  councils?: Council[];
  selectedCouncilId?: string | null;
  onSelectCouncil?: (councilId: string | null) => void;
};

const Councils = ({ councils, selectedCouncilId, onSelectCouncil }: props) => {
  return (
    <div className="bg-white border border-top-0 p-3">
      {councils?.length === 0 && (
        <NoDataFound message="Can Not Apply a Filter Currently" />
      )}
      {councils?.map((council) => (
        <Link
          key={council._id}
          to=""
          className={`d-block w-100 text-white text-decoration-none mb-3 ${
            selectedCouncilId === council._id ? "active" : ""
          }`}
          style={{ background: "#39569E" }}
          onClick={() => {
            if (onSelectCouncil) onSelectCouncil(council._id);
            console.log(council._id);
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

export default Councils;

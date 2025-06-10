import { Link } from "react-router-dom";
import { FaTag } from "react-icons/fa";

const Councils = () => {
  const councils = ["Nkhata Bay", "Kalonga", "Chitipa", "Rumphi", "Mzimba"];
  return (
    <div className="bg-white border border-top-0 p-3">
      {councils.map((council, index) =>
        <Link
          key={index}
          to=""
          className="d-block w-100 text-white text-decoration-none mb-3"
          style={{ background: "#39569E" }}
        >
          <div
            style={{ height: "100%" }}
            className="d-flex align-items-center justify-content-start"
          >
            <div
              style={{
                width: "65px",
                height: "100%",
                backgroundColor: "#34427e"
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
                  margin: "0"
                }}
              />
            </div>

            <span className="font-weight-medium">
              {council}
            </span>
          </div>
        </Link>
      )}
    </div>
  );
};

export default Councils;

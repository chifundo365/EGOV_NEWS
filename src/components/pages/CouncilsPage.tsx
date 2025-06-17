import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaCalendarAlt, FaArrowUp } from "react-icons/fa";
import { image_1 } from "../../assets/images"


type Council = {
  _id: string;
  name: string;
  description?: string;
  district: string;
  contactEmail: string;
  contactPhone: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
  _v: number;
}

const CouncilsPage: React.FC = () => {
  const [councils, setCouncils] = useState<Council[]>([])
  const [loading, setLoading] = useState(true)
  const [errorLoading, setErrorLoading] = useState(false)


  useEffect(() => {
    const fetchCouncils = async () => {
      
      try {
        const response = await axios.get('http://localhost:3000/api/councils/');
        if (!response.data || !response.data.data) {
          throw new Error("No data found");
        }
        setCouncils(response.data.data);
      } catch (err) {
        setErrorLoading(true);
        console.error("Error fetching councils:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCouncils();
  }, [])
  /*   {
      "_id": "684041b3cce436abe8bb51bd",
      "name": "Nkhatabay District Council",
      "description": "Nkhatabay's main council",
      "district": "Nkhatabay",
      "contactEmail": "info@nkhatabaycouncil.mw",
      "contactPhone": "+265999133555",
      "createdAt": "2025-06-04T12:53:07.268Z",
      "updatedAt": "2025-06-04T12:53:07.268Z",
      "__v": 0
    } 
 */

  if (loading) return <p className="mt-3 text-center text-black">Loading Councils...</p>
  if (errorLoading) return <p className=" mt-3  text-black text-center">Error loading councils. Please try again later.</p>

  return (
    <div className="container-fluid mt-3">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            {councils.map(council =>
              <div key={council._id} className="col-lg-12">
                <div className="row news-lg mx-0 mb-3">
                  <div className="col-md-6 h-100 px-0">
                    <img
                      className="img-fluid h-90"
                      src={!council.image? image_1 : council.image}
                      alt={council.name}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-md-6 d-flex flex-column border bg-white h-100 px-0">
                    <div className="mt-5 p-4">
                                <div className="mb-2
                      ">
                        <Link className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2" to={`/councils/${council._id}`}>View</Link>


                        <a className="text-body" href="">
                          <small>
                            <FaCalendarAlt className="mr-1" />
                            Created: {council.createdAt}
                          </small>
                        </a>
                      </div>
                      <a
                        className="h4 d-block mb-3 text-secondary text-uppercase font-weight-bold"
                        href={`council/${council._id}`}
                      >
                        {council.name}
                      </a>
                      {council.description &&
                        <p className="m-0">
                          {council.description}
                        </p>}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <a
        href="#"
        className="btn btn-primary btn-square back-to-top"
        style={{ display: "inline" }}
      >
        <FaArrowUp />
      </a>
    </div>
  );
};

export default CouncilsPage;

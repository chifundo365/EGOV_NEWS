//import React from 'react';
import { FaCalendarAlt, FaArrowUp } from "react-icons/fa";
import { image_2, image_1, image_6} from "../../assets/images";

interface Council {
  id: number;
  name: string;
  image: string;
  created: string;
  description: string;
}

const CouncilsPage: React.FC = () => {
  const councils: Council[] = [
    {
      id: 4,
      name: "Kalonga",
      image: image_1,
      created: "10-Jul-24",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal dist..."
    },
    {
      id: 3,
      name: "Chitipa",
      image: image_2,
      created: "10-Jul-24",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal dist..."
    },
    {
      id: 2,
      name: "Rumphi",
      image: image_6,
      created: "10-Jul-24",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal dist..."
    },
    {
      id: 1,
      name: "Mzimba",
      image: image_1,
      created: "10-Jul-24",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal dist..."
    }
  ];

  return (
    <div className="container-fluid mt-3">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            {councils.map(council =>
              <div key={council.id} className="col-lg-12">
                <div className="row news-lg mx-0 mb-3">
                  <div className="col-md-6 h-100 px-0">
                    <img
                      className="img-fluid h-90"
                      src={council.image}
                      alt={council.name}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-md-6 d-flex flex-column border bg-white h-100 px-0">
                    <div className="mt-5 p-4">
                                <div className="mb-2
                      ">
                        <a
                          className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2"
                          href={`council/${council.id}`}
                        >
                          view
                        </a>
                        <a className="text-body" href="">
                          <small>
                            <FaCalendarAlt className="mr-1" />
                            Created: {council.created}
                          </small>
                        </a>
                      </div>
                      <a
                        className="h4 d-block mb-3 text-secondary text-uppercase font-weight-bold"
                        href={`council/${council.id}`}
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

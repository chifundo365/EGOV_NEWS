import React, { useState, type ChangeEvent, FormEvent } from "react";
import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  qualifications: File[];
  linkedin: string;
  twitter: string;
  github: string;
  resumeCV: File | null;
  coverLetter: File | null;
}

export default function JobApplicationForm() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Application submitted successfully!");
  };
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    qualifications: [],
    linkedin: "",
    twitter: "",
    github: "",
    resumeCV: null,
    coverLetter: null
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target;
    if (files) {
      if (name === "qualifications") {
        setFormData(prev => ({
          ...prev,
          qualifications: [...prev.qualifications, ...Array.from(files)]
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: files[0]
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  return (
    <div className="container py-5" style={{ backgroundColor: "white" }}>
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <h2 className="text-center mb-2m-0 text-uppercase font-weight-bold" style={{ color: "#007bff" }}>
            Software Engineer Position
          </h2>
          <p className="text-center mb-4 text-muted">
            We are seeking a talented software engineer to join our team. Please
            fill out the form below and attach your resume/CV and cover letter.
          </p>
          <form onSubmit={handleSubmit} className="border p-4 shadow rounded">
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Current Address</label>
              <input
                type="text"
                className="form-control"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Academic/Professional Qualifications (PDF)
              </label>
              <input
                type="file"
                className="form-control"
                name="qualifications"
                accept="application/pdf"
                multiple
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Uploaded Qualifications</label>
              <ul className="list-group">
                {formData.qualifications.map((file, index) =>
                  <li
                    key={index}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {file.name}
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => {
                        setFormData(prev => ({
                          ...prev,
                          qualifications: prev.qualifications.filter(
                            (_, i) => i !== index
                          )
                        }));
                      }}
                    >
                      Remove
                    </button>
                  </li>
                )}
              </ul>
            </div>

            <div className="mb-3">
              <label className="form-label">Resume/CV (PDF)</label>
              <input
                type="file"
                className="form-control"
                name="resumeCV"
                accept="application/pdf"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Cover Letter (PDF)</label>
              <input
                type="file"
                className="form-control"
                name="coverLetter"
                accept="application/pdf"
                onChange={handleChange}
              />
            </div>

            <div className="row mb-3">
              <div className="col">
                <label className="form-label">
                  <FaLinkedin className="me-2 text-primary" />LinkedIn
                </label>
                <input
                  type="url"
                  className="form-control"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                />
              </div>
              <div className="col">
                <label className="form-label">
                  <FaTwitter className="me-2 text-info" />Twitter
                </label>
                <input
                  type="url"
                  className="form-control"
                  name="twitter"
                  value={formData.twitter}
                  onChange={handleChange}
                />
              </div>
              <div className="col">
                <label className="form-label">
                  <FaGithub className="me-2 text-dark" />GitHub
                </label>
                <input
                  type="url"
                  className="form-control"
                  name="github"
                  value={formData.github}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary btn-lg">
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

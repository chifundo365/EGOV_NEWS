const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
import axios from "axios";

const fetchData = async (endpoint: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/${endpoint}`);
    if (!response.data || !response.data.data) {
      throw new Error("No Data Found");
    }
    return response.data.data;
  } catch (error) {
    console.error("Error Fetchinga Data :", error);
    throw error;
  }
};

// Councils
export const getCouncils = async () => {
  return await fetchData("councils");
};

export const getCouncilById = async (councilId: string) => {
  return await fetchData(`councils/${councilId}`);
};

//Documents
// Documents
export const getDocuments = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          _id: "1a2b3c4d5e6f",
          title: "Annual Budget Report",
          description: "Detailed financial budget for the fiscal year.",
          fileUrl: "https://example.com/files/budget-report.pdf",
          fileType: "pdf",
          fileSize: 1048576,
          council: {
            _id: "council001",
            name: "Lilongwe City Council"
          },
          uploadedBy: {
            _id: "user001",
            userName: "Chifundo Biziweck",
            userEmail: "chifundo@example.com"
          },
          isPublic: true,
          createdAt: "2025-07-01T10:00:00.000Z",
          updatedAt: "2025-07-01T10:00:00.000Z",
          __v: 0
        },
        {
          _id: "2b3c4d5e6f7g",
          title: "Environmental Impact Assessment",
          description: "Assessment report for new road construction.",
          fileUrl: "https://example.com/files/environment-report.docx",
          fileType: "docx",
          fileSize: 2097152,
          council: {
            _id: "council002",
            name: "Blantyre City Council"
          },
          uploadedBy: {
            _id: "user002",
            userName: "Grace Phiri",
            userEmail: "grace@example.com"
          },
          isPublic: false,
          createdAt: "2025-07-05T15:30:00.000Z",
          updatedAt: "2025-07-06T08:45:00.000Z",
          __v: 0
        },
        {
          _id: "3c4d5e6f7g8h",
          title: "Water Sanitation Guidelines",
          description: "New guidelines on rural water sanitation projects.",
          fileUrl: "https://example.com/files/sanitation-guidelines.xlsx",
          fileType: "xlsx",
          fileSize: 524288,
          council: {
            _id: "council003",
            name: "Mzuzu City Council"
          },
          uploadedBy: {
            _id: "user003",
            userName: "John Banda",
            userEmail: "john@example.com"
          },
          isPublic: true,
          createdAt: "2025-06-20T09:15:00.000Z",
          updatedAt: "2025-06-21T12:00:00.000Z",
          __v: 0
        }
      ]);
    }, 5000); // Simulate network delay
  });
};


export const getDocumentsById = async (documentId: string) => {
  return await fetchData(`documents/${documentId}`);
};

//news / posts
export const getNews = async () => {
  return await fetchData("posts");
};

export const getNewsById = async (newsId: string) => {
  return await fetchData(`posts/${newsId}`);
};

// Vacancies
export const getVacancies = async () => {
  return await fetchData("jobs/public");
};

export const getVacancyById = async (vacancyId: string) => {
  return await fetchData(`jobs/public/${vacancyId}`);
};

// local services
export const getLocalServices = async () => {
  return await fetchData("services");
};


// forum posts
export const getForumPosts = async () => {
  return await fetchData("posts");
};
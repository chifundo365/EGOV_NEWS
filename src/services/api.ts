const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
import axios from "axios";

const fetchData = async (endpoint: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/${endpoint}`);
    console.log("FetchData");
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
export const getDocuments = async () => {
  return await fetchData("documents");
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
}
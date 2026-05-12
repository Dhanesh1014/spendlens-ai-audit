import API from "./axios";

export const createAudit = async (data) => {
  const response = await API.post(
    "/audits/create/",
    data
  );

  return response.data;
};

export const getAudits = async () => {
  const response = await API.get("/audits/");

  return response.data;
};
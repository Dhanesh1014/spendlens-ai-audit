import API from "./axios";

export const runAudit = async (data) => {

  const response = await API.post(
    "/audits/run/",
    data
  );

  return response.data;
};

export const getReport = async (reportId) => {

  const response = await API.get(
    `/audits/report/${reportId}/`
  );

  return response.data;
};

export const sendReportEmail = async (
  data
) => {

  const response = await API.post(
    "/audits/email-report/",
    data
  );

  return response.data;
};
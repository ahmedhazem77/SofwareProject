import api from "./api";

export async function getJobs(params = {}) {
  const { data } = await api.get("/jobs", { params });
  return data;
}

export async function getJobById(id) {
  const { data } = await api.get(`/jobs/${id}`);
  return data;
}

export async function toggleSaveJob(id) {
  const { data } = await api.post(`/jobs/${id}/save`);
  return data;
}

export async function getSavedJobs() {
  const { data } = await api.get("/jobs/saved");
  return data;
}

export async function getRecommendedJobs() {
  const { data } = await api.get("/jobs/recommended");
  return data;
}

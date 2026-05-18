const API_BASE_URL = "http://localhost:5000/api/v1";

export const extractSkillsFromProfile = async (bio) => {
  const response = await fetch(`${API_BASE_URL}/profile/extract-skills`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: bio,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to extract skills");
  }

  return data.skills || [];
};
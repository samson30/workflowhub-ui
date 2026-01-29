const API_URL = "http://localhost:5296/api";

export const api = {
  get: async (path: string) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}${path}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) throw new Error();
    return res.json();
  },

  post: async (path: string, body: any) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error();
    return res.json();
  }
};

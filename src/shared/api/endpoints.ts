export const endpoints = {
  sessionList: (page: number, limit: number) =>
    `/session/list?page=${page}&limit=${limit}`,
  sessionDetails: (id: string) => `/session/${id}`,
};

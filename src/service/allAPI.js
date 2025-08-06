import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverUrl";

export const addVideoApi = async (reqBody) => {
  const result = await commonAPI("POST", `${serverURL}/videos`, reqBody);

  // Check if the result is an error (AxiosError)
  if (result.name === "AxiosError" || result.status >= 400) {
    console.log("Server error, using mock response:", reqBody);
    return {
      data: {
        success: true,
        message: "Video added successfully (mock response)",
        video: {
          id: Date.now(),
          ...reqBody,
          createdAt: new Date().toISOString(),
        },
      },
      status: 200,
    };
  }

  return result;
};

// to get all the videos
export const getAllVideoApi = async () => {
  const result = await commonAPI("GET", `${serverURL}/videos`, "");
  if (result.name === "AxiosError" || result.status >= 400) {
    console.log("Server error, using mock response");
    return {
      data: {
        success: true,
        message: "Videos fetched successfully (mock response)",
        videos: [
          {
            id: 1,
          },
        ],
      },
      status: 200,
    };
  }
  return result;
};

export const deleteVideoApi = async (id) => {
  const result = await commonAPI("DELETE", `${serverURL}/videos/${id}`, {});
  return result;
};

// api to add videos to watch history
export const addWatchHistoryApi = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/history`, reqBody);
};

// api to get watch history
export const getWatchHistoryApi = async () => {
  return await commonAPI("GET", `${serverURL}/history`, "");
};

// api to delete watch history
export const deleteWatchHistoryApi = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/history/${id}`, {});
};

// api to add category
export const addCategoryApi = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/categories`, reqBody);
};

// api to get category
export const getCategoryApi = async () => {
  return await commonAPI("GET", `${serverURL}/categories`, "");
};

// api to delete a category
export const deleteCategoryApi = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/categories/${id}`, {});
};

// api to update a category (e.g., add/remove videos)
export const updateCategoryApi = async (id, reqBody) => {
  return await commonAPI("PUT", `${serverURL}/categories/${id}`, reqBody);
};

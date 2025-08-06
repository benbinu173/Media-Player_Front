import axios from "axios";

export const commonAPI = async (httprequest, url, reqBody) => {
  const reqConfig = {
    method: httprequest, //GET, POST, PUT, DELETE
    url: url, //server url
    data: reqBody, //body that is video details.
    headers: {
      "Content-Type": "application/json",
    },
  };
  return await axios(reqConfig)
    .then((result) => {
      return result;
    })
    .catch((err) => {
      return err;
    });
}; 

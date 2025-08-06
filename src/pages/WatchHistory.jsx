import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Delete } from "@mui/icons-material";
import { deleteWatchHistoryApi, getWatchHistoryApi } from "../service/allAPI";

function WatchHistory() {
  const [allHistoryVideo, setAllHistoryVideo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteStatus, setDeleteStatus] = useState([]);

  const handleDelete = async (id) => {
    const result = await deleteWatchHistoryApi(id);
    console.log(result);
    if (result.status >= 200 && result.status <= 300) {
      setDeleteStatus(result);
    }
  };

  const getAllVideos = async () => {
    try {
      setLoading(true);
    const result = await getWatchHistoryApi();
      console.log("Watch History API Result:", result);

      // Check if we have valid data
      const historyData = result.data?.history || result.data || [];
      setAllHistoryVideo(historyData);
    } catch (error) {
      console.error("Error fetching watch history:", error);
      setAllHistoryVideo([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllVideos();
  }, [deleteStatus]);

  // 404 Error Component
  const NotFoundError = () => (
    <div className="row">
      <div className="col-12">
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 40, 0.9) 100%)",
            border: "1px solid rgba(255, 193, 7, 0.2)",
            borderRadius: "16px",
            backdropFilter: "blur(10px)",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            minHeight: "400px",
          }}
          className="d-flex align-items-center justify-content-center"
        >
          <div className="text-center py-5">
            <div className="mb-4">
              <i
                className="bi bi-exclamation-triangle text-warning"
                style={{ fontSize: "4rem" }}
              ></i>
            </div>
            <h1 className="text-white fw-bold mb-3">404</h1>
            <h3 className="text-warning mb-3">No Watch History Found</h3>
            <p className="text-white-50 mb-4">
              You haven't watched any videos yet. Start exploring content to
              build your watch history!
            </p>
            <Link to="/" className="btn btn-warning btn-lg px-4 py-2">
              <i className="bi bi-house me-2"></i>
              Go to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  // Loading Component
  const LoadingSpinner = () => (
    <div className="row">
      <div className="col-12">
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 40, 0.9) 100%)",
            border: "1px solid rgba(255, 193, 7, 0.2)",
            borderRadius: "16px",
            backdropFilter: "blur(10px)",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            minHeight: "400px",
          }}
          className="d-flex align-items-center justify-content-center"
        >
          <div className="text-center">
            <div
              className="spinner-border text-warning"
              role="status"
              style={{ width: "3rem", height: "3rem" }}
            >
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-white mt-3">Loading watch history...</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Watch History Table Component
  const WatchHistoryTable = () => (
    <div className="row">
      <div className="col-12">
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 40, 0.9) 100%)",
            border: "1px solid rgba(255, 193, 7, 0.2)",
            borderRadius: "16px",
            backdropFilter: "blur(10px)",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          }}
        >
          <div className="table-responsive">
            <table className="table table-dark table-hover mb-0">
              <thead>
                <tr
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 193, 7, 0.05) 100%)",
                  }}
                >
                  <th className="border-0 px-4 py-3 text-warning fw-bold">#</th>
                  <th className="border-0 px-4 py-3 text-warning fw-bold">
                    Caption
                  </th>
                  <th className="border-0 px-4 py-3 text-warning fw-bold">
                    URL
                  </th>
                  <th className="border-0 px-4 py-3 text-warning fw-bold">
                    TimeStamp
                  </th>
                  <th className="border-0 px-4 py-3 text-warning fw-bold text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {allHistoryVideo.map((item, index) => (
                  <tr
                    key={item.id || index}
                    style={{
                      borderBottom: "1px solid rgba(255, 193, 7, 0.1)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.parentElement.style.background =
                        "rgba(255, 193, 7, 0.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.parentElement.style.background = "transparent";
                    }}
                  >
                    <td className="border-0 px-4 py-3 text-white fw-bold">
                      {index + 1}
                    </td>
                    <td className="border-0 px-4 py-3 text-white">
                      {item.caption || "Untitled"}
                    </td>
                    <td className="border-0 px-4 py-3">
                      <a
                        href={item.videoUrl || item.url}
                        className="text-warning text-decoration-none"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.videoUrl || item.url || "No URL"}
                      </a>
                    </td>
                    <td className="border-0 px-4 py-3 text-white-50">
                      {item.timeStamp || item.timestamp || "No timestamp"}
                    </td>
                    <td className="border-0 px-4 py-3 text-center">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="btn btn-outline-danger btn-sm"
                        style={{
                          borderRadius: "20px",
                          border: "1px solid rgba(220, 53, 69, 0.5)",
                          backdropFilter: "blur(10px)",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = "scale(1.1)";
                          e.target.style.boxShadow =
                            "0 4px 15px rgba(220, 53, 69, 0.3)";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = "scale(1)";
                          e.target.style.boxShadow = "none";
                        }}
                      >
                        <Delete style={{ fontSize: "1.1rem" }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container-fluid py-4">
      {/* Professional Header */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <div className="me-3">
                <div
                  className="bg-warning rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: "50px", height: "50px" }}
                >
                  <i
                    className="bi bi-clock-history text-dark"
                    style={{ fontSize: "1.5rem" }}
                  ></i>
                </div>
              </div>
              <div>
                <h2 className="text-white fw-bold mb-1">Watch History</h2>
                <p className="text-white-50 mb-0">
                  Track your viewing activity
                </p>
              </div>
            </div>
            <Link to="/" className="text-decoration-none">
              <div
                className="bg-warning rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "50px",
                  height: "50px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.1)";
                  e.target.style.boxShadow =
                    "0 4px 15px rgba(255, 193, 7, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "none";
                }}
              >
                <i
                  className="bi bi-house text-dark"
                  style={{ fontSize: "1.5rem" }}
                ></i>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Conditional Rendering */}
      {loading ? (
        <LoadingSpinner />
      ) : allHistoryVideo && allHistoryVideo.length > 0 ? (
        <WatchHistoryTable />
      ) : (
        <NotFoundError />
      )}
    </div>
  );
}

export default WatchHistory;

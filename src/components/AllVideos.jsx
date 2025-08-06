import React, { useEffect, useState } from "react";
import GlareHover from "./GlareHover";
import ShapeBlur from "./ShapeBlur";
import { addWatchHistoryApi, deleteVideoApi, getAllVideoApi } from "../service/allAPI";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useDrag } from 'react-dnd';

function AllVideos({ addStatus 	}) {
  const [allVideos, setAllVideos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);


  const getAllVideos = async () => {
    const result = await getAllVideoApi();
    console.log("API Result:", result);
    // Check if videos are in result.data.videos or result.data
    const videos = result.data?.videos || result.data || [];
    console.log("Videos to display:", videos);
    setAllVideos(videos);
  };
  console.log(allVideos);
  useEffect(() => {
    getAllVideos();
  }, [addStatus]);

  // Fetch videos on component mount
  useEffect(() => {
    getAllVideos();
  }, []);

  const handleDeleteItem = async(id) => {
    console.log("Deleting item with ID:", id);
    try {
      const result = await deleteVideoApi(id);
      console.log("Delete result:", result);
      
      // Refresh the video list after successful deletion
      if (result.status === 200 || result.data?.success) {
        getAllVideos(); // Refresh the list
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleVideoClick = async(video) => {
    console.log("Selected video:", video);
    console.log("Video URL:", video.videoUrl);
    setSelectedVideo(video);
    setShowModal(true);
    let caption = video.caption;
    let videoUrl = video.videoUrl;
    const time  = new Date().toLocaleString();
    console.log(time);
    const timeStamp = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(time));
    console.log(timeStamp);
    const reqBody = {
      caption,
      videoUrl,
      timeStamp
    }
    
    const result = await addWatchHistoryApi(reqBody)
    console.log(result);
    
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedVideo(null);
  };

  // Function to ensure YouTube URL is in embed format
  const getEmbedUrl = (url) => {
    if (!url) return null;

    // If it's already an embed URL, return as is
    if (url.includes("youtube.com/embed/")) {
      return url;
    }

    // Extract video ID from various YouTube URL formats
    const patterns = [
      /(?:youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) {
        return `https://www.youtube.com/embed/${match[1]}`;
      }
    }

    return url; // Return original if no pattern matches
  };

  const DraggableGlareHover = ({ video, onDelete }) => {
    const [{ isDragging }, drag] = useDrag({
      type: 'VIDEO',
      item: { ...video },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    });
    return (
      <div ref={drag} style={{ opacity: isDragging ? 0.5 : 1, cursor: 'grab' }}>
        <GlareHover
          glareColor="#ffffff"
          glareOpacity={0.6}
          glareAngle={-30}
          glareSize={300}
          transitionDuration={800}
          playOnce={false}
          title={video.caption}
          imageUrl={video.thumbnailUrl}
          onDelete={onDelete}
        />
      </div>
    );
  };

  return (
    <div className="container-fluid py-4">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="text-white fw-bold mb-2">
                <i className="bi bi-collection-play me-3 text-warning"></i>
                Content Gallery
              </h1>
              <p className="text-white-50 mb-0">
                Browse and manage your content library
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content or Empty State */}
      {allVideos && allVideos.length > 0 ? (
        // Show content when videos exist
        <div className="row">
          {allVideos.map((video, index) => (
            <div key={video.id || index} className="col-md-4 col-lg-3 mb-4">
              <div
                onClick={() => handleVideoClick(video)}
                style={{ cursor: "pointer" }}
              >
                <DraggableGlareHover video={video} onDelete={() => handleDeleteItem(video?.id)} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Show empty state with ShapeBlur
        <div className="row">
          <div className="col-12">
            <div
              style={{
                position: "relative",
                height: "500px",
                overflow: "hidden",
              }}
            >
              <ShapeBlur
                variation={0}
                pixelRatioProp={window.devicePixelRatio || 1}
                shapeSize={2.0}
                roundness={1.1}
                borderSize={0.045}
                circleSize={0.5}
                circleEdge={1}
              />
              {/* Text overlay on ShapeBlur */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center",
                  zIndex: 10,
                  color: "white",
                  textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
                  padding: "40px",
                  margin: "20px",
                  maxWidth: "80%",
                  minWidth: "300px",
                }}
              >
                <div className="mb-4">
                  <h2 className="fw-bold mb-3">No Content Available</h2>
                  <p className="lead mb-4">
                    Your content gallery is empty. Start by adding some amazing
                    content!
                  </p>
                  <button
                    className="btn btn-warning btn-lg px-4 py-2"
                    style={{
                      borderRadius: "25px",
                      boxShadow: "0 4px 15px rgba(255, 193, 7, 0.3)",
                    }}
                    onClick={() => console.log("Add content clicked")} // For demo purposes
                  >
                    <i className="bi bi-plus-circle me-2"></i>
                    Add Your First Content
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Content Button - only show when there's content */}
      {allVideos && allVideos.length > 0 && (
        <div className="row mt-4">
          <div className="col-12 text-center"></div>
        </div>
      )}

      {/* Video Modal */}
      <Modal
        show={showModal}
        onHide={handleCloseModal}
        size="lg"
        centered
        style={{
          backdropFilter: "blur(15px)",
        }}
      >
        <Modal.Header
          closeButton
          style={{
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(20, 20, 40, 0.95) 100%)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(15px)",
            borderRadius: "15px 15px 0 0",
          }}
        >
          <Modal.Title className="text-white fw-bold">
            {selectedVideo?.caption || "Video Player"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body
          style={{
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 40, 0.85) 100%)",
            backdropFilter: "blur(15px)",
            padding: "2rem",
          }}
        >
          {selectedVideo && (
            <div className="text-center">
              <div className="mb-3">
                <small className="text-white-50">
                  Original: {selectedVideo.videoUrl}
                  <br />
                  Embed: {getEmbedUrl(selectedVideo.videoUrl)}
                </small>
              </div>
              <div className="ratio ratio-16x9">
                {selectedVideo.videoUrl ? (
                  <iframe
                    src={getEmbedUrl(selectedVideo.videoUrl)}
                    title={selectedVideo.caption}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      borderRadius: "10px",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                    }}
                  ></iframe>
                ) : (
                  <div className="d-flex align-items-center justify-content-center h-100 bg-dark rounded">
                    <div className="text-white text-center">
                      <i className="bi bi-exclamation-triangle fs-1 text-warning mb-3"></i>
                      <h5>Video URL Not Available</h5>
                      <p className="text-white-50">
                        The video URL is missing or invalid.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              {selectedVideo.description && (
                <div className="mt-3 text-white-50">
                  <p>{selectedVideo.description}</p>
                </div>
              )}
            </div>
          )}
        </Modal.Body>

        <Modal.Footer
          style={{
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(20, 20, 40, 0.95) 100%)",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(15px)",
            borderRadius: "0 0 15px 15px",
          }}
        >
          <Button
            variant="outline-light"
            onClick={handleCloseModal}
            style={{
              border: "1px solid rgba(255, 255, 255, 0.3)",
              backdropFilter: "blur(10px)",
              borderRadius: "8px",
            }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AllVideos;

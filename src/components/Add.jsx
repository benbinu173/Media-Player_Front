import React, { useRef, useState } from "react";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import VariableProximity from "./VariableProximity";
import "./VariableProximity.css";
import Button from "react-bootstrap/Button";
import TheatersIcon from "@mui/icons-material/Theaters";
import Modal from "react-bootstrap/Modal";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { addVideoApi } from "../service/allAPI";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Add({ setAddStatus }) {
  const containerRef = useRef(null);
  const [show, setShow] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    caption: "",
    thumbnailUrl: "",
    videoUrl: "",
    category: "",
    description: "",
  });
  const [isUploading, setIsUploading] = useState(false);

  const handleClose = () => {
    setShow(false);
    setCurrentStep(1);
    setFormData({
      caption: "",
      thumbnailUrl: "",
      videoUrl: "",
      category: "",
      description: "",
    });
  };

  const handleShow = () => setShow(true);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUpload = async () => {
    const { caption, category, thumbnailUrl, videoUrl, description } = formData;
    console.log(caption, category, thumbnailUrl, videoUrl, description);

    if (!caption || !category || !thumbnailUrl || !videoUrl) {
      toast.error("Please fill all the required fields", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return;
    } else {
      // Function to extract YouTube video ID from various URL formats
      const extractYouTubeVideoId = (url) => {
        const patterns = [
          /(?:youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/)([^&\n?#]+)/,
          /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
        ];

        for (const pattern of patterns) {
          const match = url.match(pattern);
          if (match) {
            return match[1];
          }
        }
        return null;
      };

      const videoId = extractYouTubeVideoId(videoUrl);

      if (videoId) {
        let link = `https://www.youtube.com/embed/${videoId}`;
        console.log("Converted URL:", link);

        setIsUploading(true);

        try {
          const result = await addVideoApi({ ...formData, videoUrl: link });
          console.log("API Response:", result);

          if (result.status === 201 || result.data?.success) {
            toast.success("Video uploaded successfully!", {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "dark",
            });

            handleClose();
            setAddStatus(result);
            // Reset form data
            setFormData({
              caption: "",
              category: "",
              thumbnailUrl: "",
              videoUrl: "",
              description: "",
            });
          } else {
            toast.error("Upload failed. Please try again.", {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "dark",
            });
          }
        } catch (error) {
          console.error("Upload error:", error);
          toast.error("Upload failed. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
        } finally {
          setIsUploading(false);
        }
      } else {
        toast.error("Please enter a valid YouTube video URL", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        return;
      }
    }
  };

  const steps = [
    { id: 1, title: "Basic Info", icon: "📝" },
    { id: 2, title: "Media Details", icon: "🎬" },
    { id: 3, title: "Review & Upload", icon: "✅" },
  ];

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <button
        className="btn d-flex align-items-center gap-3 px-4 py-3 rounded-4"
        style={{
          background:
            "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(10px)",
          color: "white",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "translateY(-2px)";
          e.target.style.boxShadow = "0 8px 25px rgba(102, 126, 234, 0.3)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "none";
        }}
        onClick={handleShow}
      >
        <FileUploadIcon
          sx={{
            fontSize: 24,
            color: "#FFD700",
            transition: "transform 0.3s ease",
          }}
        />
        <div ref={containerRef} style={{ position: "relative" }}>
          <VariableProximity
            label={"UPLOAD NEW VIDEO"}
            className={"variable-proximity-demo"}
            fromFontVariationSettings="'wght' 400, 'opsz' 9"
            toFontVariationSettings="'wght' 1000, 'opsz' 40"
            containerRef={containerRef}
            radius={100}
            falloff="linear"
          />
        </div>
      </button>

      <Modal
        show={show}
        onHide={handleClose}
        size="lg"
        centered
        style={{
          backdropFilter: "blur(15px)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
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
            <Modal.Title className="d-flex align-items-center gap-3">
              <div className="position-relative">
                <TheatersIcon sx={{ color: "#FFD700", fontSize: 32 }} />
                <div className="position-absolute top-0 start-100 translate-middle">
                  <div
                    className="bg-warning rounded-circle"
                    style={{ width: "8px", height: "8px" }}
                  ></div>
                </div>
              </div>
              <div>
                <span className="text-white fw-bold fs-4">
                  Upload New Video
                </span>
                <div className="text-white-50 small">
                  Add your content to the media library
                </div>
              </div>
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
            {/* Progress Steps */}
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                {steps.map((step, index) => (
                  <div key={step.id} className="d-flex align-items-center">
                    <div
                      className={`rounded-circle d-flex align-items-center justify-content-center ${
                        currentStep >= step.id ? "bg-warning" : "bg-secondary"
                      }`}
                      style={{ width: "40px", height: "40px" }}
                    >
                      <span className="text-dark fw-bold">{step.icon}</span>
                    </div>
                    <span
                      className={`ms-2 fw-semibold ${
                        currentStep >= step.id ? "text-white" : "text-white-50"
                      }`}
                    >
                      {step.title}
                    </span>
                    {index < steps.length - 1 && (
                      <div
                        className={`mx-3`}
                        style={{
                          width: "30px",
                          height: "2px",
                          background:
                            currentStep > step.id
                              ? "#FFD700"
                              : "rgba(255,255,255,0.3)",
                        }}
                      ></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-4">
                    <h6 className="text-white fw-bold mb-3">
                      <i className="bi bi-info-circle me-2 text-info"></i>
                      Basic Information
                    </h6>
                    <p className="text-white-50 mb-4">
                      Start by providing the essential details about your video
                      content.
                    </p>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-white fw-semibold mb-2">
                      <i className="bi bi-camera-video me-2 text-warning"></i>
                      Video Caption *
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter a compelling caption for your video"
                      value={formData.caption}
                      onChange={(e) =>
                        handleInputChange("caption", e.target.value)
                      }
                      style={{
                        background: "rgba(0, 0, 0, 0.7)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        color: "white",
                        backdropFilter: "blur(10px)",
                        borderRadius: "10px",
                      }}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-white fw-semibold mb-2">
                      <i className="bi bi-tags me-2 text-primary"></i>
                      Category *
                    </label>
                    <select
                      className="form-select form-select-lg"
                      value={formData.category}
                      onChange={(e) =>
                        handleInputChange("category", e.target.value)
                      }
                      style={{
                        background: "rgba(0, 0, 0, 0.7)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        color: "white",
                        backdropFilter: "blur(10px)",
                        borderRadius: "10px",
                      }}
                    >
                      <option value="">Select a category</option>
                      <option value="music">🎵 Music</option>
                      <option value="movies">🎬 Movies</option>
                      <option value="tutorials">📚 Tutorials</option>
                      <option value="gaming">🎮 Gaming</option>
                      <option value="news">📰 News</option>
                      <option value="sports">⚽ Sports</option>
                      <option value="comedy">😂 Comedy</option>
                      <option value="education">🎓 Education</option>
                    </select>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-4">
                    <h6 className="text-white fw-bold mb-3">
                      <i className="bi bi-film me-2 text-success"></i>
                      Media Details
                    </h6>
                    <p className="text-white-50 mb-4">
                      Provide the media URLs and additional information.
                    </p>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-white fw-semibold mb-2">
                      <i className="bi bi-image me-2 text-info"></i>
                      Thumbnail Image URL *
                    </label>
                    <input
                      type="url"
                      className="form-control form-control-lg"
                      placeholder="https://example.com/thumbnail.jpg"
                      value={formData.thumbnailUrl}
                      onChange={(e) =>
                        handleInputChange("thumbnailUrl", e.target.value)
                      }
                      style={{
                        background: "rgba(0, 0, 0, 0.7)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        color: "white",
                        backdropFilter: "blur(10px)",
                        borderRadius: "10px",
                      }}
                    />
                    <div className="form-text text-white-50">
                      <i className="bi bi-info-circle me-1"></i>
                      Recommended size: 1280x720 pixels
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-white fw-semibold mb-2">
                      <i className="bi bi-link-45deg me-2 text-success"></i>
                      Video URL *
                    </label>
                    <input
                      type="url"
                      className="form-control form-control-lg"
                      placeholder="https://example.com/video.mp4"
                      value={formData.videoUrl}
                      onChange={(e) =>
                        handleInputChange("videoUrl", e.target.value)
                      }
                      style={{
                        background: "rgba(0, 0, 0, 0.7)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        color: "white",
                        backdropFilter: "blur(10px)",
                        borderRadius: "10px",
                      }}
                    />
                    <div className="form-text text-white-50">
                      <i className="bi bi-info-circle me-1"></i>
                      Supports MP4, WebM, and streaming URLs
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-white fw-semibold mb-2">
                      <i className="bi bi-card-text me-2 text-warning"></i>
                      Description
                    </label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Add a detailed description of your video content..."
                      value={formData.description}
                      onChange={(e) =>
                        handleInputChange("description", e.target.value)
                      }
                      style={{
                        background: "rgba(0, 0, 0, 0.7)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        color: "white",
                        backdropFilter: "blur(10px)",
                        borderRadius: "10px",
                        resize: "none",
                      }}
                    />
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-4">
                    <h6 className="text-white fw-bold mb-3">
                      <i className="bi bi-check-circle me-2 text-success"></i>
                      Review & Upload
                    </h6>
                    <p className="text-white-50 mb-4">
                      Review your information before uploading to the media
                      library.
                    </p>
                  </div>

                  <div className="bg-dark bg-opacity-50 rounded-3 p-4 mb-4">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <div className="text-white-50 small">Caption</div>
                        <div className="text-white fw-semibold">
                          {formData.caption || "Not provided"}
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <div className="text-white-50 small">Category</div>
                        <div className="text-white fw-semibold">
                          {formData.category || "Not selected"}
                        </div>
                      </div>
                      <div className="col-12 mb-3">
                        <div className="text-white-50 small">Video URL</div>
                        <div className="text-white fw-semibold text-break">
                          {formData.videoUrl || "Not provided"}
                        </div>
                      </div>
                      {formData.description && (
                        <div className="col-12">
                          <div className="text-white-50 small">Description</div>
                          <div className="text-white">
                            {formData.description}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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
            <div className="d-flex justify-content-between w-100">
              <Button
                variant="outline-light"
                onClick={
                  currentStep === 1
                    ? handleClose
                    : () => setCurrentStep(currentStep - 1)
                }
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "8px",
                }}
              >
                {currentStep === 1 ? "Cancel" : "Previous"}
              </Button>

              <div className="d-flex gap-2">
                {currentStep < 3 && (
                  <Button
                    variant="outline-warning"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={!formData.caption || !formData.category}
                    style={{
                      border: "1px solid rgba(255, 193, 7, 0.5)",
                      backdropFilter: "blur(10px)",
                      borderRadius: "8px",
                    }}
                  >
                    Next Step
                    <i className="bi bi-arrow-right ms-2"></i>
                  </Button>
                )}

                {currentStep === 3 && (
                  <Button
                    variant="primary"
                    onClick={handleUpload}
                    disabled={isUploading || !formData.videoUrl}
                    style={{
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none",
                      boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                      borderRadius: "8px",
                    }}
                  >
                    {isUploading ? (
                      <>
                        <div
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        >
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-cloud-upload me-2"></i>
                        Upload Video
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </Modal.Footer>
        </motion.div>
      </Modal>
    </div>
  );
}

export default Add;

import { Delete } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { addCategoryApi, deleteCategoryApi, getCategoryApi, updateCategoryApi } from "../service/allAPI";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GlareHover from "./GlareHover";
import Button from "@mui/material/Button";
import { useDrop } from 'react-dnd';

function Categories() {
  const [showModal, setShowModal] = useState(false);
  const [allCategory, setAllCategory] = useState([]);
  const [loading, setLoading] = useState(true);
  const[deleteStatus , setDeleteStatus] = useState([])
  const [formData, setFormData] = useState({
    categoryName: "",
    description: "",
    color: "#ffc107",
    icon: "bi-collection-play",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draggedVideo, setDraggedVideo] = useState(null);

  const handleClose = () => {
    setShowModal(false);
    setFormData({
      categoryName: "",
      description: "",
      color: "#ffc107",
      icon: "bi-collection-play",
    });
  };

  const handleShow = () => setShowModal(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const reqBody = {
      categoryName: formData.categoryName,
      AllVideos: [],
    };
    
    try {
      const result = await addCategoryApi(reqBody);
      console.log(result);

      if (result.status >= 200 && result.status <= 300) {
        toast.success("Category added successfully!", {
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
        getCategory(); // Refresh the category list
      } else {
        toast.error("Failed to add category. Please try again.", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
      }
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error("Failed to add category. Please try again.", {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategory = async () => {
    try {
      setLoading(true);
      const result = await getCategoryApi();
      console.log("Category API Result:", result);
      
      // Check if we have valid data
      const categoryData = result.data?.categories || result.data || [];
      setAllCategory(categoryData);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setAllCategory([]);
      toast.error("Failed to load categories. Please refresh the page.", {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      const result = await deleteCategoryApi(id);
      console.log(result);
      
      if (result.status >= 200 && result.status <= 300) {
        toast.success("Category deleted successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        setDeleteStatus(result);
      } else {
        toast.error("Failed to delete category. Please try again.", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Failed to delete category. Please try again.", {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  // Drag and Drop Handlers
  const handleDragStart = (e, video, sourceCategoryId) => {
    setDraggedVideo({ ...video, sourceCategoryId });
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = async (e, targetCategoryId) => {
    e.preventDefault();
    if (!draggedVideo || draggedVideo.sourceCategoryId === targetCategoryId) return;

    // Update categories in state
    const updatedCategories = allCategory.map(category => {
      if (category.id === draggedVideo.sourceCategoryId) {
        // Remove from source
        return { ...category, AllVideos: category.AllVideos.filter(v => v.id !== draggedVideo.id) };
      } else if (category.id === targetCategoryId) {
        // Add to target
        return { ...category, AllVideos: [...(category.AllVideos || []), draggedVideo] };
      }
      return category;
    });
    setAllCategory(updatedCategories);

    // Optionally: Call backend API to persist the change
    // await updateVideoCategoryApi(draggedVideo.id, targetCategoryId);

    setDraggedVideo(null);
    toast.success("Video moved successfully!", { position: "top-right", theme: "dark" });
  };

  const handleDragEnd = () => setDraggedVideo(null);

  // Refactored handleDropFromAllVideos
  const handleDropFromAllVideos = async (video, targetCategoryId) => {
    // Check if video already exists in the category BEFORE updating state
    const targetCategory = allCategory.find(cat => cat.id === targetCategoryId);
    if (targetCategory && targetCategory.AllVideos?.some(v => v.id === video.id)) {
      toast.error("Video already exists in this category!", { position: "top-right", theme: "dark" });
      return;
    }
    // Update state
    setAllCategory(prevCategories => {
      return prevCategories.map(category => {
        if (category.id === targetCategoryId) {
          return { ...category, AllVideos: [...(category.AllVideos || []), video] };
        }
        return category;
      });
    });
    // Persist to backend and show toast
    const updatedCategory = {
      ...targetCategory,
      AllVideos: [...(targetCategory.AllVideos || []), video]
    };
    updateCategoryApi(targetCategoryId, updatedCategory)
      .then(() => {
        toast.success("Video added to category!", { position: "top-right", theme: "dark" });
      })
      .catch(() => {
        toast.error("Failed to update category on server", { position: "top-right", theme: "dark" });
      });
  };

  // Refactored handleDeleteItem
  const handleDeleteItem = (videoId, categoryId) => {
    // Find the category and remove the video
    const targetCategory = allCategory.find(cat => cat.id === categoryId);
    if (!targetCategory) return;
    const updatedVideos = (targetCategory.AllVideos || []).filter(v => v.id !== videoId);
    setAllCategory(prevCategories => {
      return prevCategories.map(category => {
        if (category.id === categoryId) {
          return { ...category, AllVideos: updatedVideos };
        }
        return category;
      });
    });
    // Persist to backend and show toast
    const updatedCategory = { ...targetCategory, AllVideos: updatedVideos };
    updateCategoryApi(categoryId, updatedCategory)
      .then(() => {
        toast.success("Video deleted from category!", { position: "top-right", theme: "dark" });
      })
      .catch(() => {
        toast.error("Failed to update category on server", { position: "top-right", theme: "dark" });
      });
  };

  useEffect(() => {
    getCategory();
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
            minHeight: "500px",
          }}
          className="d-flex align-items-center justify-content-center"
        >
          <div className="text-center py-5">
            <div className="mb-4">
              <i
                className="bi bi-collection-x text-warning"
                style={{ fontSize: "4rem" }}
              ></i>
            </div>
            <h1 className="text-white fw-bold mb-3">404</h1>
            <h3 className="text-warning mb-3">No Categories Found</h3>
            <p className="text-white-50 mb-4">
              You haven't created any categories yet. Start organizing your content by creating your first category!
            </p>
            <button
              className="btn btn-warning btn-lg px-4 py-2"
              onClick={handleShow}
              style={{
                borderRadius: "25px",
                boxShadow: "0 4px 15px rgba(255, 193, 7, 0.3)",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(255, 193, 7, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 15px rgba(255, 193, 7, 0.3)";
              }}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Create Your First Category
            </button>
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
            <p className="text-white mt-3">Loading categories...</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Categories List Component
  const CategoriesList = () => (
    <div className="row">
      {allCategory.map((category, index) => (
        <div key={category.id || index} className="col-12 mb-4">
          <div
            className="mt-4"
            style={{
              background:
                "linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 40, 0.9) 100%)",
              border: "1px solid rgba(255, 193, 7, 0.2)",
              borderRadius: "16px",
              backdropFilter: "blur(10px)",
              transition: "all 0.3s ease",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            {/* Category Header */}
            <div
              className="p-4"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 193, 7, 0.05) 100%)",
                borderBottom: "1px solid rgba(255, 193, 7, 0.2)",
              }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  <div className="me-3">
                    <div
                      className="bg-warning rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: "45px", height: "45px" }}
                    >
                      <i
                        className={`${category.icon || "bi-collection-play"} text-dark`}
                        style={{ fontSize: "1.3rem" }}
                      ></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white fw-bold mb-1">
                      {category.categoryName || "Untitled Category"}
                    </h4>
                    <p className="text-white-50 mb-0">
                      {category.description || "No description"} • {category.AllVideos?.length || 0} videos
                    </p>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center text-warning me-3">
                    <span className="fw-bold me-2">
                      {category.AllVideos?.length > 0 ? "75%" : "0%"}
                    </span>
                    <div
                      className="progress"
                      style={{
                        width: "60px",
                        height: "6px",
                        background: "rgba(255,255,255,0.1)",
                      }}
                    >
                      <div
                        className="progress-bar bg-warning"
                        style={{ width: category.AllVideos?.length > 0 ? "75%" : "0%" }}
                      ></div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDeleteCategory(category.id)}
                    className="btn btn-outline-danger btn-sm"
                    style={{
                      borderRadius: "20px",
                      border: "1px solid rgba(220, 53, 69, 0.5)",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <Delete style={{ fontSize: "1.1rem" }} />
                  </button>
                </div>
              </div>
            </div>

            {/* Category Content - Droppable Zone */}
            <CategoryDropZone category={category} videos={category.AllVideos}>
              <div className="row g-4"> {/* g-4 for more gutter spacing */}
                {category.AllVideos && category.AllVideos.map((video, videoIndex) => (
                  <div key={video.id || videoIndex} className="col-lg-4 col-md-6 col-sm-6 mb-4"> {/* mb-4 for more margin bottom */}
                    <GlareHover
                      glareColor="#ffffff"
                      glareOpacity={0.6}
                      glareAngle={-30}
                      glareSize={300}
                      transitionDuration={800}
                      playOnce={false}
                      title={video.caption}
                      imageUrl={video.thumbnailUrl}
                      onDelete={() => handleDeleteItem(video?.id, category.id)}
                    />
                  </div>
                ))}
              </div>
            </CategoryDropZone>
          </div>
        </div>
      ))}
    </div>
  );

  // Update CategoryDropZone to accept videos as a prop and handle empty state inside:
  const CategoryDropZone = ({ category, videos, children }) => {
    const [{ isOver, canDrop }, drop] = useDrop({
      accept: 'VIDEO',
      drop: (item) => handleDropFromAllVideos(item, category.id),
      canDrop: (item) => !category.AllVideos?.some(v => v.id === item.id),
      collect: (monitor) => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop(),
      }),
    });
    return (
      <div
        ref={drop}
        style={{
          minHeight: '220px', // slightly taller
          background: isOver && canDrop ? 'rgba(255, 193, 7, 0.08)' : 'transparent',
          border: isOver && canDrop ? '2px dashed #ffc107' : 'none',
          borderRadius: '16px', // more rounded
          transition: 'all 0.3s ease',
          padding: '32px 24px', // more padding
          marginTop: '16px',
          marginBottom: '16px',
        }}
      >
        {videos && videos.length > 0 ? (
          children
        ) : (
          <div className="text-center py-4">
            <i className="bi bi-inbox text-white-50" style={{ fontSize: "3rem" }}></i>
            <p className="text-white-50 mt-3">
              {isOver && canDrop ? "Drop video here" : "No videos in this category yet"}
            </p>
          </div>
        )}
      </div>
    );
  };

  const iconOptions = [
    { value: "bi-collection-play", label: "🎬 Video Collection" },
    { value: "bi-music-note", label: "🎵 Music" },
    { value: "bi-film", label: "🎞️ Film" },
    { value: "bi-camera-video", label: "📹 Camera" },
    { value: "bi-headphones", label: "🎧 Audio" },
    { value: "bi-bookmark", label: "🔖 Bookmark" },
    { value: "bi-star", label: "⭐ Star" },
    { value: "bi-heart", label: "❤️ Heart" },
    { value: "bi-lightning", label: "⚡ Lightning" },
    { value: "bi-fire", label: "🔥 Fire" },
  ];

  const colorOptions = [
    { value: "#ffc107", label: "Warning (Yellow)" },
    { value: "#dc3545", label: "Danger (Red)" },
    { value: "#0d6efd", label: "Primary (Blue)" },
    { value: "#198754", label: "Success (Green)" },
    { value: "#6f42c1", label: "Purple" },
    { value: "#fd7e14", label: "Orange" },
    { value: "#20c997", label: "Teal" },
    { value: "#e83e8c", label: "Pink" },
  ];

  return (
    <div className="container-fluid py-4">
      {/* Toast Container */}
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

      {/* Professional Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2 className="text-white fw-bold mb-2">
                <i className="bi bi-collection-play me-3 text-warning"></i>
                Categories
              </h2>
              <p className="text-white-50 mb-0">
                Organize your content by categories
              </p>
            </div>
            <button
              className="btn btn-warning px-4 py-2"
              style={{
                borderRadius: "25px",
                boxShadow: "0 4px 15px rgba(255, 193, 7, 0.3)",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
              onClick={handleShow}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(255, 193, 7, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 15px rgba(255, 193, 7, 0.3)";
              }}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Category
            </button>
          </div>
        </div>
      </div>

      {/* Conditional Rendering */}
      {loading ? (
        <LoadingSpinner />
      ) : allCategory && allCategory.length > 0 ? (
        <CategoriesList />
      ) : (
        <NotFoundError />
      )}

      {/* Add Category Modal */}
      <Modal
        show={showModal}
        onHide={handleClose}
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
            <i className="bi bi-plus-circle me-2 text-warning"></i>
            Add New Category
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
          <Form onSubmit={handleSubmit}>
            <div className="row">
              {/* Category Name */}
              <div className="col-12 mb-4">
                <Form.Group>
                  <Form.Label className="text-white fw-bold mb-2">
                    <i className="bi bi-tag me-2 text-warning"></i>
                    Category Name *
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="categoryName"
                    value={formData.categoryName}
                    onChange={handleInputChange}
                    placeholder="Enter category name (e.g., Malayalam Songs, Action Movies)"
                    required
                    style={{
                      background: "rgba(8, 7, 7, 0.1)",
                      border: "1px solid rgba(255, 193, 7, 0.3)",
                      borderRadius: "10px",
                      color: "white",
                      backdropFilter: "blur(10px)",
                    }}
                    className="form-control-lg"
                  />
                  <Form.Text className="text-white-50">
                    Choose a descriptive name for your category
                  </Form.Text>
                </Form.Group>
              </div>

              {/* Description */}
              <div className="col-12 mb-4">
                <Form.Group>
                  <Form.Label className="text-white fw-bold mb-2">
                    <i className="bi bi-card-text me-2 text-warning"></i>
                    Description
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe what this category is about..."
                    style={{
                      background: "rgba(8, 7, 7, 0.1)",
                      border: "1px solid rgba(255, 193, 7, 0.3)",
                      borderRadius: "10px",
                      color: "white",
                      backdropFilter: "blur(10px)",
                      resize: "none",
                    }}
                  />
                  <Form.Text className="text-white-50">
                    Optional: Add a brief description of this category
                  </Form.Text>
                </Form.Group>
              </div>

              {/* Icon Selection */}
              <div className="col-md-6 mb-4">
                <Form.Group>
                  <Form.Label className="text-white fw-bold mb-2">
                    <i className="bi bi-emoji-smile me-2 text-warning"></i>
                    Category Icon
                  </Form.Label>
                  <Form.Select
                    name="icon"
                    value={formData.icon}
                    onChange={handleInputChange}
                    style={{
                      background: "rgba(8, 7, 7, 0.1)",
                      border: "1px solid rgba(255, 193, 7, 0.3)",
                      borderRadius: "10px",
                      color: "white",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    {iconOptions.map((option) => (
                      <option
                        style={{ backgroundColor: "black" }}
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Text className="text-white-50">
                    Choose an icon to represent this category
                  </Form.Text>
                </Form.Group>
              </div>

              {/* Color Selection */}
              <div className="col-md-6 mb-4">
                <Form.Group>
                  <Form.Label className="text-white fw-bold mb-2">
                    <i className="bi bi-palette me-2 text-warning"></i>
                    Category Color
                  </Form.Label>
                  <Form.Select
                    name="color"
                    value={formData.color}
                    onChange={handleInputChange}
                    style={{
                      background: "rgba(22, 20, 20, 0.1)",
                      border: "1px solid rgba(255, 193, 7, 0.3)",
                      borderRadius: "10px",
                      color: "white",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    {colorOptions.map((option) => (
                      <option
                        style={{ backgroundColor: "black" }}
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Text className="text-white-50">
                    Choose a color theme for this category
                  </Form.Text>
                </Form.Group>
              </div>

              {/* Preview */}
              <div className="col-12 mb-4">
                <Form.Label className="text-white fw-bold mb-2">
                  <i className="bi bi-eye me-2 text-warning"></i>
                  Preview
                </Form.Label>
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(20, 20, 40, 0.7) 100%)",
                    border: `2px solid ${formData.color}`,
                    borderRadius: "12px",
                    padding: "1rem",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="d-flex align-items-center">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: "50px",
                        height: "50px",
                        background: formData.color,
                      }}
                    >
                      <i
                        className={`${formData.icon} text-dark`}
                        style={{ fontSize: "1.5rem" }}
                      ></i>
                    </div>
                    <div>
                      <h5 className="text-white fw-bold mb-1">
                        {formData.categoryName || "Category Name"}
                      </h5>
                      <p className="text-white-50 mb-0">
                        {formData.description ||
                          "Category description will appear here"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Form>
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
            onClick={handleClose}
            style={{
              border: "1px solid rgba(255, 255, 255, 0.3)",
              backdropFilter: "blur(10px)",
              borderRadius: "8px",
            }}
          >
            Cancel
          </Button>
          <Button
            variant="warning"
            type="submit"
            onClick={handleSubmit}
            disabled={isSubmitting || !formData.categoryName.trim()}
            style={{
              borderRadius: "8px",
              fontWeight: "600",
              minWidth: "120px",
            }}
          >
            {isSubmitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Creating...
              </>
            ) : (
              <>
                <i className="bi bi-plus-circle me-2"></i>
                Create Category
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Categories;

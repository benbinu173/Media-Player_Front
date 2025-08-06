import "./GlareHover.css";
import DeleteIcon from '@mui/icons-material/Delete';

const GlareHover = ({
  width = "300px",
  height = "280px",
  background = "transparent",
  borderRadius = "15px",
  borderColor = "rgba(255, 255, 255, 0.1)",
  glareColor = "#ffffff",
  glareOpacity = 0.6,
  glareAngle = -30,
  glareSize = 300,
  transitionDuration = 800,
  playOnce = false,
  className = "",
  style = {},
  // Content props
  title = "Title",
  imageUrl = "https://images.unsplash.com/photo-1489599868400-014dda4c3e4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
  onDelete = () => {},
}) => {
  const hex = glareColor.replace("#", "");
  let rgba = glareColor;
  if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  } else if (/^[0-9A-Fa-f]{3}$/.test(hex)) {
    const r = parseInt(hex[0] + hex[0], 16);
    const g = parseInt(hex[1] + hex[1], 16);
    const b = parseInt(hex[2] + hex[2], 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  }

  const vars = {
    "--gh-width": width,
    "--gh-height": height,
    "--gh-bg": background,
    "--gh-br": borderRadius,
    "--gh-angle": `${glareAngle}deg`,
    "--gh-duration": `${transitionDuration}ms`,
    "--gh-size": `${glareSize}%`,
    "--gh-rgba": rgba,
    "--gh-border": borderColor,
  };

  return (
    <div
      className={`glare-hover ${playOnce ? 'glare-hover--play-once' : ''} ${className}`}
      style={{ ...vars, ...style }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(20, 20, 40, 0.8) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          borderRadius: "15px",
          overflow: "hidden",
          transition: "all 0.3s ease",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "translateY(-5px)";
          e.target.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.3)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "none";
        }}
      >
        {/* Image Section */}
        <div style={{ flex: 1, position: "relative" }}>
          <img
            src={imageUrl}
            alt={title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          
          {/* Delete Icon Overlay */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "rgba(255, 68, 68, 0.9)",
              border: "none",
              borderRadius: "50%",
              width: "35px",
              height: "35px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s ease",
              color: "white",
              fontSize: "18px",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.1)";
              e.target.style.background = "rgba(255, 68, 68, 1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.background = "rgba(255, 68, 68, 0.9)";
            }}
          >
            <DeleteIcon style={{ fontSize: "20px" }} />
          </button>
        </div>

        {/* Title Section */}
        <div
          style={{
            padding: "15px",
            background: "rgba(0, 0, 0, 0.8)",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <h3
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: "1.1rem",
              margin: 0,
              lineHeight: "1.2",
              textAlign: "center",
            }}
          >
            {title}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default GlareHover;

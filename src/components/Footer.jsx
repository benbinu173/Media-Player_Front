import React from "react";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GlassIcons from "./GlassIcons";

function Footer() {
  const items = [
    { icon: <InstagramIcon sx={{ fontSize: 20 }} />, color: "blue", label: "Instagram" },
    { icon: <FacebookIcon sx={{ fontSize: 20 }} />, color: "purple", label: "FaceBook" },
    { icon: <TwitterIcon sx={{ fontSize: 20 }} />, color: "red", label: "Twitter" },
    { icon: <LinkedInIcon sx={{ fontSize: 20 }} />, color: "indigo", label: "LinkedIn" },
  ];

  return (
    <>
      <div
        className="py-4 px-4 mt-5"
        style={{
          background:
            "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
          backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="container-fluid mt-3">
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="d-flex align-items-center mb-3">
                <PlayCircleIcon
                  sx={{ fontSize: 40, marginRight: 1, color: "#FFD700" }}
                />
                <div style={{ position: "relative", color: "black" }}>
                  <h2 className="text-white mb-0">Media Player</h2>
                </div>
              </div>
              <div className="mb-3">
                <p className="text-white-50" style={{ lineHeight: "1.6" }}>
                  Experience the future of digital entertainment with our
                  cutting-edge media player. Stream, play, and enjoy your
                  favorite content with crystal-clear quality and seamless
                  performance.
                </p>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 mb-4">
              <h5 className="text-white mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    Home
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    About
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    Services
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-6 mb-4">
              <h5 className="text-white mb-3">Support</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    Help Center
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    API Docs
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6 mb-4">
              <h5 className="text-white mb-3">Newsletter</h5>
              <p className="text-white-50 mb-3">
                Stay updated with our latest features and releases.
              </p>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "white",
                    backdropFilter: "blur(5px)",
                  }}
                />
              </div>

              <div className="d-flex justify-content-between" style={{ width: "100%" }}>
                <GlassIcons items={items} className="social-icons-row" />
                  </div>
            </div>
          </div>

          <div
            className="row mt-4 pt-4"
            style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}
          >
            <div className="col-12 text-center">
              <p className="text-white-50 mb-0">
                © 2024 Media Player. All rights reserved. | Designed with ❤️ for
                music lovers
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;

import React from "react";
import { Link } from "react-router-dom";
import TextType from "../components/TextType";
import TiltedCard from "../components/TiltedCard";
import ProfileCard from "../components/ProfileCard";

function LandingPage() {
  return (
    <div className="min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Column - Content */}
          <div className="col-lg-6 col-md-12 mb-5 mb-lg-0">
            <div className="pe-lg-5">
              {/* Badge */}
              <div className="mt-5">
                <span className=" badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                  ✨ Next Generation Media Player
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="display-4 fw-bold text-white mb-4">
                Experience the Future of{" "}
                <span className="text-warning">Digital Entertainment</span>
              </h1>

              {/* Subtitle */}
              <p className="lead text-white-50 mb-4">
                Discover a world where music and video come alive with
                crystal-clear quality, seamless streaming, and an intuitive
                interface designed for the modern user.
              </p>

              {/* Typing Animation */}
              <div className="mb-5">
                <TextType
                  text={[
                    "🎵 Stream your favorite music with lossless audio quality",
                    "🎬 Watch videos in stunning 4K resolution",
                    "📱 Sync across all your devices seamlessly",
                    "🎧 Experience immersive surround sound",
                  ]}
                  typingSpeed={50}
                  pauseDuration={2000}
                  showCursor={true}
                  cursorCharacter="|"
                />
              </div>

              {/* Features List */}
              <div className="row mb-5">
                <div className="col-6 mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3">
                      <i className="bi bi-check-circle-fill text-success"></i>
                    </div>
                    <span className="text-white-50">4K Video Support</span>
                  </div>
                </div>
                <div className="col-6 mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3">
                      <i className="bi bi-music-note-beamed text-info"></i>
                    </div>
                    <span className="text-white-50">Lossless Audio</span>
                  </div>
                </div>
                <div className="col-6 mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-3">
                      <i className="bi bi-cloud-arrow-up text-warning"></i>
                    </div>
                    <span className="text-white-50">Cloud Sync</span>
                  </div>
                </div>
                <div className="col-6 mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-3">
                      <i className="bi bi-shield-check text-danger"></i>
                    </div>
                    <span className="text-white-50">Secure Streaming</span>
                  </div>
                </div>
              </div>

              {/* Call to Action Buttons */}
              <div className="d-flex flex-column flex-sm-row gap-3">
                <Link
                  to="/home"
                  className="btn btn-primary btn-lg px-4 py-3 fw-semibold"
                  style={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    border: "none",
                    boxShadow: "0 8px 25px rgba(102, 126, 234, 0.3)",
                  }}
                >
                  <i className="bi bi-play-circle me-2"></i>
                  Get Started Free
                </Link>
                <Link
                  to="/watch-history"
                  className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold"
                  style={{
                    border: "2px solid rgba(255, 255, 255, 0.3)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <i className="bi bi-clock-history me-2"></i>
                  View History
                </Link>
              </div>

              {/* Stats */}
              <div className="row mt-5 pt-4">
                <div className="col-4 text-center">
                  <div className="text-white fw-bold fs-4">10M+</div>
                  <div className="text-white-50 small">Active Users</div>
                </div>
                <div className="col-4 text-center">
                  <div className="text-white fw-bold fs-4">50M+</div>
                  <div className="text-white-50 small">Songs Played</div>
                </div>
                <div className="col-4 text-center">
                  <div className="text-white fw-bold fs-4">99.9%</div>
                  <div className="text-white-50 small">Uptime</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="col-lg-6 col-md-12">
            <div className="position-relative">
              {/* Main Hero Image */}
              <div className="position-relative">
                <TiltedCard
                  imageSrc="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  altText=""
                  captionText="Modern Media Player Interface"
                  containerHeight="300px"
                  containerWidth="600px"
                  imageHeight="350px"
                  imageWidth="600px"
                  rotateAmplitude={12}
                  scaleOnHover={1.2}
                  showMobileWarning={false}
                  showTooltip={true}
                  displayOverlayContent={true}
                  overlayContent={
                    <p className="tilted-card-demo-text">
                      Modern Media Player Interface
                    </p>
                  }
                />

                {/* Floating Elements */}
                <div
                  className="position-absolute top-0 start-0 bg-primary bg-opacity-10 rounded-3 p-3"
                  style={{
                    transform: "translate(-20px, -20px)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <i className="bi bi-music-note text-primary fs-4"></i>
                </div>

                <div
                  className="position-absolute bottom-0 end-0 bg-warning bg-opacity-10 rounded-3 p-3"
                  style={{
                    transform: "translate(20px, 20px)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <i className="bi bi-play-circle text-warning fs-4"></i>
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div
                className="position-absolute"
                style={{
                  top: "10%",
                  right: "10%",
                  width: "100px",
                  height: "100px",
                  background:
                    "linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)",
                  borderRadius: "50%",
                  filter: "blur(20px)",
                  zIndex: -1,
                }}
              ></div>

              <div
                className="position-absolute"
                style={{
                  bottom: "20%",
                  left: "5%",
                  width: "150px",
                  height: "150px",
                  background:
                    "linear-gradient(135deg, rgba(255, 193, 7, 0.2) 0%, rgba(255, 87, 34, 0.2) 100%)",
                  borderRadius: "50%",
                  filter: "blur(25px)",
                  zIndex: -1,
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="row mt-5 pt-5">
          <div className="col-12 text-center mb-5">
            <h2 className="text-white fw-bold mb-3">Meet Our Team</h2>
            <p className="text-white-50 lead">
              The brilliant minds behind your ultimate media experience
            </p>
          </div>

          <div className="col-12">
            <div className="row justify-content-center">
              <div className="col-lg-4 col-md-6 mb-4">
                <ProfileCard
                  name="Sarah Chen"
                  title="Lead Frontend Developer"
                  handle="@sarahchen"
                  status="Online"
                  contactText="Connect"
                  avatarUrl="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1061&q=80"
                  showUserInfo={true}
                  enableTilt={true}
                  enableMobileTilt={false}
                  onContactClick={() => console.log("Contact Sarah")}
                />
              </div>

              <div className="col-lg-4 col-md-6 mb-4">
                <ProfileCard
                  name="Marcus Rodriguez"
                  title="Senior Backend Engineer"
                  handle="@marcusrod"
                  status="Online"
                  contactText="Connect"
                  avatarUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                  showUserInfo={true}
                  enableTilt={true}
                  enableMobileTilt={false}
                  onContactClick={() => console.log("Contact Marcus")}
                />
              </div>

              <div className="col-lg-4 col-md-6 mb-4">
                <ProfileCard
                  name="Emily Watson"
                  title="UX/UI Design Lead"
                  handle="@emilywatson"
                  status="Online"
                  contactText="Connect"
                  avatarUrl="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
                  showUserInfo={true}
                  enableTilt={true}
                  enableMobileTilt={false}
                  onContactClick={() => console.log("Contact Emily")}
                />
              </div>
            </div>
          </div>
        </div>
        {/* Features Section */}
        <div className="row mt-5 pt-5">
          <div className="col-12 text-center mb-5">
            <h2 className="text-white fw-bold mb-3">
              Why Choose Our Media Player?
            </h2>
            <p className="text-white-50 lead">
              Experience the next level of digital entertainment with
              cutting-edge features
            </p>
          </div>

          <div className="col-12">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div
                  className="border border-secondary border-opacity-25 rounded-4 p-4"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div className="row align-items-center">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                      <div className="pe-lg-4">
                        <div className="mb-4">
                          <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill mb-3">
                            🎵 Premium Audio Experience
                          </span>
                        </div>

                        <h3 className="text-white fw-bold mb-4">
                          Crystal Clear Sound Quality
                        </h3>

                        <div className="mb-4">
                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <i className="bi bi-check-circle-fill text-success"></i>
                            </div>
                            <div>
                              <h6 className="text-white mb-1">
                                Lossless Audio Streaming
                              </h6>
                              <p className="text-white-50 small mb-0">
                                Experience studio-quality sound with our
                                advanced audio processing technology
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <i className="bi bi-headphones text-info"></i>
                            </div>
                            <div>
                              <h6 className="text-white mb-1">
                                Immersive Surround Sound
                              </h6>
                              <p className="text-white-50 small mb-0">
                                Multi-channel audio support for an immersive
                                listening experience
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <i className="bi bi-music-note-beamed text-warning"></i>
                            </div>
                            <div>
                              <h6 className="text-white mb-1">
                                Smart Playlist Management
                              </h6>
                              <p className="text-white-50 small mb-0">
                                AI-powered recommendations and intelligent
                                playlist creation
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="d-flex align-items-center">
                          <div className="me-4">
                            <div className="text-white fw-bold fs-4">50M+</div>
                            <div className="text-white-50 small">
                              Songs Available
                            </div>
                          </div>
                          <div className="me-4">
                            <div className="text-white fw-bold fs-4">99.9%</div>
                            <div className="text-white-50 small">Uptime</div>
                          </div>
                          <div>
                            <div className="text-white fw-bold fs-4">24/7</div>
                            <div className="text-white-50 small">Support</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="position-relative">
                        <TiltedCard
                          imageSrc="https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                          altText="Professional Audio Studio"
                          captionText="Premium Audio Experience"
                          containerHeight="400px"
                          containerWidth="100%"
                          imageHeight="400px"
                          imageWidth="100%"
                          rotateAmplitude={8}
                          scaleOnHover={1.1}
                          showMobileWarning={false}
                          showTooltip={true}
                          displayOverlayContent={true}
                          overlayContent={
                            <div className="text-center text-white">
                              <h5 className="mb-2">Premium Audio Experience</h5>
                              <p className="small mb-0">
                                Studio-quality sound at your fingertips
                              </p>
                            </div>
                          }
                        />

                        {/* Floating Elements */}
                        <div
                          className="position-absolute top-0 start-0 bg-primary bg-opacity-10 rounded-3 p-2"
                          style={{
                            transform: "translate(-10px, -10px)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                          }}
                        >
                          <i className="bi bi-music-note text-primary fs-5"></i>
                        </div>

                        <div
                          className="position-absolute bottom-0 end-0 bg-success bg-opacity-10 rounded-3 p-2"
                          style={{
                            transform: "translate(10px, 10px)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                          }}
                        >
                          <i className="bi bi-headphones text-success fs-5"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Features Section */}
        <div className="row mt-5 pt-5">
          <div className="col-12 text-center mb-5">
            <h2 className="text-white fw-bold mb-3">4K Video Streaming</h2>
            <p className="text-white-50 lead">
              Watch your favorite content in stunning ultra-high definition
            </p>
          </div>

          <div className="col-12">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div
                  className="border border-secondary border-opacity-25 rounded-4 p-4"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div className="row align-items-center">
                    <div className="col-lg-6 order-lg-2 mb-4 mb-lg-0">
                      <div className="ps-lg-4">
                        <div className="mb-4">
                          <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-pill mb-3">
                            🎬 Ultra HD Streaming
                          </span>
                        </div>

                        <h3 className="text-white fw-bold mb-4">
                          Cinematic Video Quality
                        </h3>

                        <div className="mb-4">
                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <i className="bi bi-camera-video-fill text-danger"></i>
                            </div>
                            <div>
                              <h6 className="text-white mb-1">
                                4K Ultra HD Support
                              </h6>
                              <p className="text-white-50 small mb-0">
                                Stream content in stunning 4K resolution with
                                HDR support
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <i className="bi bi-lightning-charge text-info"></i>
                            </div>
                            <div>
                              <h6 className="text-white mb-1">
                                Adaptive Bitrate
                              </h6>
                              <p className="text-white-50 small mb-0">
                                Intelligent streaming that adapts to your
                                connection speed
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start mb-3">
                            <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <i className="bi bi-play-circle text-success"></i>
                            </div>
                            <div>
                              <h6 className="text-white mb-1">
                                Offline Downloads
                              </h6>
                              <p className="text-white-50 small mb-0">
                                Download your favorite content for offline
                                viewing
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="d-flex align-items-center">
                          <div className="me-4">
                            <div className="text-white fw-bold fs-4">4K</div>
                            <div className="text-white-50 small">
                              Resolution
                            </div>
                          </div>
                          <div className="me-4">
                            <div className="text-white fw-bold fs-4">60fps</div>
                            <div className="text-white-50 small">
                              Frame Rate
                            </div>
                          </div>
                          <div>
                            <div className="text-white fw-bold fs-4">HDR</div>
                            <div className="text-white-50 small">Support</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6 order-lg-1">
                      <div className="position-relative">
                        <TiltedCard
                          imageSrc="https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"
                          altText="4K Video Streaming"
                          captionText="Ultra HD Video Experience"
                          containerHeight="400px"
                          containerWidth="100%"
                          imageHeight="400px"
                          imageWidth="100%"
                          rotateAmplitude={8}
                          scaleOnHover={1.1}
                          showMobileWarning={false}
                          showTooltip={true}
                          displayOverlayContent={true}
                          overlayContent={
                            <div className="text-center text-white">
                              <h5 className="mb-2">4K Video Streaming</h5>
                              <p className="small mb-0">
                                Cinematic quality at your fingertips
                              </p>
                            </div>
                          }
                        />

                        {/* Floating Elements */}
                        <div
                          className="position-absolute top-0 start-0 bg-warning bg-opacity-10 rounded-3 p-2"
                          style={{
                            transform: "translate(-10px, -10px)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                          }}
                        >
                          <i className="bi bi-camera-video text-warning fs-5"></i>
                        </div>

                        <div
                          className="position-absolute bottom-0 end-0 bg-danger bg-opacity-10 rounded-3 p-2"
                          style={{
                            transform: "translate(10px, 10px)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                          }}
                        >
                          <i className="bi bi-play-circle text-danger fs-5"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;

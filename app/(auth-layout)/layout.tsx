"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [currentVideo, setCurrentVideo] = useState(0);
  const videos = ["/test/적용01.mp4", "/test/적용02.mp4", "/test/적용03.mp4", "/test/적용04.mp4"];

  useEffect(() => {
    const videoElement = document.querySelector('.side-video') as HTMLVideoElement;

    const handleVideoEnd = () => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    };

    if (videoElement) {
      videoElement.addEventListener('ended', handleVideoEnd);
    }

    return () => {
      if (videoElement) {
        videoElement.removeEventListener('ended', handleVideoEnd);
      }
    };
  }, [currentVideo]);

  return (
    <div className="nftg-app-alt a-cursor sidebar-add">
      <div className="nftg-thumb" style={{ border: "1px solid #21E786" }}>
        <video
          key={currentVideo}
          autoPlay
          muted
          playsInline
          className="side-video"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0
          }}
        >
          <source src={videos[currentVideo]} type="video/mp4" />
        </video>
      </div>
      {/* <!-- ==== / thumb end ==== --> */}

      <div className="nftg-layout-two">
        {/* <!-- ==== header start ==== --> */}
        <header className="header-two">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="navbar p-0">
                  <Link href="/" aria-label="home page" title="logo" className="not-cursor" style={{ fontSize: "36px", fontFamily: "SBAggroB", color: "#ffffff" }}>
                    AURUM
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}

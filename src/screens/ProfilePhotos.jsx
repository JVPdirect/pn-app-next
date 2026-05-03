"use client";

import React from "react";

export default function ProfilePhotosScreen() {
  const displayNameDesktop = "Jesse von Pearl";
  const displayNameMobile = "Jesse von Pearl";

  const profileLinks = ["Photos", "About", "Video", "Entries", "Recs"];

  // Page 1 (10 photos)
  const desktopPhotos = Array.from({ length: 10 }, (_, i) => `/dt-elements/dt-profile-pics-${i + 1}.png`);

  const mobilePhotos = [
    "/m-elements/m-profile-pics-1.png",
    "/m-elements/m-profile-pics-2.png",
    "/m-elements/m-profile-pics-3.png",
    "/m-elements/m-profile-pics-4.png",
    "/m-elements/profile-pics-5.png",
    "/m-elements/profile-pics-6.png",
    "/m-elements/profile-pics-7.png",
    "/m-elements/profile-pics-8.png",
    "/m-elements/profile-pics-9.png",
    "/m-elements/profile-pics-10.png",
  ];

  const [page, setPage] = React.useState(1); // 1..4 (visual only for now)

  return (
    <div className="pnPhotos">
      <style>{`
      
      .photosContent{
  background: transparent !important;
}
        .pnPhotos{
          --stroke:
            -2px 0 #000, 2px 0 #000, 0 -2px #000, 0 2px #000,
            -1px -1px #000, 1px -1px #000, -1px 1px #000, 1px 1px #000;
          min-height: 100vh;
          background: transparent;
          font-family: Arial, Helvetica, sans-serif;
          color:#fff;
          overflow-x:hidden;
        }
        .pn *{box-sizing:border-box}

        /* TOP NAV */
        .topbar{
          position:fixed; inset:0 0 auto 0;
          height:44px;
          z-index:1000;
          background: linear-gradient(110deg, #02080f 6%, #093551 36%, #0f84bf 88%);
          border-bottom: 1px solid rgba(255,255,255,0.85);
          box-shadow: 0 1px 0 rgba(0,0,0,0.95);
        }
        .topbarInner{
          height:100%;
          display:flex;
          align-items:center;
          padding:0 10px;
          gap:12px;
        }
        .brand{
          font-family: Georgia, "Times New Roman", serif;
          font-size:28px;
          line-height:1;
          color:#efefef;
          text-shadow:
            -1px 0 #ab1e1e, 1px 0 #ab1e1e, 0 -1px #ab1e1e, 0 1px #ab1e1e,
            -2px 0 #000, 2px 0 #000, 0 -2px #000, 0 2px #000;
          white-space:nowrap;
          margin-right:auto;
        }
        .deskNav{
          display:flex;
          align-items:center;
          gap:44px;
          margin-left:auto;
          margin-right:14px;
        }
        .deskNav a{
          color:#fff;
          text-decoration:none;
          font-size:27px;
          line-height:1;
          text-shadow: var(--stroke);
          white-space:nowrap;
        }
        .menu{
          width:40px;
          text-align:center;
          font-size:32px;
          line-height:1;
          text-shadow: var(--stroke);
          user-select:none;
        }

        .mobileIcons{display:none}

        .content{
          padding-top:44px;
          min-height:100vh;
        }

        /* ===== DESKTOP ===== */
        .desktop{
          position:relative;
          display:block;
          padding-bottom: 0px;
        }

        /* username (under content if/when content overlaps later) */
        .nameDesk{
          position:absolute;
          top: 10px;
          left: 10px;
          z-index: 10;
          margin:0;
          font-size: 64px;
          line-height:0.95;
          font-weight:500;
          color:#fff;
          text-shadow: var(--stroke);
          white-space:nowrap;
          pointer-events:none;
        }

        .leftRail{
          position:absolute;
          top: 96px;
          left: 10px;
          width: 210px;
          z-index: 50;
        }
        .railBox{
          background: linear-gradient(135deg, rgba(3,27,43,0.92), rgba(0,135,170,0.88));
          border: 1px solid rgba(255,255,255,0.55);
          box-shadow: inset 0 0 0 1px rgba(0,0,0,0.35);
          padding: 10px 16px 14px;
        }
        .railItem{
          display:block;
          padding: 12px 0;
          font-size:27px;
          color:#fff;
          text-shadow: var(--stroke);
          user-select:none;
        }
        .railItem.active{ font-weight: 800; }

        .ctaStack{
          margin-top:10px;
          display:grid;
          gap:10px;
        }
        .cta{
          width:210px;
          height:56px;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:28px;
          color:#111;
          border: 1px solid rgba(0,0,0,0.85);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.28);
          text-shadow: 1px 1px 0 rgba(255,255,255,0.3);
          user-select:none;
        }
        .cta.message{ background: linear-gradient(#ffb366, #d76a05); }
        .cta.subscribe{ background: linear-gradient(#f8ee7c, #d3cb2f); }

        /* photo grid area */
        .gridWrap{
          margin-left: 207px;
          margin-right: 15px;
          margin-top: 192px;
          position: relative;
          z-index: 40;
        }

        .photoGrid{
          display:grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;
        }

        .photoCard{
          background: rgba(0,0,0,0.18);
          padding: 0px;
        }
        .photoCard img{
          width:100%;
          height: 190px;
          object-fit: cover;
          display:block;
        }

        .pagerRow{
          position: relative;
          margin-top: 28px;
          display:flex;
          align-items:center;
          justify-content: space-between;
          padding: 0 40px;
        }

        .arrowBtn{
          width: 50px;
          height: 40px;
          display:flex;
          align-items:center;
          justify-content:center;
          color:#fff;
          font-size: 28px;
          text-shadow: var(--stroke);
          user-select:none;
        }

        .dots{
          display:flex;
          align-items:center;
          gap: 14px;
        }
        .dot{
          width: 22px;
          height: 22px;
          border-radius: 999px;
          background: #fff;
          box-shadow: inset 0 0 0 2px rgba(0,0,0,0.85);
        }
        .dot.active{
          background: #000;
          box-shadow: inset 0 0 0 2px rgba(255,255,255,0.95);
        }

        /* ===== MOBILE ===== */
        @media (max-width: 900px){
          .topbar{ height:31px; padding-top: env(safe-area-inset-top, 0px); }
          .topbarInner{ height:31px; padding:0 6px; }
          .brand{ font-size:22px; max-width:44%; overflow:hidden; }
          .deskNav{ display:none; }
          .menu{ display:none; }

          .mobileIcons{
            display:flex;
            margin-left:auto;
            gap:4px;
            align-items:center;
          }
          .mIcon{
            width:32px;
            height:24px;
            border:0;
            background:transparent;
            color:#fff;
            display:grid;
            place-items:center;
            text-shadow: var(--stroke);
            font-size:16px;
            padding:0;
          }
          .mIcon.menu{ font-size:22px; }

          .content{ padding-top:31px; }

          .desktop{ display:none; }

          .mobile{
            display:block;
            padding-bottom: 96px;
          }

          .nameMobile{
            margin: 8px 10px 10px;
            font-size: 52px;
            line-height:0.95;
            font-weight:500;
            color:#fff;
            text-shadow: var(--stroke);
            white-space:nowrap;
            overflow:hidden;
          }

          .mGrid{
            margin: 0 10px;
            display:grid;
            grid-template-columns: 1fr 1fr;
            gap: 14px;
            position:relative;
            zIndex; 40;
          }
          .mCard{
            background: rgba(0,0,0,0.18);
            border: 0px solid rgba(0,0,0,0.7);
            box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
            padding: 0px;
            position: relative; 
            z-index: 40;
          }
          .mCard img{
            width:100%;
            height: 210px;
            object-fit: cover;
            display:block;
            border: 1px solid rgba(255,255,255,0.12);
          }
        }

        .mobile{ display:none; }
      `}</style>

      <main className="photosContent">
        {/* DESKTOP */}
        <section className="desktop" aria-label="Profile photos desktop">

          <section className="gridWrap" aria-label="Photo grid">
            <div className="photoGrid">
              {desktopPhotos.map((src) => (
                <div className="photoCard" key={src}>
                  <img src={src} alt="" />
                </div>
              ))}
            </div>

            <div className="pagerRow" aria-label="Pager">
              <div
                className="arrowBtn"
                role="button"
                tabIndex={0}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                onKeyDown={(e) => e.key === "Enter" && setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                ◀
              </div>

              <div className="dots" aria-label="Page dots">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className={`dot ${n === page ? "active" : ""}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => setPage(n)}
                    onKeyDown={(e) => e.key === "Enter" && setPage(n)}
                    aria-label={`Page ${n}`}
                  />
                ))}
              </div>

              <div
                className="arrowBtn"
                role="button"
                tabIndex={0}
                onClick={() => setPage((p) => Math.min(4, p + 1))}
                onKeyDown={(e) => e.key === "Enter" && setPage((p) => Math.min(4, p + 1))}
                aria-label="Next page"
              >
                ▶
              </div>
            </div>
          </section>
        </section>

        {/* MOBILE */}
        <section className="mobile" aria-label="Profile photos mobile">

          <div className="mGrid" aria-label="Mobile photo grid">
            {mobilePhotos.map((src) => (
              <div className="mCard" key={src}>
                <img src={src} alt="" />
              </div>
            ))}
          </div>

        </section>
      </main>
    </div>
  );
}
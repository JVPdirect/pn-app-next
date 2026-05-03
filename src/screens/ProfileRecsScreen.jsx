"use client";

import React from "react";

export default function ProfileRecsScreen() {
  const displayNameDesktop = "Jesse von Pearl";
  const displayNameMobile = "Jesse von Pearl";

  // Real rail anchor
  const DT_RAIL_IMG = "/dt-elements/dt-nav-box.png";

  // Assuming PNGs (add extension)
  const dtRecs = Array.from({ length: 9 }, (_, i) => `/dt-elements/profile-rec-${i + 1}.png`);
  const mRecs = Array.from({ length: 9 }, (_, i) => `/m-elements/m-profile-rec-${i + 1}.png`);

  // Measure rail width from the real image, anchor layout to it
  const railImgRef = React.useRef(null);
  const [railW, setRailW] = React.useState(210);
  const onRailLoad = () => {
    const el = railImgRef.current;
    if (!el) return;
    const w = Math.round(el.getBoundingClientRect().width);
    if (w > 50) setRailW(w);
  };

  // Pager (visual only)
  const [page, setPage] = React.useState(1);

  return (
    <div className="recsRoot">
      <style>{`
        .recsRoot{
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
          user-select:none;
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
          padding-bottom: 130px;
        }
        .nameDesk{
          position:absolute;
          top:10px;
          left:10px;
          z-index:10;
          margin:0;
          font-size:64px;
          line-height:0.95;
          font-weight:500;
          color:#fff;
          text-shadow: var(--stroke);
          white-space:nowrap;
          pointer-events:none;
        }

        .leftRail{
          position:absolute;
          top:96px;
          left:10px;
          z-index:50;
        }
        .railImg{
          display:block;
          width:auto;
          height:auto;
          max-width: 260px;
          user-select:none;
          -webkit-user-drag:none;
        }
        .ctaStack{
          margin-top:10px;
          display:grid;
          gap:10px;
        }
        .cta{
          width: var(--railWpx);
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

        /* Recs grid area */
        .recsWrap{
          position:relative;
          z-index:40;
          margin-top: -40px;
          margin-bottom: -100px;
          margin-left: calc(var(--railWpx) + 14px);
          margin-right: 22px;
        }

        /* Layout: hero tile larger (but NOT 2 full columns), 8 tiles uniform */
        .topRow{
          display:grid;
          grid-template-columns: 1fr 1fr 1fr; /* hero is noticeably bigger, not double */
          gap: 18px;
          align-items:stretch;
        }
        .bottomGrid{
          margin-top: 18px;
          display:grid;
          grid-template-columns: 1fr 1fr 1fr; /* 6 uniform tiles */
          gap: 18px;
          align-items:stretch;
        }

        /* Remove added padding/borders: tiles are "naked" containers */
        .tile{
          position:relative;
          overflow:hidden;
          background: transparent;
          border: 0;
          box-shadow: none;
        }

        /* Heights to match comp feel */
        .tile{ height: 160px; }

        /* Make PNG fill exactly; no letterboxing/padding blocks */
        .tile img{
          width:100%;
          height:100%;
          display:block;
          object-fit: fill;
          background: transparent;
        }

        /* Star touches bottom-right corner INSIDE the tile */
        .star{
          position:absolute;
          right: 0px;
          bottom: 0px;
          font-size: 34px;
          color:#fff;
          text-shadow: var(--stroke);
          user-select:none;
          pointer-events:none;
          line-height: 1;
          transform: translate(-2px, -2px); /* keeps it inside edge without spilling */
        }

        /* Pager UNDER content (like other pages) */
        .pagerRow{
          position: relative;
          margin-top: 22px;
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
            position: relative;
            z-index: 40;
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
          .mobile{ display:block; padding-bottom: 100px; }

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

         .mRecsGrid{
  margin: 0 10px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  align-items: start;
  position: relative;
  z-index: 40;
}

.mRecsTile{
  position: relative;
  overflow: hidden;
  height: 156px;
  background: transparent;
  border: 0;
  box-shadow: none;
}

.mRecsTile.span2{
  grid-column: 1 / span 2;
  height: 176px;
}

.mRecsTileImg{
  display: block;
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.mStar{
  position: absolute;
  right: 0;
  bottom: 0;
  line-height: 1;
  font-size: 34px;
  color: #fff;
  text-shadow: var(--stroke);
  pointer-events: none;
  user-select: none;
  transform: translate(-2px, -2px);
}

          .viewMore{
            text-align:center;
            font-size: 54px;
            font-weight: 900;
            margin: 18px 0 10px;
            color:#fff;
            text-shadow: var(--stroke);
            user-select:none;
          }
        }

        .mobile{ display:none; }
      `}</style>

      <main className="content" style={{ ["--railWpx"]: `${railW}px` }}>
        {/* DESKTOP */}
        <section className="desktop" aria-label="Profile recs desktop">

          <section className="recsWrap" aria-label="Recs grid">
            <div className="topRow">
              <div className="tile norm">
                <img src={dtRecs[0]} alt="" />
                <div className="star" aria-hidden="true">★</div>
              </div>
              <div className="tile norm">
                <img src={dtRecs[1]} alt="" />
                <div className="star" aria-hidden="true">★</div>
              </div>
              <div className="tile norm">
                <img src={dtRecs[2]} alt="" />
                <div className="star" aria-hidden="true">★</div>
              </div>
            </div>

            <div className="bottomGrid">
              {dtRecs.slice(3).map((src) => (
                <div key={src} className="tile norm">
                  <img src={src} alt="" />
                  <div className="star" aria-hidden="true">★</div>
                </div>
              ))}
            </div>

            <div className="pagerRow" aria-label="Pager">
              <div
                className="arrowBtn"
                role="button"
                tabIndex={0}
                aria-label="Previous page"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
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
                    aria-label={`Page ${n}`}
                    onClick={() => setPage(n)}
                    onKeyDown={(e) => e.key === "Enter" && setPage(n)}
                  />
                ))}
              </div>

              <div
                className="arrowBtn"
                role="button"
                tabIndex={0}
                aria-label="Next page"
                onClick={() => setPage((p) => Math.min(4, p + 1))}
              >
                ▶
              </div>
            </div>
          </section>
        </section>

        {/* MOBILE */}
        <section className="mobile" aria-label="Profile recs mobile">

         <div className="mRecsGrid" aria-label="Mobile recs grid">
  {mRecs.map((src, idx) => (
    <div key={src} className={`mRecsTile ${idx === 0 ? "span2" : ""}`}>
      <img className="mRecsTileImg" src={src} alt="" />
      <span className="mStar" aria-hidden="true">★</span>
    </div>
  ))}
</div>

          <div className="viewMore">View More</div>

        </section>
      </main>
    </div>
  );
}
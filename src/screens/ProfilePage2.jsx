import React from "react";

export default function ProfileAboutScreen() {
  const displayName = "Jesse von Pearl";

  const bio =
    "Auto Enthusiest and musician I enjoy hanging out with my cool cat. Check out my Recs to see my car business and to stream my music as well as see some more video of live performances";

  const statsLeft = ["Male", "47", "White", "Single", "Los Angeles, CA"];
  const interestsLeft = ["Art", "Music", "Cats", "Motorcycles", "Choppers"];
  const interestsRight = [
    "Hot Rods",
    "Guitar",
    "Diecast Cars",
    "Angeles Crest",
    "Architecture",
  ];

  return (
    <div className="pnAbout">
      <style>{`
        .pnAbout{
          --stroke:
            -2px 0 #000, 2px 0 #000, 0 -2px #000, 0 2px #000,
            -1px -1px #000, 1px -1px #000, -1px 1px #000, 1px 1px #000;

          min-height:auto;
          background:transparent !important;
          color:#fff;
          font-family: Arial, Helvetica, sans-serif;
          overflow-x:hidden;
          position: relative;
        }
        .pnAbout *{ box-sizing:border-box; }

        /* ===== Top nav (fixed) ===== */
        .topbar{
          position:fixed; inset:0 0 auto 0;
          height:44px;
          z-index:1000;
          background: transparent;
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

        .mobileIcons{ display:none; }

        /* ===== Desktop canvas ===== */
        .content{
          padding-top:0px; /* flush under underline */
          min-height:auto;
          position: relative;
        }
        .desktop{
          position: relative;
          display:block;
          padding-bottom: 140px; /* room for background like comp */
        }

        /* username: visually sits UNDER scrolling content */
        .nameDesk{
          position:absolute;
          top: 8px;
          left: 10px;
          z-index: 10;          /* under panels */
          margin:0;
          font-size: 64px;
          line-height:0.95;
          font-weight:500;
          color:#fff;
          text-shadow: var(--stroke);
          white-space:nowrap;
          pointer-events:none;
        }

        /* Left rail (fixed-style for desktop) */
        .leftRail{
          position: absolute;
          top: 102px;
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
          text-shadow: var(--stroke);
          color:#fff;
          user-select:none;
        }
        .railItem.active{
          font-weight: 800;
        }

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

        /* About panel (scrolling content layer above name) */
        .panel{
          position: relative;
          z-index: 40; /* above name */
          margin-left: 235px; /* leaves room for left rail */
          margin-right: 18px;
          margin-top: -60px;   /* sits below name area like comp */
          min-height: 560px;
          background: linear-gradient(#78c6d4, #2f7f8e);
          border: 2px solid rgba(0,0,0,0.55);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
          padding: 22px 26px 18px;
        }
        .bio{
          font-size: 30px;
          line-height: 1.2;
          color:#0b0b0b;
          margin: 0;
        }

        .bottomRow{
          position:absolute;
          left: 26px;
          right: 26px;
          bottom: 18px;
          display:flex;
          justify-content: space-between;
          gap: 40px;
          align-items:flex-start;
        }

        .sectionTitle{
          font-size: 38px;
          margin: 0 0 10px 0;
          color:#fff;
          text-shadow: var(--stroke);
          font-weight: 800;
        }

        .statsList{
          font-size: 28px;
          line-height: 1.2;
          color:#0b0b0b;
          margin: 0;
        }

        .interestsGrid{
          display:grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px 80px;
          font-size: 28px;
          line-height: 1.2;
          color:#0b0b0b;
        }

        /* ===== Mobile ===== */
        @media (max-width: 900px){
          .topbar{
            height:31px;
            padding-top: env(safe-area-inset-top, 0px);
          }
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
            padding-bottom: 96px; /* room for fixed CTAs */
            position: relative;
          }

          .nameMobile{
            margin: 8px 10px 8px;
            font-size: 52px;
            line-height:0.95;
            font-weight:500;
            color:#fff;
            text-shadow: var(--stroke);
            white-space:nowrap;
            overflow:hidden;
            position: relative;
            z-index: 10; /* under panel */
          }

          .mPanel{
            margin: 8px 10px 0;
            background: linear-gradient(#78c6d4, #2f7f8e);
            border: 2px solid rgba(0,0,0,0.55);
            box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
            padding: 18px 16px 18px;
            position: relative;
            z-index: 30; /* above name */
            min-height: 520px;
          }

          .mBio{
            font-size: 38px;
            line-height: 1.12;
            color:#0b0b0b;
            margin: 0 0 26px 0;
          }

          .mSectionTitle{
            font-size: 42px;
            margin: 0 0 10px 0;
            color:#fff;
            text-shadow: var(--stroke);
            font-weight: 800;
          }

          .mStats{
            font-size: 36px;
            line-height: 1.15;
            color:#0b0b0b;
            margin: 0 0 30px 0;
          }

          .mInterests{
            font-size: 36px;
            line-height: 1.15;
            color:#0b0b0b;
            margin: 0;
          }
        }

        .mobile{ display:none; }
      `}</style>

      <main className="content">
        {/* DESKTOP */}
        <section className="desktop">

          <section className="panel" aria-label="About panel">
            <p className="bio">{bio}</p>

            <div className="bottomRow" aria-label="Stats and Interests">
              <div>
                <h2 className="sectionTitle">Stats</h2>
                <p className="statsList">
                  {statsLeft.map((s) => (
                    <span key={s}>
                      {s}
                      <br />
                    </span>
                  ))}
                </p>
              </div>

              <div style={{ minWidth: "520px" }}>
                <h2 className="sectionTitle" style={{ textAlign: "center" }}>
                  Interests
                </h2>
                <div className="interestsGrid">
                  <div>
                    {interestsLeft.map((s) => (
                      <div key={s}>{s}</div>
                    ))}
                  </div>
                  <div>
                    {interestsRight.map((s) => (
                      <div key={s}>{s}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </section>

        {/* MOBILE */}
        <section className="mobile" aria-label="Profile about mobile">

          <section className="mPanel" aria-label="About panel mobile">
            <p className="mBio">{bio}</p>

            <h2 className="mSectionTitle">Stats</h2>
            <p className="mStats">Male, 47, White, Single<br />Los Angeles, CA</p>

            <h2 className="mSectionTitle">Interests</h2>
            <p className="mInterests">
              Art, Music, Cats, Motorcycles
              <br />
              Choppers, Hot Rods, Guitar
              <br />
              Diecast Cars, Angelest Crest
              <br />
              Architecture
            </p>
          </section>

        </section>
      </main>
    </div>
  );
}
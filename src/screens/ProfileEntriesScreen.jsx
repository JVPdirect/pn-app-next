"use client";

import React from "react";

export default function ProfileEntriesScreen() {
  const displayNameDesktop = "Jesse von Pearl";
  const displayNameMobile = "Jesse von Pearl";

  // Canon assets you gave
  const DT_RAIL_IMG = "/dt-elements/dt-nav-box.png";
  const DT_ENTRY_BOX = "/dt-elements/entries-box.png";
  const M_ENTRY_BOX = "/m-elements/entries-box.png";

  // Desktop: emoji above + title box below (5 across x 2 rows)
  const desktopEntries = [
    { emoji: "🤖", title: "AI Assistant", outline: "white" },
    { emoji: "🏕️", title: "Camping Trip", outline: "white" },
    { emoji: "🤠", title: "A Day In The\nLife", outline: "white" },
    { emoji: "🐈‍", title: "Ode To\nMiss Kitty", outline: "white" },
    { emoji: "👻", title: "Ghost Story", outline: "black" },
    { emoji: "🕸️", title: "Black Widow", outline: "white" },
    { emoji: "🏍️", title: "Road Trip Across\nAmerica", outline: "white" },
    { emoji: "🎉", title: "Party Pics", outline: "white" },
    { emoji: "🎸", title: "Putting The Band\nBack Together", outline: "white" },
    { emoji: "🐉", title: "Legend of the\nMad Dragon", outline: "white" },
  ];

  // Mobile: emoji left + title right inside box
  const mobileEntries = [
    { emoji: "🤖", title: "AI\nAssistant", outline: "white" },
    { emoji: "🏕️", title: "Camping\nTrip", outline: "white" },
    { emoji: "🤠", title: "A Day In\nThe Life", outline: "white" },
    { emoji: "🐈‍⬛", title: "Ode To\nMiss Kitty", outline: "white" },
    { emoji: "👻", title: "Ghost Story", outline: "black" },
    { emoji: "🏍️", title: "Road Trip\nAcross\nAmerica", outline: "white" },
    { emoji: "🕸️", title: "Black\nWidow", outline: "white" },
    { emoji: "🎉", title: "Party Pics", outline: "white" },
    { emoji: "🎸", title: "Putting\nBand Back\nTogether", outline: "white" },
    { emoji: "🐉", title: "Legend of\nthe Mad\nDragon", outline: "white" },
  ];

  // Measure the REAL rail image width and anchor layout to it.
  const railImgRef = React.useRef(null);
  const [railW, setRailW] = React.useState(210); // fallback only until image loads

  const onRailLoad = () => {
    const el = railImgRef.current;
    if (!el) return;
    // Use rendered width (respects responsive scaling if any)
    const w = Math.round(el.getBoundingClientRect().width);
    if (w > 50) setRailW(w);
  };

  // Pager (visual only)
  const [page, setPage] = React.useState(1);

  return (
    <div className="pnEntries">
      <style>{`
        .pnEntries{
          --stroke:
            -2px 0 #000, 2px 0 #000, 0 -2px #000, 0 2px #000,
            -1px -1px #000, 1px -1px #000, -1px 1px #000, 1px 1px #000;
          min-height: 100vh;
          background: transparent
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
          padding-bottom: 0px;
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

        /* REAL rail art (layout anchor) */
        .railImg{
          display:block;
          width:auto;
          height:auto;
          max-width: 260px; /* safety only; real width comes from image */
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

        .entriesWrap{
          position:relative;
          z-index:40;
          margin-top: 10px;
          margin-bottom: -30px;
          margin-left: calc(var(--railWpx) + 18px); /* anchored to real rail size */
          margin-right: 22px;
        }

        .entriesGrid{
          display:grid;
          grid-template-columns: repeat(5, 1fr);
          column-gap: 28px;
          row-gap: 48px;
          align-items:start;
        }

        .entry{
          display:flex;
          flex-direction:column;
          align-items:center;
          gap: 12px;
        }

        .emojiBig{
          font-size: 138px;
          line-height: 1;
          user-select:none;
          transform: translateY(2px);
        }
        /* twemoji-ish outline: white for most, black for ghost */
        .emojiBig.white{
          text-shadow:
            -3px 0 #fff, 3px 0 #fff, 0 -3px #fff, 0 3px #fff,
            -2px -2px #fff, 2px -2px #fff, -2px 2px #fff, 2px 2px #fff;
        }
        .emojiBig.black{
          text-shadow:
            -3px 0 #000, 3px 0 #000, 0 -3px #000, 0 3px #000,
            -2px -2px #000, 2px -2px #000, -2px 2px #000, 2px 2px #000;
        }

        .entryBox{
          width: 100%;
          height: 82px;
          background-image: url(${DT_ENTRY_BOX});
          background-size: 100% 100%;
          background-repeat: no-repeat;
          display:flex;
          align-items:center;
          justify-content:center;
          text-align:center;
          padding: 8px 10px;
          border: 2px solid rgba(0,0,0,0.55);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
          color:#0b0b0b;
          font-weight: 800;
          font-size: 21px;
          line-height: 1.05;
          white-space: pre-line;
          user-select:none;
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

          .entriesTitle{
            text-align:center;
            font-size: 40px;
            font-weight: 800;
            margin: 6px 0 10px;
            text-shadow: var(--stroke);
          }

          .mEntriesGrid{
            margin: 0 10px;
            display:grid;
            grid-template-columns: 1fr 1fr;
            gap: 14px;
            position: relative;
            z-index: 40;
          }

          .mEntriesTile{
            height: 120px;
            background-image: url(${M_ENTRY_BOX});
            background-size: 100% 100%;
            background-repeat: no-repeat;
            border: 2px solid rgba(0,0,0,0.6);
            box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
            display:grid;
            grid-template-columns: 52px 1fr;
            align-items:center;
            padding: 8px 10px;
            padding-left: 6px;
            gap: 12px;
            color:#0b0b0b;
            font-weight: 900;
            user-select:none;
          }

          .mEntriesTile >:first-child{justify-self: center;}

          .mEntriesTile >:nth-child(2){
          display:block;
          justify-self: start
          text-align: left;
          width: 100%;
          padding:-left: 6px;
          }

          .mEmoji{
            font-size: 60px;
            line-height: 1;
            justify-self:center;
            margin-left:20px;
          }
          .mEmoji.white{
            text-shadow:
              -2px 0 #fff, 2px 0 #fff, 0 -2px #fff, 0 2px #fff,
              -1px -1px #fff, 1px -1px #fff, -1px 1px #fff, 1px 1px #fff;
          }
          .mEmoji.black{
            text-shadow:
              -2px 0 #000, 2px 0 #000, 0 -2px #000, 0 2px #000,
              -1px -1px #000, 1px -1px #000, -1px 1px #000, 1px 1px #000;
          }

          .mLabel{
            font-size: 20px;
            line-height: 1.05;
            white-space: pre-line;
            display: block;
            text-align: left;
            padding-left: 0px;
          }
            .entriesEmoji{
            position: relative;
            left:4px;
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
        <section className="desktop" aria-label="Profile entries desktop">

          <section className="entriesWrap" aria-label="Entries grid">
            <div className="entriesGrid">
              {desktopEntries.map((e) => (
                <div className="entry" key={e.title}>
                  <div className={`emojiBig ${e.outline}`}>{e.emoji}</div>
                  <div className="entryBox">{e.title}</div>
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
        <section className="mobile" aria-label="Profile entries mobile">

          <div className="entriesTitle">Entries</div>

          <div className="mEntriesGrid" aria-label="Mobile entries grid">
            {mobileEntries.slice(0, 8).map((e) => (
              <div className="mEntriesTile" key={e.title}>
                <div className={`mEmoji ${e.outline}`}>{e.emoji}</div>
                <div className="mLabel">{e.title}</div>
              </div>
            ))}
          </div>

          <div className="viewMore">View More</div>

        </section>
      </main>
    </div>
  );
}
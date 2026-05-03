import React from "react";

export default function ProfileVideo() {
  const displayNameDesktop = "Jesse von Pearl";
  const displayNameMobile = "Jesse Von Presley";

  // ✅ corrected based on your note (no dt- prefix for the box art)
  const DT_BOX = "/dt-elements/about-video-box.png";
  const DT_VIDEO = "/dt-elements/dt-video-content.png";
  const M_BOX = "/m-elements/video-box.png";
  const M_VIDEO = "/m-elements/m-video-content.png";

  return (
    <div className="pnvideo">
      <style>{`
        .pnvideo{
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
          width:210px;
          z-index:50;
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
        .railItem.active{ font-weight:800; }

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

        /* IMPORTANT: give the block a height so DT_VIDEO can show even if DT_BOX fails */
        .videoBlock{
          position:relative;
          margin-left:235px;
          margin-right:18px;
          margin-top:0px;
          z-index:40;
          min-height: 430px; /* prevents "nothing shows" when box art is missing */
        }

        .dtBox{
        position:absolute;
        left:-2%;
        top:0;
          width:102%;
          display:block;
          border:0;
          user-select:none;
          pointer-events:none;
          z-index:1;
        }

        /* Overlay content image */
        .dtVideo{
          position:relative;
          left: 16px;
          top: 16px;
          width: calc(100% - 200px);   /* leaves right panel space */
          height: calc(100% - 32px);
          object-fit: cover;
          display:block;
          border: 2px solid rgba(0,0,0,0.8);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
          user-select:none;
          pointer-events:none;
          z-index:2;
        }

        .playHotspot{
          position:absolute;
          left: 16px;
          top: 16px;
          width: calc(100% - 372px);
          height: calc(100% - 32px);
          cursor: pointer;
          background: transparent;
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
          .mobile{ display:block; padding-bottom: 96px; }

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

          .mBlock{
            margin: 0 10px;
            position: relative;
            min-height: 540px; /* ensures overlay shows even if box art fails */
          }
          .mBox{
            width:100%;
            display:block;
            border:0;
            user-select:none;
            pointer-events:none;
          }
          .mVideo{
            position:absolute;
            left: 0;
            top: 0;
            width:100%;
            height: auto;
            display:block;
            user-select:none;
            pointer-events:none;
            z-index: 40;
          }

          .mPlayHotspot{
            position:absolute;
            left: 0;
            top: 0;
            width:100%;
            height: calc(100% - 120px);
            background: transparent;
            cursor:pointer;
          }
        }

        .mobile{ display:none; }
      `}</style>

      <main className="content">
        <section className="desktop" aria-label="Profile video desktop">

          <section className="videoBlock" aria-label="Video block">
            <img className="dtBox" src={DT_BOX} alt="" />
            <img className="dtVideo" src={DT_VIDEO} alt="" />
            <div className="playHotspot" role="button" tabIndex={0} aria-label="Play video" />
          </section>
        </section>

        <section className="mobile" aria-label="Profile video mobile">

          <div className="mBlock" aria-label="Mobile video block">
            <img className="mBox" src={M_BOX} alt="" />
            <img className="mVideo" src={M_VIDEO} alt="" />
            <div className="mPlayHotspot" role="button" tabIndex={0} aria-label="Play video" />
          </div>

        </section>
      </main>
    </div>
  );
}
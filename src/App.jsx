"use client";

import AppRouter from "./AppRouter.jsx";
import ProfilePhotos from "./screens/ProfilePhotos.jsx";
import ProfilePage2 from "./screens/ProfilePage2.jsx";
import ProfileVideo from "./screens/ProfileVideoScreen.jsx";
import ProfileEntriesScreen from "./screens/ProfileEntriesScreen.jsx";
import ProfileRecsScreen from "./screens/ProfileRecsScreen.jsx";
import DiscoLanding from "./screens/DiscoLanding.jsx";
import React from "react";
import {Link} from "react-router-dom"
const PREVIEW = "desktop"; // switch to "mobile" when needed
function ProfileLandingScreen() {
  // CANON asset paths (served from /public)
  const DESKTOP_HERO = "/dt-elements/dt-profile-pic.png";
  const MOBILE_HERO = "/dt-elements/m-profile-pic.jpg";

  // CANON display name for this build
  const displayNameDesktop = "Jesse von Pearl";
  const displayNameMobile = "Jesse von Pearl"; // change when your mobile canon name art is updated

  const profileLinks = ["Photos", "About", "Video", "Entries", "Recs"];

  return (
    <div className="pnProland">
      <div
  style={{
    position: "fixed",
    inset: 0,
    zIndex: 0,
    background: "linear-gradient(115deg, #07131d 12%, #0b4464 35%, #178ec5 78%, #25a7e3"
  }}
/>
<div style={{ position: "relative", zIndex: 1 }}>
      <style>{`
      
        .pnProland{
          --stroke:
            -2px 0 #000, 2px 0 #000, 0 -2px #000, 0 2px #000,
            -1px -1px #000, 1px -1px #000, -1px 1px #000, 1px 1px #000;
          min-height:auto;
          background: linear-gradient(115deg, #07131d 12%, #0b4464 35%, #178ec5 78%, #25a7e3 100%);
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
          border-bottom: 1px solid rgba(255,255,255,0.85); /* underline */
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
          justify-content:space-evenly;
          flex:1;
          margin:0 14px 0 0;
          padding-left:54px
        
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
        
        /* Put content EXACTLY below the underline (44px bar + 1px underline) */
        .content{
          padding-top:0px;
          min-height:auto;
        }

        /* DESKTOP LAYOUT */
        .desktop{
          position:relative;
          display:block;
        }

        .heroWrap{
          position:relative;
          border-right:17px solid transparent; /* scrollbar gutter from comp */
          margin:0;
          padding:0;
        }

        /* Remove the visible "box": no background, no border box around the image */
        .heroImg{
          width: calc(100% - -22px);
          display:block;
          margin:0;
          margin-top: -2px;
          padding:0;
          background: transparent;
          border: 0;                  /* <-- this kills the subtle outline */
          outline: 0;
        }

        .nameDesk{
          position:fixed;
          top:56px;
          left:14px;
          z-index:30;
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
          top:76px; /* tuned toward comp */
          left:6px;
          width:210px;
          z-index:40;
        }
        
        .railText{
        position:absolute;
        left:6px;
        width:210px;
        }

        .photosText {top:10px;}
        .aboutText {top:84px;}
        .videoText {top:158px;}
        .entriesText {top:232px;}
        .recsText {top:305px;}

        .railBox{
          background: linear-gradient(135deg, rgba(3,27,43,0.92), rgba(0,135,170,0.88));
          border: 1px solid rgba(255,255,255,0.55);
          box-shadow: inset 0 0 0 1px rgba(0,0,0,0.35);
          padding: 10px 16px 14px;
        }
        .railBox button{
          width:100%;
          display:block;
          text-align:left;
          background:transparent;
          border:0;
          color:#fff;
          padding: 10px 0;
          font-size:27px;
          text-shadow: var(--stroke);
          cursor:default;
        }

.railHit {
  position: absolute;
  display: block;
  z-index: 20;
  background: transparent;
  text-decoration: none;
  cursor: pointer;
}

/* temporary starter positions — adjust as needed */
.railPhotos {
  left: 0;
  top: 0;
  width: 160px;
  height: 60px;
}

.railAbout {
  left: 0;
  top: 68px;
  width: 160px;
  height: 60px;
}

.railEntries {
  left: 0;
  top: 204px;
  width: 160px;
  height: 60px;
}

.railRecs {
  left: 0;
  top: 283px;
  width: 160px;
  height: 60px;
}

#photos scroll-margin-top: 200px;
}
#about,
#entries,
#recs {
  scroll-margin-top: 100px;
}

html {
  scroll-behavior: smooth;
}

        .cta,
        .cta-message,
        .cta-subscribe{
        display: none !important;
      }

        .ctaStack{
          margin-top:8px;
          display:grid;
          gap:6px;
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
         
        .bottomPad{
          height:0px;
          border-right:17px solid transparent;
        }

        /* MOBILE LAYOUT */
      @media (max-width: 900px){
  .topbar{
    height:34px;
    padding-top: env(safe-area-inset-top, 0px);
  }

  .topbarInner{
    height:34px;
    padding:0 6px;
  }

  .brand{
    font-size:24px;
    max-width:44%;
    overflow:hidden;
  }

  .deskNav{ display:none; }
  .menu{ display:none; }
  .leftRail{ display:none; }

  .mobileIcons{
    position:absolute;
    inset:0 0 0 0;
    display:block;
    pointer-events:none;
  }

  .mobileIcons{
  position:absolute;
  inset:0 0 0 0;
  display:block;
  pointer-events:none;
}

.mobileIcons > .mHome{
  position:absolute !important;
  left:50% !important;
  <top:50></top:50>% !important;
  transform:translate(-200px) !important;
  pointer-events:auto;
}

.mobileIcons > .mobileUtils{
  position:static !important;
  width:0 !important;
  height:0 !important;
}

.mobileIcons > .mobileUtils > .mStar{
  position:absolute !important;
  left:-143px !important;
  top:50% !important;
  transform:translateY(-50%) !important;
  pointer-events:auto;
}

.mobileIcons > .mobileUtils > .mMail{
  position:absolute !important;
  right:54px !important;
  top:50% !important;
  transform:translateY(-50%) !important;
  pointer-events:auto;
}

.mobileIcons > .mMenuBtn{
  position:absolute !important;
  right:-4px !important;
  top:50% !important;
  transform:translateY(-50%) !important;
  pointer-events:auto;
}

.mHero{
            width: calc(100% - 20px);
            margin: 0 10px;
            display:block;
            border: 0;
            background: transparent;
          }

  .mIcon{
    width:28px;
    height:20px;
    border:0;
    background:transparent;
    color:#fff;
    display:grid;
    place-items:center;
    text-shadow: var(--stroke);
    font-size:16px;
    padding:0;
    margin:0;
  }

  .mobileIcons .mIcon img{
    display:block;
    width:100%;
    height:100%;
    object-fit:contain;
  }

  .content{ padding-top:32px; }

  .desktop{ display:none !important; }

  .mobile{
    display:block !important;
    padding-bottom:86px;
    position:relative;
    z-index:1;
  }
}

 .mobileIcons .mIcon img{
    display:block;
    width:90%;
    height:90%;
    object-fit:contain;
  }
 
  .mCtas{
  display:none;
  }
  
@media (max-width: 768px){
  .mCtas{
    position:fixed;
            left:0; 
            right:0;
            bottom:0;
            z-index:900;
            padding: 0 12px calc(10px + env(safe-area-inset-bottom, 0px));
            display:grid;
            grid-template-columns: 1fr 1fr;
            gap:10px;
            align-items:end;
            min-height: 70px;
            pointer-events:none;
  }

  .mCtas::before{
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: -6px;
    bottom: 0;
    background: linear-gradient(to top, rgba(23,123,179,0.98) 0%, rgba(23,123,179,0.98) 62%, rgba(23,123,179,0.55) 82%, rgba(23,123,179,0) 100%);
    pointer-events: none;
  }

  .mMessageBox,
  .mSubscribeBox{
    width: 180px;
    max-width: 45vw;
    display: block;
    margin: 0 auto;
    justify-self: center;
    position: relative;
    z-index: 2;
  }
}

@media (max-width: 768px){
  .profileScroll{
    overscroll-behavior-y: contain;
    -webkit-overflow-scrolling: touch;
    -webkit-tap-highlight-color: transparent;
  }
}

/* Hide mobile block on desktop explicitly */
.mobile{
  display: none;
}
      `}</style>

      {/* TOP NAV */}
      <header className="topbar">
  <div className="topbarInner">
    <div className="brand">ProsatioN</div>

    <nav className="deskNav" aria-label="Primary">
      <Link to="/home" className="navLink">Home</Link>
      <Link to="/discovery" className="navLink">Discovery</Link>
      <a href="#events">Events</a>
      <a href="#associate">Associate</a>
      <a href="#relays">Relays</a>
    </nav>

    <div className="menu" aria-hidden="true">☰</div>

   <div className="mobileIcons" aria-label="Mobile icons">
  <Link to="/home" className="mIcon mHome" aria-label="Home">
    <img src="/m-elements/home.png" alt="" />
  </Link>

  <div className="mobileUtils">
  <Link to="/discovery" className="mIcon mStar" aria-label="Discovery">
    <img src="/m-elements/disco-star.png" alt="" />
  </Link>

    <button className="mIcon mMail" type="button" aria-label="Message">
      <img src="/m-elements/mail.png" alt="" />
    </button>
  </div>

  <button className="mIcon mMenuBtn" type="button" aria-label="Menu">
    <img src="/m-elements/menu.png" alt="" />
  </button>
</div>
  </div>
</header>

<main className="profileScroll">
      <div className="content">
        {/* DESKTOP */}
        <section className="desktop" aria-label="Profile landing desktop"style={{marginBottom:-200, display: PREVIEW === "desktop"? "block": "none"}}>
          <div className="heroWrap">
            <h1 className="nameDesk"style={{position:"fixed", 
              top:56,left:14, zIndex:5}}
            >
              {displayNameDesktop}
              </h1>
            <aside className="leftRail" aria-label="Profile rail"style={{position:"fixed",top:20,left:6,zIndex:60}}>  
              <aside className="leftRail">

  <img
    src="/dt-elements/dt-nav-box.png"
    alt=""
    style={{ width:180, display: "block" }}
  />

  <img
    src="/dt-elements/dt-message-box.png"
    alt=""
    style={{ width:180, display: "block", marginTop: 8 }}
  />

  <img
    src="/dt-elements/dt-subscribe-box.png"
    alt=""
    style={{ width:180, display: "block", marginTop: 6 }}
  />

   <img
    src="/dt-elements/text-about.png"
    alt=""
    className="railText aboutText"
  />

   <img
    src="/dt-elements/text-photos.png"
    alt=""
    className="railText photosText"
  />

 <img
    src="/dt-elements/text-video.png"
    alt=""
    className="railText videoText"
  />

   <img
    src="/dt-elements/text-entries.png"
    alt=""
    className="railText entriesText"
  />

   <img
    src="/dt-elements/text-recs.png"
    alt=""
    className="railText recsText"
  />

   <a className="railHit railPhotos" href="#photos" aria-label="Photos"></a>
<a className="railHit railAbout" href="#about" aria-label="About"></a>
<a className="railHit railEntries" href="#entries" aria-label="Entries"></a>
<a className="railHit railRecs" href="#recs" aria-label="Recs"></a>

</aside>
            </aside>

            <img className="heroImg" src={DESKTOP_HERO} alt="" />
          </div>

        </section>

        {/* MOBILE */}
        <section className="mobile" style={{ display:PREVIEW === "mobile"? "block": "none", paddingTop: 64, position: "relative", zIndex:1 }} aria-label="Profile landing mobile">
          <h1 className="nameMobile" style={{position:"fixed", top:32, left: 0, right: 0, textAlign: "center", fontSize: 50, 
          whiteSpace: "nowrap",
        overflow: "hidden",
      textOverflow: "ellipsis",
    WebkitTextSizeAdjust: "none",
  zIndex: 5 }}
          >{displayNameMobile}</h1>
          <img className="mHero" src={MOBILE_HERO} alt="" style={{ position: "relative", zIndex: 40}} />

      </section>
      <div className="mCtas" aria-label="Mobile actions" style={{position: "fixed", zIndex: 80 }}>
        <img src="/m-elements/m-message-box.png" className="mMessageBox" alt="Message" />
        <img src="/m-elements/m-subscribe-box.png" className="mSubscribeBox" alt="Subscribe" />
          </div>

        <main className="profileScroll">
        <div id="photos">
        <ProfilePhotos />
        </div>

        <div id="about">
        <ProfilePage2 />
        </div>
      
        <ProfileVideo />
        
        <div id="entries">
        <ProfileEntriesScreen />
        </div>
        
        <div id="recs">
        <ProfileRecsScreen />
        </div>

        </main>
        </div>
      </main>
    </div>
    </div> 
  );
}
export default function App() {
  return <AppRouter ProfileScreen={ProfileLandingScreen} />;
}

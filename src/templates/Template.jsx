"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
const PREVIEW = "desktop"; // switch to "mobile" when needed
const MOBILE_DASH_ITEMS = [
  { label: "Profile", route: "/profile" },
  { label: "Associate", route: "/associate" },
  { label: "Relays", route: "/relays" },
  { label: "Perch", route: "/perch" },
  { label: "Rec Room", route: "/rec-room" },
  { label: "Discovery", route: "/discovery" },
  { label: "Spotlight", route: "/spotlight" },
  { label: "Events", route: "/events" },
  { label: "Overview", route: "/overview" },
  { label: "Upload", route: "/upload" },
];
export default function DiscoLanding() {  
  const [isDashMenuOpen, setIsDashMenuOpen] = useState(false);
  const [dashBarHeight, setDashBarHeight] = useState(0);
  const dashBarRef = useRef(null);

  useEffect(() => {
    setIsDashMenuOpen(false);
  }, []);

  useLayoutEffect(() => {
    const el = dashBarRef.current;
    if (!el) return;

    const measure = () => {
      setDashBarHeight(el.getBoundingClientRect().height);
    };

    measure();

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(el);
    }

    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      if (ro) ro.disconnect();
    };
  }, []);

  const handleDashToggle = () => {
    setIsDashMenuOpen((prev) => !prev);
  };

  const handleDashItemClick = (route) => {
    setIsDashMenuOpen(false);
    window.location.href = route;
  };
  // CANON asset paths (served from /public)
 

  // CANON display name for this build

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
          font-size:36px;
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
    font-size:28px;
    max-width:44%;
    overflow:hidden;
  }

  .deskNav{ display:none; }
  .menu{ display:none; }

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
  right: 175px !important;
  left: auto  !important;
  top: 5px !important;
  transform:translate(-50%,) !important;
  pointer-events:auto;
}

.mobileIcons > .mobileUtils{
  position:static !important;
  width:0 !important;
  height:0 !important;
}

.mobileIcons > .mobileUtils > .mMail{
  position:absolute !important;
  right:60px !important;
  top:50% !important;
  transform:translateY(-50%) !important;
  pointer-events:auto;
}

.mobileIcons > .mMenuBtn{
  position:absolute !important;
  right: 4px !important;
  top:50% !important;
  transform:translateY(-50%) !important;
  pointer-events:auto;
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

.mobileIcons > .mobileUtils{
  position:static !important;
  width:0 !important;
  height:0 !important;
}

.mobileIcons > .mobileUtils > .mStar{
  position:absolute !important;
  right: 118px !important;
  top:5px !important;
  transform:none !important;
  pointer-events:auto;
}

.mobileIcons > .mobileUtils > .mMail{
  position:absolute !important;
  right:60px !important;
  top:50% !important;
  transform:translateY(-50%) !important;
  pointer-events:auto;
}

.mobileIcons > .mMenuBtn{
  position:absolute !important;
  right: 4px !important;
  top:50% !important;
  transform:translateY(-50%) !important;
  pointer-events:auto;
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
    width:100%;
    height:100%;
    object-fit:contain;
  }
}

        /* MOBILE BOTTOM DASH MENU */
        .mobileDashMenu{
          position:relative;
          z-index:1100;
          pointer-events:none;
        }

        .mobileDashMenu__bar{
          position:fixed;
          left:0;
          right:0;
          bottom:0;
          width:100%;
          max-width:100vw;
          z-index:1102;
          pointer-events:none;
          overflow:hidden;
        }

        .mobileDashMenu__barSkin{
          display:block;
          width:100%;
          height:auto;
          pointer-events:none;
          user-select:none;
          -webkit-user-drag:none;
        }

        .mobileDashMenu__toggle{
          position:absolute;
          inset:0;
          width:100%;
          height:100%;
          border:0;
          background:transparent;
          padding:0;
          margin:0;
          cursor:pointer;
          pointer-events:auto;
          -webkit-tap-highlight-color:transparent;
        }

        .mobileDashMenu__panel{
          position:fixed;
          left:0;
          right:0;
          width:100%;
          max-width:100vw;
          z-index:1101;
          pointer-events:none;
          overflow:hidden;
        }

        .mobileDashMenu__panelSkin{
          display:block;
          width:100%;
          height:auto;
          pointer-events:none;
          user-select:none;
          -webkit-user-drag:none;
        }

        .mobileDashMenu__grid{
          position:absolute;
          inset:0;
          display:grid;
          grid-template-columns:1fr 1fr;
          grid-template-rows:repeat(5, 1fr);
          grid-auto-flow: column;
          width:100%;
          height:100%;
          pointer-events:none;
        }

        .mobileDashMenu__item{
          width:100%;
          height:100%;
          border:0;
          background:transparent;
          padding:0;
          margin:0;
          pointer-events:auto;
          cursor:pointer;
          display:flex;
          align-items:center;
          justify-content:center;
          -webkit-tap-highlight-color:transparent;
        }

        .mobileDashMenu__label{
          pointer-events:none;
          color:#fff;
          font-family:Arial, Helvetica, sans-serif;
          font-size:16px;
          line-height:1.1;
          text-align:center;
          white-space:nowrap;
          overflow:hidden;
          text-overflow:ellipsis;
          padding:0 8px;
        }

        @media (min-width: 901px){
          .mobileDashMenu{
            display:none !important;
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
      <a href="#home">Home</a>
      <a href="#discovery">Discovery</a>
      <a href="#events">Events</a>
      <a href="#associate">Associate</a>
      <a href="#relays">Relays</a>
    </nav>

    <div className="menu" aria-hidden="true">☰</div>

   <div className="mobileIcons" aria-label="Mobile icons">
  <button className="mIcon mHome" type="button" aria-label="Home">
    <img src="/m-elements/home.png" alt="" />
  </button>

  <div className="mobileUtils">
    <button className="mIcon mStar" type="button" aria-label="Favorite">
      <img src="/m-elements/disco-star.png" alt="" />
    </button>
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
       

        {/* MOBILE */}
       
      
        </div>
      </main>

      <div className="mobileDashMenu">
        {isDashMenuOpen && (
          <div
            id="mobile-dash-menu-panel"
            className="mobileDashMenu__panel"
            style={{ bottom: `${dashBarHeight}px` }}
          >
            <img
              src="/disco/m-tab-expanded.png"
              alt=""
              aria-hidden="true"
              className="mobileDashMenu__panelSkin"
            />

            <div
              className="mobileDashMenu__grid"
              role="menu"
              aria-label="Dashboard and Showcase menu"
            >
              {MOBILE_DASH_ITEMS.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  className="mobileDashMenu__item"
                  role="menuitem"
                  onClick={() => handleDashItemClick(item.route)}
                >
                  <span className="mobileDashMenu__label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mobileDashMenu__bar" ref={dashBarRef}>
          <img
            src="/disco/m-tab-collapsed.png"
            alt=""
            aria-hidden="true"
            className="mobileDashMenu__barSkin"
          />

          <button
            type="button"
            className="mobileDashMenu__toggle"
            onClick={handleDashToggle}
            aria-expanded={isDashMenuOpen}
            aria-controls="mobile-dash-menu-panel"
            aria-label={isDashMenuOpen ? "Collapse bottom menu" : "Expand bottom menu"}
          />
        </div>
      </div>
    </div>
    </div>
  );
}

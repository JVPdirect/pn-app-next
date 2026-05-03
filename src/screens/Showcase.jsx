"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
const PREVIEW = "desktop"; // switch to "mobile" when needed
const MOBILE_DASH_ITEMS = [
  { label: "Profile", route: "/" },
  { label: "Relays", route: "/" },
  { label: "Get App", route: "/" },
  { label: "Home", route: "/" },
  { label: "PN Guide", route: "/" },
  { label: "Discovery", route: "/" },
  { label: "Explore", route: "/" },
  { label: "Creatives", route: "/" },
  { label: "Overview", route: "/" },
  { label: "Upload", route: "/" },
];

const heartIcon = "/dt-elements/heart.png";
const commentIcon = "/dt-elements/comment-tab.png";

const makeImages = (letter, count) =>
  Array.from({ length: count }, (_, index) => `/showfull/${letter}${index + 1}.png`);

const posts = [
  {
    id: "a",
    username: "Username 1",
    profileThumb: "/showpro/pro-a.png",
    desktopCover: "/showcase-dt/crop-a.png",
    mobileCover: "/showcase-m/cropped-a.png",
    openImages: makeImages("a", 10),
    caption:
      "Some favorites from the collection, many of these are from magazines, the cover photo being from Easyrider November, 1980",
  },
  {
    id: "b",
    username: "Username 2",
    profileThumb: "/showpro/pro-b.png",
    desktopCover: "/showcase-dt/crop-b.png",
    mobileCover: "/showcase-m/cropped-b.png",
    openImages: makeImages("b", 2),
    caption: "A short placeholder caption for this Showcase post.",
  },
  {
    id: "c",
    username: "Username 3",
    profileThumb: "/showpro/pro-c.png",
    desktopCover: "/showcase-dt/crop-c.png",
    mobileCover: "/showcase-m/cropped-c.png",
    openImages: makeImages("c", 1),
    caption: "Single image post placeholder.",
  },
  {
    id: "d",
    username: "Username 4",
    profileThumb: "/showpro/pro-d.png",
    desktopCover: "/showcase-dt/crop-d.png",
    mobileCover: "/showcase-m/cropped-d.png",
    openImages: makeImages("d", 4),
    caption:
      "This is a longer placeholder caption meant to prove the More and Less behavior. It should collapse in the normal view and expand over the image area when the user opens the full text treatment.",
  },
  {
    id: "e",
    username: "Username 5",
    profileThumb: "/showpro/pro-e.png",
    desktopCover: "/showcase-dt/crop-e.png",
    mobileCover: "/showcase-m/cropped-e.png",
    openImages: makeImages("e", 3),
    caption: "Another clean image-first Showcase placeholder caption.",
  },
  {
    id: "f",
    username: "Username 6",
    profileThumb: "/showpro/pro-f.png",
    desktopCover: "/showcase-dt/crop-f.png",
    mobileCover: "/showcase-m/cropped-f.png",
    openImages: makeImages("f", 2),
    caption: "Short caption here.",
  },
  {
    id: "g",
    username: "Username 7",
    profileThumb: "/showpro/pro-g.png",
    desktopCover: "/showcase-dt/crop-g.png",
    mobileCover: "/showcase-m/cropped-g.png",
    openImages: makeImages("g", 5),
    caption:
      "Placeholder caption with enough length to test the expanded caption overlay treatment without introducing any extra social-feed clutter or metadata.",
  },
  {
    id: "h",
    username: "Username 8",
    profileThumb: "/showpro/pro-h.png",
    desktopCover: "/showcase-dt/crop-h.png",
    mobileCover: "/showcase-m/cropped-h.png",
    openImages: makeImages("h", 3),
    caption: "Simple caption for layout checking.",
  },
  {
    id: "i",
    username: "Username 9",
    profileThumb: "/showpro/pro-i.png",
    desktopCover: "/showcase-dt/crop-i.png",
    mobileCover: "/showcase-m/cropped-i.png",
    openImages: makeImages("i", 3),
    caption:
      "A longer placeholder caption for testing. This should show a More control when clipped, then expand into the darker overlay over the image area.",
  },
  {
    id: "j",
    username: "Username 10",
    profileThumb: "/showpro/pro-j.png",
    desktopCover: "/showcase-dt/crop-j.png",
    mobileCover: "/showcase-m/cropped-j.png",
    openImages: makeImages("j", 2),
    caption: "Final placeholder caption.",
  },
];

const dashTopItems = ["", "Profile", "Relays", "Get App", "Home", "PN Guide"];
const dashBottomItems = ["", "Discovery", "Explore", "Creatives", "Overview", "Upload"];

function shufflePosts(source) {
  const copy = [...source];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
return copy;
}

export default function DiscoLanding() {  
  const navigate = useNavigate();
  const [isMobileView, setIsMobileView] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(max-width: 900px)").matches;
    }
    return false;
  });
  const [isDashMenuOpen, setIsDashMenuOpen] = useState(false);
  const [dashBarHeight, setDashBarHeight] = useState(0);
  const dashBarRef = useRef(null);
  const [pool, setPool] = useState(() => shufflePosts(posts));
  const [visibleCount, setVisibleCount] = useState(5);
  const [openPost, setOpenPost] = useState(null);
  const [openIndex, setOpenIndex] = useState(0);
  const [captionExpanded, setCaptionExpanded] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const visiblePosts = useMemo(() => pool.slice(0, visibleCount), [pool, visibleCount]);

  const openHasMultiple = openPost?.openImages.length > 1;
  const openImage = openPost ? openPost.openImages[openIndex] : "";

  useEffect(() => {
    setIsDashMenuOpen(false);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 900px)");
    const handleMediaChange = (e) => setIsMobileView(e.matches);
    mediaQuery.addListener(handleMediaChange);
    return () => mediaQuery.removeListener(handleMediaChange);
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

  const handleDiscoveryNavClick = (event) => {
    event.preventDefault();
    navigate("/discovery");
  };

   function openShowcasePost(post) {
    setOpenPost(post);
    setOpenIndex(0);
    setCaptionExpanded(false);

    window.history.pushState({ showcaseOpen: true }, "");
  }

  function closeShowcasePost() {
    setOpenPost(null);
    setOpenIndex(0);
    setCaptionExpanded(false);
  }

  function showPreviousImage() {
    if (!openPost || !openHasMultiple) return;

    setOpenIndex((current) =>
      current === 0 ? openPost.openImages.length - 1 : current - 1
    );
  }

  function showNextImage() {
    if (!openPost || !openHasMultiple) return;

    setOpenIndex((current) =>
      current === openPost.openImages.length - 1 ? 0 : current + 1
    );
  }

  function loadMorePosts() {
    if (visibleCount < pool.length) {
      setVisibleCount((current) => Math.min(current + 5, pool.length));
      return;
    }

    setPool((current) => [...current, ...shufflePosts(posts)]);
    setVisibleCount((current) => current + 5);
  }

  function handleTouchEnd(event) {
    if (touchStartX === null || !openHasMultiple) return;

    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 45) {
      if (difference > 0) showNextImage();
      else showPreviousImage();
    }

    setTouchStartX(null);
  }

  useEffect(() => {
    function handlePopState() {
      if (openPost) closeShowcasePost();
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [openPost]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (!openPost) return;

      if (event.key === "Escape") closeShowcasePost();
      if (event.key === "ArrowLeft") showPreviousImage();
      if (event.key === "ArrowRight") showNextImage();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openPost, openIndex]);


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
          width: 100%;
          max-width: 100%;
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
          width: 100%;
          max-width: 100%;
          overflow-x: hidden;
        }

        /* DESKTOP LAYOUT */
        .desktop{
          position:relative;
          display:block;
        }


        /* MOBILE LAYOUT */
      @media (max-width: 900px) {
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

  .content {
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
    padding-top: 32px;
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
          .showcaseHome {
          --pn-stroke:
            -2px -2px 0 #000,
             0px -2px 0 #000,
             2px -2px 0 #000,
            -2px  0px 0 #000,
             2px  0px 0 #000,
            -2px  2px 0 #000,
             0px  2px 0 #000,
             2px  2px 0 #000;
          position: relative;
          width: 100%;
          min-height: 100vh;
          color: #fff;
          font-family: inherit;
        }

        .showcaseDashNav {
          display: none;
        }

        .showcaseFeed {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          padding: 0;
          margin: 0;
        }

        .showcaseFeedPost {
          appearance: none;
          border: 0;
          padding: 0;
          margin: 0;
          background: transparent;
          display: block;
          width: 100%;
          line-height: 0;
          cursor: pointer;
        }

        .showcaseFeedPost + .showcaseFeedPost {
          margin-top: 1px;
        }

        .showcaseFeedPost picture,
        .showcaseFeedPost img {
          display: block;
          width: 100%;
        }

        .showcaseFeedPost img {
          height: auto;
          user-select: none;
        }

        .showcaseViewMore {
          appearance: none;
          border: 0;
          background: transparent;
          color: #fff;
          font: inherit;
          font-size: clamp(26px, 4vw, 42px);
          font-weight: 800;
          text-shadow: var(--pn-stroke);
          padding: 18px 0 42px;
          text-align: center;
          cursor: pointer;
        }

        .showcaseOpenLayer {
          position: fixed;
          inset: 0;
          z-index: 80;
          background: -gradilinearent(125deg, #001116 0%, #006c7a 42%, #24aee0 100%);
          overflow: hidden;
        }

        .showcaseOpenDesktop {
          display: none;
        }

        .showcaseOpenMobile {
          min-height: 100vh;
          height: 100vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          padding-bottom: 84px;
        }

        .showcaseMobileImagePanel {
          position: relative;
          width: 100%;
          min-height: 45vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 150px;
          overflow: hidden;
        }

        .showcaseMobileOpenImage {
          display: block;
          width: 100%;
          max-height: 47vh;
          object-fit: contain;
        }

        .showcaseMobileInfo {
          padding: 26px 16px 0;
          color: #000;
          font-weight: 800;
        }

        .showcaseMobileCaption {
          font-size: 14px;
          line-height: 1.2;
          margin: 0 0 8px;
        }

        .showcaseMobileCaption button,
        .showcaseCaptionText button,
        .showcaseCaptionOverlay button {
          appearance: none;
          border: 0;
          background: transparent;
          color: inherit;
          font: inherit;
          font-weight: 900;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
        }

        .showcaseMobileInfo h2 {
          margin: 0 0 4px;
          font-size: 16px;
          line-height: 1;
        }

        .showcaseMobileControls {
          display: grid;
          grid-template-columns: 42px 42px 1fr 42px 42px;
          align-items: end;
          column-gap: 8px;
        }

        .showcaseMobileThumb {
          width: 38px;
          height: 38px;
          object-fit: cover;
          border: 0;
        }

        .showcaseMobileComment {
          width: 38px;
          align-self: center;
        }

        .showcaseMobileHeart {
          width: 72px;
          align-self: center;
        }

        .showcaseMobileArrows {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          color: #fff;
          text-shadow: var(--pn-stroke);
          font-size: 48px;
          line-height: 1;
          position: relative;
          min-height: 72px;
        }

        .showcaseMobileArrows small {
          position: absolute;
          left: 50%;
          bottom: -18px;
          transform: translateX(-50%);
          color: #000;
          text-shadow: none;
          font-size: 22px;
          font-weight: 900;
          white-space: nowrap;
        }

        .showcaseMobileClose,
        .showcaseCloseButton {
          appearance: none;
          background: transparent;
          border: 0;
          padding: 0;
          line-height: 0;
          cursor: pointer;
          width: 36px;
          height: 36px;
        }

        .showcaseMobileClose {
          display: block;
          width: 50%;
          height: 50%;
          object-fit: contain;
        }

        .showcaseCaptionOverlay {
          position: absolute;
          inset: 0;
          background: rgba(30, 30, 30, 0.68);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 28px;
          z-index: 2;
        }

        .showcaseCaptionOverlay p {
          max-width: 900px;
          font-size: clamp(22px, 3vw, 34px);
          line-height: 1.35;
          font-weight: 800;
          margin: 0;
          text-shadow: 2px 2px 0 #000;
        }

        @media (min-width: 901px) {
          .showcaseHome {
            min-height: calc(100vh - 68px);
          }

          .showcaseDashNav {
            display: block;
            position: fixed;
            left: 10px;
            top: 45px;
            width: 175px;
            z-index: 90;
          }

          .showcaseDashNav button {
           appearance: none;
           -webkit-appearance: none;
           position: relative;
           border: 0;
           background: transparent;
           color: #fff;
           font: inherit;
           font-size: 24px;
           line-height: 1.05;
           font-weight: 600;
           text-shadow: var(--pn-stroke);
           padding: 0;
           margin: 0 2px 0;
           left: 30px;
           cursor: pointer;
            display: block;
            width: fit-content;
            clear: both;
            pointer-events: auto;
         }
          
          .showcaseDashNavImg {
            display: block;
            width: 100%;
            height: auto;
            transform: scaleY(0.98);
            transform-origin: top left;
            pointer-events: none;
          }

          .showcaseDashNavButtons {
  position: absolute;
  left: 0;
  width: 100%;
  pointer-events-none;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

          .showcaseDashNavButtonsTop {
          top: 70px;
      }

          .showcaseDashNavButtonsBottom {
          top: 370px;
      }
         
          .showcaseDashItem {
            appearance: none;
            border: 0;
            border-bottom: 1px solid rgba(190, 210, 185, 0.75);
            width: 100%;
            background: transparent;
            color: #fff;
            display: block;
            text-align: left;
            font: inherit;
            font-size: 32px;
            line-height: 1;
            font-weight: 900;
            padding: 9px 20px;
            text-shadow: var(--pn-stroke);
            cursor: pointer;
          }

          .showcaseDashItem:last-child {
            border-bottom: 0;
          }

          .showcaseDashItemActive {
            font-style: italic;
            background: rgba(0, 45, 48, 0.42);
          }

          .showcaseFeed {
            width: calc(100% - 230px);
            margin-left: 230px;
          }

          .showcaseFeedPost img {
            width: 100%;
            height: auto;
          }

          .showcaseViewMore {
            padding-top: 16px;
            font-size: 38px;
          }

          .showcaseOpenLayer {
            background: linear-gradient(125deg, #001116 0%, #006c7a 42%, #24aee0 100%);
            padding-left: 0px;
            padding-top: 0px;
          }

          .showcaseOpenDesktop {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 180px;
            column-gap: 42px;
            width: calc(100vw - 10px);
            height: 728px;
            padding-right: 30px;
          }

          .showcaseOpenImagePanel {
            position: relative;
            height: 100%;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
          }

          .showcaseOpenImage {
            display: block;
            max-width: 100%;
            max-height: 100%;
            width: auto;
            height: auto;
            object-fit: contain;
          }

         .showcaseOpenInfo {
         position: relative;
         color: #000;
         font-weight: 900;
         padding-top: clamp(52px, 7vh, 82px);
         min-width: 0;
         width: clamp(190px, 12vw, 235px);
         max-width: 210px;
         justify-self: start;
         height: calc(100vh - 68px);
         max-height: calc(100vh - 68px);
         box-sizing: border-box;
         display: flex;
         flex-direction: column;
    }

          .showcaseUserCloseRow {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 18px;
          }

          .showcaseProfileThumb {
            width: 96px;
            height: 96px;
            object-fit: cover;
            border: 0;
          }

          .showcaseCloseButton img{
            display: block;
            width: 75%;
            height: 75%;
            object-fit: contain;
            transform: translateX(-30px);
          }

          .showcaseOpenInfo h2 {
            font-size: 20px;
            line-height: 1.05;
            margin: 10px 0 6px;
          }

          .showcaseCaptionText {
            font-size: 17px;
            line-height: 1.18;
            margin: 0;
            max-width: 235px;
          }

          .showcaseDesktopControls {
          position: static;
          width: 100%;
          max-width: 210px;
          margin-top: auto;
          margin-bottom: -50px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 12px;
         }

          .showcaseArrow {
            appearance: none;
            border: 0;
            background: transparent;
            color: #fff;
            font: inherit;
            font-size: 30px;
            line-height: 1;
            text-shadow: var(--pn-stroke);
            cursor: pointer;
            padding: 0;
          }

          .showcaseCommentIcon {
            width: 42px;
            height: auto;
          }

          .showcaseHeartIcon {
            width: 46px;
            height: auto;
          }

          .showcaseImageCount {
          position: static;
          color: #000;
          font-size: 17px;
          line-height: 1;
          font-weight: 900;
          margin-top: -16px;
          margin-left: 20px;
        }    

          .showcaseOpenMobile {
            display: none;
          }
        }

        @media (min-width: 1500px) {
          .showcaseFeed {
            width: calc(100% - 230px);
            margin-left: 230px;
          }

          .showcaseOpenDesktop {
         display: grid;
         grid-template-columns: minmax(0, 1fr) clamp(220px, 16vw, 280px);
         column-gap: clamp(18px, 2.5vw, 42px);
         width: 100%;
         height: calc(100vh - 68px);
         max-height: calc(100vh - 68px);
         padding: 0 clamp(14px, 2vw, 30px) 0 0;
         box-sizing: border-box;
    }
        }



/* Hide mobile block on desktop explicitly */
.mobile{
  display: none;
}

@media (max-width: 900px) {
  .showcaseDashNav,
  .showcaseDashNavImg,
  .showcaseDashNav button,
  .showcaseOpenDesktop {
    display: none !important;
  }

  .showcaseHome {
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
  }

  .showcaseFeed {
    width: 100% !important;
    max-width: 100% !important;
    margin-left: 0 !important;
    overflow-x: hidden;
  }

  .showcaseFeedPost {
    width: 100% !important;
    max-width: 100% !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
    display: block !important;
    line-height: 0 !important;
  }

  .showcaseFeedPost img {
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    display: block !important;
    object-fit: contain;
  }

  .showcaseOpenLayer {
    position: fixed !important;
    top: 68px !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100vw !important;
    max-width: 100vw !important;
    height: calc(100vh - 68px) !important;
    z-index: 9999 !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .showcaseOpenMobile {
    display: flex !important;
    position: relative;
    width: 100%;
    height: calc(100vh - 68px);
    min-height: 0;
    overflow: hidden;
    flex-direction: column;
    background: linear-gradient(125deg, #001116 0%, #006c7a 42%, #24aee0 100%);
  }
@media (min-width: 901px) {
  .showcaseFeed {
    width: calc(100vw - 185px) !important;
    margin-left: 185px !important;
    align-items: flex-start !important;
    overflow-x: hidden !important;
  }

  .showcaseFeed > * {
    width: 72% !important;
    max-width: 1280px !important;
    align-self: flex-start !important;
  }

  .showcaseFeed img {
    display: block !important;
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
  }
}


  
      `}</style>

      {/* TOP NAV */}
      <header className="topbar">
  <div className="topbarInner">
    <div className="brand">ProsatioN</div>

    <nav className="deskNav" aria-label="Primary">
      <a href="#home">Home</a>
      <a href="#discovery" onClick={handleDiscoveryNavClick}>Discovery</a>
      <a href="#explore">Explore</a>
      <a href="#creatives">Creatives</a>
      <a href="#relays">Relays</a>
    </nav>

    <div className="menu" aria-hidden="true">☰</div>

   <div className="mobileIcons" aria-label="Mobile icons">
  <button className="mIcon mHome" type="button" aria-label="Home">
    <img src="/m-elements/home.png" alt="" />
  </button>

  <div className="mobileUtils">
    <button className="mIcon mStar" type="button" aria-label="Discovery" onClick={() => navigate("/discovery")}>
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

<main className="profileScroll" style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
      <div className="content">
 <main className="showcaseHome">
      {!isMobileView && (
       <aside className="showcaseDashNav">
  <img
    className="showcaseDashNavImg"
    src="/dt-elements/dash-case-nav.png"
    alt=""
    draggable="false"
  />

  <div className="showcaseDashNavButtons showcaseDashNavButtonsTop">
  <button className="dashProfile" type="button">Profile</button>
  <button className="dashRelays" type="button">Relays</button>
  <button className="dashGetApp" type="button">Get App</button>
  <button className="dashHome" type="button">Home</button>
  <button className="dashPNGuide" type="button">PN Guide</button>
</div>

<div className="showcaseDashNavButtons showcaseDashNavButtonsBottom">
  <button className="dashDiscovery" type="button">Discovery</button>
  <button className="dashExplore" type="button">Explore</button>
  <button className="dashCreatives" type="button">Creatives</button>
  <button className="dashOverview" type="button">Overview</button>
  <button className="dashUpload" type="button">Upload</button>
</div>
</aside>
      )}

      <section className="showcaseFeed" aria-label="Showcase feed" style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden', overflowY: 'hidden', background: 'transparent',marginLeft: isMobileView ? '0' : '193px', marginTop: isMobileView ? '0' : "46px", padding: 0, }}>
        {visiblePosts.map((post) => (
          <button
            className="showcaseFeedPost"
            type="button"
            key={`${post.id}-${post.desktopCover}-${post.mobileCover}`}
            onClick={() => openShowcasePost(post)}
            aria-label={`Open ${post.username} Showcase post`}
            style={{
  width: isMobileView ? "100%" : "85%",
  maxWidth: isMobileView ? "100%" : "1280px",
  overflow: "hidden",
  display: "block",
  background: "transparent",
  border: "0",
  padding: "0",
  margin: "0 0 3px 0",
  lineHeight: "0",
}}
          >
            <img src={isMobileView ? post.mobileCover : post.desktopCover} alt="" draggable="false" style={{ width: '100%', maxWidth: '100%', height: 'auto', display: 'block' }} />
          </button>
        ))}

        <button
  className="showcaseViewMore"
  type="button"
  onClick={loadMorePosts}
  style={{
    display: "block",
    width: isMobileView ? "100%" : "85%",
    maxWidth: isMobileView ? "100%" : "1280px",
    background: "transparent",
    border: 0,
    padding: "4px 0 42px",
    margin: 0,
    color: "#fff",
    fontSize: isMobileView ? "30px" : "38px",
    fontWeight: 900,
    textShadow: "var(--pn-stroke)",
    cursor: "pointer",
  }}
>
  View More
</button>
      </section>

      {openPost && (
        <section className="showcaseOpenLayer" aria-label="Opened Showcase post"
        style={
          isMobileView ? {
            position: "fixed",
            top: "35px",
            left: 0,
            right: 0,
            bottom: "38px",
            width: "100vw",
            maxWidth: "100vw",
            zIndex: 80,
            overflow: "hidden",
            boxSizing: "border-box",
            margin: 0,
            padding: 0,
            background: "linear-gradient(125deg, #001116 0%, #006c7a 42%, #24aee0 100%)",
            touchAction: "pan-x",
            overscrollBehavior: "none",
          } :undefined


        }
        >
          {!isMobileView && (
            <div
  className="showcaseOpenDesktop"
  style={{
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 170px",
    columnGap: "22px",
    position: "absolute",
    left: "185px",
    right: "1px",
    top: "0",
    bottom: "0",
    height: "auto",
    width: "auto",
    maxWidth: "none",
    maxHeight: "100%",
    boxSizing: "border-box",
    overflow: "hidden",
  }}
>
            <div className="showcaseOpenImagePanel"
            style={{position: "relative", height: "calc(100vh - 76px)", transform: "translateY(60px)", maxHeight: "calc(100vh - 76px)", width: "100%", display: "grid", boxSizing: "border-box", placeItems: "center", overflow: "hidden" }}>
              <img
                className="showcaseOpenImage"
                src={openImage}
                alt=""
                draggable="false"
                style={{display: "block", width: "100%", height: "calc(100vh - 76px)", objectFit: "contain", objectPosition: "center center", }}
              />

              {captionExpanded && (
                <div className="showcaseCaptionOverlay"
                style={{
    position: "absolute",
    inset: 0,
    background: "rgba(30, 30, 30, 0.68)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "36px 48px",
    zIndex: 5,
    boxSizing: "border-box",
  }}
  >
    <p
  style={{
    margin: 0,
    maxWidth: "92%",
    fontSize: "24px",
    lineHeight: 1.25,
    fontWeight: 800,
    textShadow: "2px 2px 0 #000",
  }}
>
  {openPost.caption}{" "}
  <button type="button" onClick={() => setCaptionExpanded(false)}>
    Less
  </button>
</p>
                </div>
              )}
            </div>

            <aside className="showcaseOpenInfo">
              <div className="showcaseUserCloseRow"
              style={{
                transform: "translateX(40px)"
              }}>
                <img className="showcaseProfileThumb" src={openPost.profileThumb} alt="" />
                <button
                  className="showcaseCloseButton"
                  type="button"
                  onClick={closeShowcasePost}
                  aria-label="Close post"
                >
                  <img src="/disco/xclose.png" alt=""
                  draggable="false" />
                </button>
              </div>

              <h2
              style={{
                transform: "translateX(40px)",
              }}
              >
                {openPost.username}</h2>

              {!captionExpanded && (
                <p className="showcaseCaptionText">
                  {openPost.caption.length > 145
                    ? `${openPost.caption.slice(0, 145)}... `
                    : openPost.caption}
                  {openPost.caption.length > 145 && (
                    <button type="button" onClick={() => setCaptionExpanded(true)}>
                      More
                    </button>
                  )}
                </p>
              )}

              <div className="showcaseDesktopControls">
                {openHasMultiple && (
                  <>
                    <button
                      className="showcaseArrow"
                      type="button"
                      onClick={showPreviousImage}
                      aria-label="Previous image"
                    >
                      ◀
                    </button>

                    <button
                      className="showcaseArrow"
                      type="button"
                      onClick={showNextImage}
                      aria-label="Next image"
                    >
                      ▶
                    </button>
                  </>
                )}

                <img className="showcaseCommentIcon" src={commentIcon} alt="" />
                <img className="showcaseHeartIcon" src={heartIcon} alt="" />
              </div>

              {openHasMultiple && (
                <div className="showcaseImageCount">
                  {openIndex + 1}/{openPost.openImages.length}
                </div>
              )}
            </aside>
          </div>
          )}
          {isMobileView && (

          <div
            className="showcaseOpenMobile"
            style={{
  display: "grid",
  gridTemplateRows: "44vh 1fr auto",
  height: "100%",
  maxHeight: "100%",
  overflow: "hidden",
  boxSizing: "border-box",
}}
            >
            <div
              className="showcaseMobileImagePanel"
              onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)}
              onTouchEnd={handleTouchEnd}
            style={{
              position: "relative",
              height: "58vh",
              minHeight: 0,
              paddingTop: 0,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            >
              <img
                className="showcaseMobileOpenImage"
                src={openImage}
                alt=""
                draggable="false"
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                }}
              />

              {captionExpanded && (
                <div
  className="showcaseCaptionOverlay"
  style={{
    position: "absolute",
    inset: 0,
    background: "rgba(30, 30, 30, 0.68)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "18px",
    zIndex: 5,
    boxSizing: "border-box",
  }}
>
                  <p>
                    {openPost.caption}{" "}
                    <button type="button" onClick={() => setCaptionExpanded(false)}>
                      Less
                    </button>
                  </p>
                </div>
              )}
            </div>

            <div className="showcaseMobileInfo"
            style={{
  position: "relative",
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
  padding: "110px 14px 18px",
  overflow: "hidden",
  boxSizing: "border-box",
}}
            >
             {!captionExpanded && (
  <p
    className="showcaseMobileCaption"
    style={{
  position: "absolute",
  left: "14px",
  right: "14px",
  bottom: "95px",
  fontSize: "16px",
  lineHeight: 1.2,
  margin: 0,
}}
  >
    {openPost.caption.length > 130
      ? `${openPost.caption.slice(0, 130)}... `
      : openPost.caption}

    {openPost.caption.length > 130 && (
      <button type="button" onClick={() => setCaptionExpanded(true)}>
        More
      </button>
    )}
  </p>
)}
          
              <h2
  style={{
  position: "absolute",
  left: "8px",
  right: "14px",
  bottom: "65px",
  fontSize: "16px",
  lineHeight: 1.2,
  margin: 0,
  color: "#000",
}}
>
  {openPost.username}
</h2>

              <div className="showcaseMobileControls"
              style={{
                display: "grid",
                gridTemplateColumns: "46px 46px 1fr 46px 46px",
                alignItems: "center",
                columnGap: "25px",
                width: "auto",
                maxWidth: "none",
                left: "14px",
                right: "14px",
                bottom: "75px",
                margin: "auto",
                transform: "translateY(70px)",
                boxSizing: "border-box",
                position: "absolute",

              }}>
<img
  className="showcaseMobileThumb"
  src={openPost.profileThumb}
  alt=""
  draggable="false"
  style={{
    width: "58px",
    height: "58px",
    objectFit: "cover",
    border: 0,
    transform: "translateX(-8px)",
  }}
/>
                <img
  className="showcaseMobileComment"
  src={commentIcon}
  alt=""
  draggable="false"
  style={{
    width: "45px",
    height: "45px",
    objectFit: "contain",
  }}
/>

                <div
  className="showcaseMobileArrows"
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2px",
    minHeight: "58px",
    color: "#fff",
    transform: "translateX(-5px)",
    textShadow: "var(--pn-stroke)",
  }}
>
  {openHasMultiple && (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          fontSize: "32px",
          lineHeight: 1,
        }}
      >
        <span>◀</span>
        <span>▶</span>
      </div>

      <small
        style={{
          color: "#000",
          textShadow: "none",
          fontSize: "15px",
          fontWeight: 900,
          lineHeight: 1,
        }}
      >
        {openIndex + 1}/{openPost.openImages.length}
      </small>
    </>
  )}
</div>

               <img
  className="showcaseMobileHeart"
  src={heartIcon}
  alt=""
  draggable="false"
  style={{
    width: "40px",
    height: "40px",
    objectFit: "contain",
  }}
/> 

              <button
  className="showcaseMobileClose"
  type="button"
  onClick={closeShowcasePost}
  aria-label="Close post"
  style={{
    padding: 0,
    border: 0,
    background: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "56px",
    height: "56px",
  }}
>
  <img
    src="/disco/xclose.png"
    alt=""
    draggable="false"
    style={{
      width: "28px",
      height: "28px",
      objectFit: "contain",
    }}
  />
</button>  
              </div>
            </div>
          </div>
          )}
        </section>
      )}
      </main>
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

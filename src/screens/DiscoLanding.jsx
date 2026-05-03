"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { artsCategory } from "./DiscoArts";
import { automotiveCategory } from "./DiscoAuto";
import { campingCategory } from "./DiscoCamp";
import { entertainmentCategory } from "./DiscoEntertain";
import { fashionCategory } from "./DiscoFashion";
import { foodCategory } from "./DiscoFood";
import { homeCenterCategory } from "./DiscoHome";
import { personalCareCategory } from "./DiscoCare";
import { petsCategory } from "./DiscoPets";
import { powersportsCategory } from "./DiscoPower";
import { realEstateCategory } from "./DiscoReal";
import { vacationTravelCategory } from "./DiscoVacation";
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

const CATEGORY_LABELS = [
  "Fashion",
  "Personal Care",
  "Automotive",
  "Real Estate",
  "Arts",
  "Entertainment",
  "Home Center",
  "Food & Beverage",
  "Vacation & Travel",
  "Pets",
  "Camping",
  "Powersports",
];

const UI_ASSETS = {
  desktop: {
    topBar: "/disco/desk-bar-blue.png",
    categoryBar: "/disco/desk-bar-white.png",
    filterBar: "/disco/desk-bar-grey.png",
    categoryBox: "/disco/desk-white-box.png",
    filterBox: "/disco/desk-grey-box.png",
  },
  mobile: {
    topBar: "/disco/mobile-blue-bar.png",
    categoryBar: "/disco/mobile-white-bar.png",
    filterBar: "/disco/mobile-grey-bar.png",
    categoryBox: "/disco/mobile-box-white.png",
    filterBox: "/disco/mobile-box-grey.png",
  },
  shared: {
    arrow: "/disco/drop-arrow.png",
    close: "/disco/xclose.png",
    star: "/disco/tile-star.png",
  },
};

const CATEGORY_TILE_POOLS = {
  "Fashion": fashionCategory.tiles,
  "Real Estate": realEstateCategory.tiles,
  "Home Center": homeCenterCategory.tiles,
  "Vacation & Travel": vacationTravelCategory.tiles,
  "Personal Care": personalCareCategory.tiles,
  "Arts": artsCategory.tiles,
  "Food & Beverage": foodCategory.tiles,
  "Pets": petsCategory.tiles,
  "Automotive": automotiveCategory.tiles,
  "Entertainment": entertainmentCategory.tiles,
  "Camping": campingCategory.tiles,
  "Powersports": powersportsCategory.tiles,
};

const LANDING_SLOT_CATEGORIES = [
  "Fashion",
  "Real Estate",
  "Home Center",
  "Vacation & Travel",
  "Personal Care",
  "Arts",
  "Food & Beverage",
  "Pets",
  "Automotive",
  "Entertainment",
  "Camping",
  "Powersports",

  "Fashion",
  "Real Estate",
  "Home Center",
  "Vacation & Travel",
  "Personal Care",
  "Arts",
  "Food & Beverage",
  "Pets",
  "Automotive",
  "Entertainment",
  "Camping",
  "Powersports",

  "Fashion",
  "Real Estate",
  "Home Center",
  "Vacation & Travel",
  "Personal Care",
  "Arts",
  "Food & Beverage",
  "Pets",
  "Automotive",
  "Entertainment",
  "Camping",
  "Powersports",
];

function reorderTilesWithinGroups(tiles) {
  const reordered = [...tiles];

  const shuffleGroup = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  CATEGORY_REORDER_GROUPS.forEach((group) => {
    const indexes = group
      .map((position) => position - 1)
      .filter((index) => index >= 0 && index < reordered.length);

    const groupTiles = indexes.map((index) => reordered[index]);
    const shuffledTiles = shuffleGroup(groupTiles);

    indexes.forEach((index, i) => {
      reordered[index] = shuffledTiles[i];
    });
  });

  return reordered;
}

function getRandomUniqueTiles(pool, count) {
  const shuffled = [...pool];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}

function buildLandingSampleTiles() {
  const categoryCounts = {};

  LANDING_SLOT_CATEGORIES.forEach((categoryName) => {
    categoryCounts[categoryName] = (categoryCounts[categoryName] || 0) + 1;
  });

  const categorySelections = {};

  Object.keys(categoryCounts).forEach((categoryName) => {
    const pool = CATEGORY_TILE_POOLS[categoryName] || [];
    categorySelections[categoryName] = getRandomUniqueTiles(
      pool,
      categoryCounts[categoryName]
    );
  });

  const categoryIndexes = {};
  const landingTiles = LANDING_SLOT_CATEGORIES.map((categoryName, index) => {
    categoryIndexes[categoryName] = categoryIndexes[categoryName] || 0;

    const tile =
      categorySelections[categoryName][categoryIndexes[categoryName]] || null;

    categoryIndexes[categoryName] += 1;

    return tile
      ? {
          ...tile,
          landingSlot: index + 1,
        }
      : null;
  }).filter(Boolean);

  return landingTiles;
}

const LANDING_SAMPLE_TILES_PREVIEW = buildLandingSampleTiles();

const LANDING_SAMPLE_TILES = LANDING_SAMPLE_TILES_PREVIEW;

function getViewportMode() {
  if (typeof window === "undefined") return "desktop";
  return window.innerWidth <= 768 ? "mobile" : "desktop";
}

function categoryToSlug(categoryName) {
  return categoryName
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function slugToCategory(slug) {
  const categoryMap = {
    "fashion": "Fashion",
    "personal-care": "Personal Care",
    "automotive": "Automotive",
    "real-estate": "Real Estate",
    "arts": "Arts",
    "entertainment": "Entertainment",
    "home-center": "Home Center",
    "food-beverage": "Food & Beverage",
    "vacation-travel": "Vacation & Travel",
    "pets": "Pets",
    "camping": "Camping",
    "powersports": "Powersports",
  };
  return categoryMap[slug] || null;
}

function getFiltersForCategory(categoryName) {
  if (categoryName === "Arts") return artsCategory.filters;
  if (categoryName === "Automotive") return automotiveCategory.filters;
  if (categoryName === "Camping") return campingCategory.filters;
  if (categoryName === "Entertainment") return entertainmentCategory.filters;
  if (categoryName === "Fashion") return fashionCategory.filters;
  if (categoryName === "Food & Beverage") return foodCategory.filters;
  if (categoryName === "Home Center") return homeCenterCategory.filters;
  if (categoryName === "Personal Care") return personalCareCategory.filters;
  if (categoryName === "Pets") return petsCategory.filters;
  if (categoryName === "Powersports") return powersportsCategory.filters;
  if (categoryName === "Real Estate") return realEstateCategory.filters;
  if (categoryName === "Vacation & Travel") return vacationTravelCategory.filters;
  return [];
}

function findFilterBySlug(categoryName, slug) {
  const filters = getFiltersForCategory(categoryName);
  return filters.find(f => f.id === slug) || null;
}

export default function DiscoLanding() {  
   const [viewportMode, setViewportMode] = useState(getViewportMode);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [openMenu, setOpenMenu] = useState(null); // "category" | "filter" | null
  
  const { categorySlug, subcategorySlug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setViewportMode(getViewportMode());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (categorySlug) {
      const category = slugToCategory(categorySlug);
      if (category && CATEGORY_LABELS.includes(category)) {
        setSelectedCategory(category);
        if (subcategorySlug) {
          const filter = findFilterBySlug(category, subcategorySlug);
          if (filter) {
            setSelectedFilter(filter);
          } else {
            setSelectedFilter(null);
          }
        } else {
          setSelectedFilter(null);
        }
      } else {
        setSelectedCategory(null);
        setSelectedFilter(null);
      }
    } else {
      setSelectedCategory(null);
      setSelectedFilter(null);
    }
  }, [categorySlug, subcategorySlug]);

  const isMobile = viewportMode === "mobile";
  const assets = isMobile ? UI_ASSETS.mobile : UI_ASSETS.desktop;
  const activeFilters =
  selectedCategory === "Arts"
    ? artsCategory.filters
    : selectedCategory === "Automotive"
    ? automotiveCategory.filters
    : selectedCategory === "Camping"
    ? campingCategory.filters
    : selectedCategory === "Entertainment"
    ? entertainmentCategory.filters
    : selectedCategory === "Fashion"
    ? fashionCategory.filters
    : selectedCategory === "Food & Beverage"
    ? foodCategory.filters
    : selectedCategory === "Home Center"
    ? homeCenterCategory.filters
    : selectedCategory === "Personal Care"
    ? personalCareCategory.filters
    : selectedCategory === "Pets"
    ? petsCategory.filters
    : selectedCategory === "Powersports"
    ? powersportsCategory.filters
    : selectedCategory === "Real Estate"
    ? realEstateCategory.filters
    : selectedCategory === "Vacation & Travel"
    ? vacationTravelCategory.filters
    : [];

  const CATEGORY_REORDER_GROUPS = [
  [0, 1, 4, 5, 8, 9],
  [2, 3, 6, 7, 10, 11],
  [12, 13, 16, 17, 20, 21],
  [14, 15, 18, 19, 22, 23],
  [24, 25, 28, 29, 32, 33],
  [26, 27, 30, 31, 34, 35],
];

function shuffleArray(items) {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function buildReorderedCategoryTiles(tiles) {
  const reordered = [...tiles];

  CATEGORY_REORDER_GROUPS.forEach((group) => {
    const picked = group.map((index) => reordered[index]);
    const shuffled = shuffleArray(picked);

    group.forEach((index, i) => {
      reordered[index] = shuffled[i];
    });
  });

  return reordered;
}

const REORDERED_CATEGORY_TILES = {
  "Arts": buildReorderedCategoryTiles(artsCategory.tiles),
  "Automotive": buildReorderedCategoryTiles(automotiveCategory.tiles),
  "Camping": buildReorderedCategoryTiles(campingCategory.tiles),
  "Entertainment": buildReorderedCategoryTiles(entertainmentCategory.tiles),
  "Fashion": buildReorderedCategoryTiles(fashionCategory.tiles),
  "Food & Beverage": buildReorderedCategoryTiles(foodCategory.tiles),
  "Home Center": buildReorderedCategoryTiles(homeCenterCategory.tiles),
  "Personal Care": buildReorderedCategoryTiles(personalCareCategory.tiles),
  "Pets": buildReorderedCategoryTiles(petsCategory.tiles),
  "Real Estate": buildReorderedCategoryTiles(realEstateCategory.tiles),
  "Vacation & Travel": buildReorderedCategoryTiles(vacationTravelCategory.tiles),
  "Powersports": buildReorderedCategoryTiles(powersportsCategory.tiles),
};

const displayedTiles = useMemo(() => {
  if (!selectedCategory) return LANDING_SAMPLE_TILES;

  const categoryTiles = REORDERED_CATEGORY_TILES[selectedCategory];
  if (!categoryTiles) return [];

  if (!selectedFilter) return categoryTiles;

  const [start, end] = selectedFilter.range;
  return categoryTiles.slice(start - 1, end);
}, [selectedCategory, selectedFilter]);

  const handleCategoryBarClick = () => {
    setOpenMenu((prev) => (prev === "category" ? null : "category"));
  };

  const handleFilterBarClick = () => {
    if (!selectedCategory) return;
    setOpenMenu((prev) => (prev === "filter" ? null : "filter"));
  };

  const handleSelectCategory = (category) => {
  setSelectedCategory(category);
  setSelectedFilter(null);
  setOpenMenu(null);
  navigate(`/discovery/${categoryToSlug(category)}`);
};

const handleSelectFilter = (filter) => {
  setSelectedFilter(filter);
  setOpenMenu(null);
  navigate(`/discovery/${categoryToSlug(selectedCategory)}/${filter.id}`);
};

  const handleStarClick = (event, tile) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleHomeNavClick = (event) => {
    event.preventDefault();
    navigate("/home");
  };

  const handleDiscoveryNavClick = (event) => {
    event.preventDefault();
    navigate("/discovery");
  };

  const closeDiscovery = () => {};
  const categoryBarLabel =
  !isMobile && selectedCategory && selectedCategory.includes("Travel")
    ? "Vacation"
    : !isMobile && selectedCategory === "Food & Beverage"
    ? "Food & Bev"
    : selectedCategory || "Select Category";
  const filterBarLabel = selectedFilter ? selectedFilter.closedLabel : "+ filter";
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
/* DiscoveryPatch.css */

.discoveryPatch {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0px;
  z-index: 20;
  padding-bottom: 0;
  overflow: hidden;
  min-height: 0;
}

.discoveryPatch * {
  box-sizing: border-box;
}

.discoveryPatch__chrome {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 5;
}

.discoveryPatch__controlButton,
.discoveryPatch__closeButton {
  appearance: none;
  border: 0;
  background: transparent;
  padding: 0;
  margin: 0;
  display: block;
  position: relative;
  cursor: pointer;
}

.discoveryPatch__topBar {
  position: relative;
  width: 100%;
  line-height: 0;
}

.discoveryPatch__closeButton {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.discoveryPatch__topBarAsset,
.discoveryPatch__controlAsset,
.discoveryPatch__dropdownAsset,
.discoveryPatch__tileImage,
.discoveryPatch__starIcon {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
  -webkit-user-drag: none;
}

.discoveryPatch__controlLabel {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  white-space: nowrap;
  pointer-events: none;
}

.discoveryPatch__arrow,
.discoveryPatch__closeIcon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.discoveryPatch__arrow.isOpen {
  transform: translateY(-50%) rotate(180deg);
}

.discoveryPatch__controls {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 18px;
  width: 100%;
}

.discoveryPatch.isDesktop .discoveryPatch__controls {
  display: block;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
}

.discoveryPatch__controlStack {
  position: relative;
}

.discoveryPatch__dropdown {
  position: absolute;
  left: 0;
  top: calc(100% - 2px);
  line-height: 0;
  z-index: 30;
}

.discoveryPatch__dropdownList {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.discoveryPatch__dropdownItem {
  appearance: none;
  border: 0;
  background: transparent;
  color: #000;
  text-align: left;
  cursor: pointer;
  font: inherit;
  line-height: 1.05;
}

.discoveryPatch__dropdownItem.isInactive {
  opacity: 0.45;
  cursor: default;
}

.discoveryPatch__dropdownItem--multiline span {
  white-space: pre-line;
  display: inline-block;
}

.discoveryPatch__grid {
  width: 100%;
}

.discoveryPatch__scrollArea {
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  min-height: 0;
  flex: 1 1 auto;
}

.discoveryPatch__tile {
  position: relative;
  display: block;
  text-decoration: none;
  line-height: 0;
}

.discoveryPatch__starButton {
  position: absolute;
  right: 4px;
  bottom: 4px;
  appearance: none;
  border: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

.discoveryPatch__emptyState {
  color: #fff;
  text-align: center;
  padding: 40px 20px;
  font-size: 18px;
}

/* DESKTOP */

.discoveryPatch.isDesktop {
  padding-top: 0;
  height: auto;
}

.discoveryPatch.isMobile .discoveryPatch__scrollArea {
  width: 100%;
  max-height: calc(100dvh - 132px);
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  justify-content: center;
  padding: 0;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
}

.discoveryPatch.isDesktop .discoveryPatch__chrome {
 width: 100%;
 max-width: 1660px;
 position: fixed;
 top: 45px;
 left: 0;
 right: 0;
 z-index: 999;
}

.discoveryPatch.isDesktop .discoveryPatch__topBar {
width: 100%;
position: relative;
top: -1px;
}

.discoveryPatch.isDesktop .discoveryPatch__closeIcon {
top: 28px;
right: 15px;
width: 28px;
transform: none;
}

.discoveryPatch.isDesktop .discoveryPatch__closeButton {
  top: 14px;
  right: 15px;
  width: 28px;
  transform: none;
}

.discoveryPatch.isDesktop .discoveryPatch__closeIcon {
  position: static;
  transform: none;
  width: 100%;
}

.discoveryPatch.isDesktop .discoveryPatch__controls {
  position: relative;
  margin-top: -53px;
  width: fit-content;
  max-width: none;
  min-height: 56px;
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.discoveryPatch.isDesktop .discoveryPatch__controlStack--category {
  position: relative;
  width: 430px;
}

.discoveryPatch.isDesktop .discoveryPatch__controlStack--filter {
  position: absolute;
  top: 0;
  left: 220px;
  width: 215px;
  z-index: 2;
}

.discoveryPatch.isDesktop .discoveryPatch__controlButton {
  width: 100%;
}

.discoveryPatch.isDesktop .discoveryPatch__controlLabel {
  left: 42px;
  font-size: 25px;
  font-weight: 500;
  color: #000;
}

.discoveryPatch.isDesktop .discoveryPatch__controlLabel--filter {
  color: #222;
  left: 14px;
}

.discoveryPatch.isDesktop .discoveryPatch__arrow {
  left: 8px;
  right: auto;
  width: 22px;
}

.discoveryPatch.isDesktop .discoveryPatch__scrollArea {
  margin-top: 110px;
}

.discoveryPatch.isDesktop .discoveryPatch__dropdown--category .discoveryPatch__dropdownAsset {
  transform: scaleX(0.57) scaleY(0.75);
  transform-origin: top left;
}

.discoveryPatch.isDesktop .discoveryPatch__dropdown--filter .discoveryPatch__dropdownAsset {
  transform: scaleX(0.72);
  transform-origin: top left;
}

.discoveryPatch.isDesktop .discoveryPatch__dropdown--filter {
  width: 300px;
}

.discoveryPatch.isDesktop .discoveryPatch__dropdownList {
  padding: 18px 24px 18px 24px;
  gap: 10px;
  position: absolute;
  inset: 0;
  left: -8px;
}

.discoveryPatch.isDesktop .discoveryPatch__dropdownItem {
  font-size: 24px;
}

.discoveryPatch.isDesktop .discoveryPatch__dropdownItem--multiline {
  min-height: 96px;
  display: flex;
  align-items: center;
}

.discoveryPatch.isDesktop .discoveryPatch__grid {
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px 8px;
  align-items: start;
}

.discoveryPatch.isDesktop .discoveryPatch__grid.isCategory {
  max-width: 1320px;
}

.discoveryPatch.isDesktop .discoveryPatch__grid.isLanding,
.discoveryPatch.isDesktop .discoveryPatch__grid.isFiltered {
  max-width: 1320px;
}

.discoveryPatch.isDesktop .discoveryPatch__grid.isLanding,
.discoveryPatch.isDesktop .discoveryPatch__grid.isCategory {
  padding-bottom: 10px;
}

html,
body {
  scrollbar-gutter: stable;
}

.discoveryPatch.isDesktop .discoveryPatch__tile {
  width: 100%;
}

.discoveryPatch.isDesktop .discoveryPatch__starButton {
  width: 24px;
}

/* MOBILE */

.discoveryPatch.isMobile .discoveryPatch__topBar {
  position: relative;
  top: 0;
  z-index: 40;
}

.discoveryPatch.isMobile .discoveryPatch__controls {
  position: relative;
  top: 0px;
  z-index: 39;
}

.discoveryPatch.isMobile {
  padding-top: 0;
  height: calc(100vh - 64px);
}

.discoveryPatch.isMobile .discoveryPatch__chrome {
  width: 100%;
  max-width: none;
}

.discoveryPatch.isMobile .discoveryPatch__closeButton {
  right: 9px;
  width: 18px;
}

.discoveryPatch.isMobile .discoveryPatch__closeIcon {
position: static;
transform: none;
width: 100%;
}

.discoveryPatch.isMobile .discoveryPatch__controls {
  margin-top: -2px;
  gap: 8px;
  width: 100%;
  justify-content: flex-start;
}

.discoveryPatch.isMobile .discoveryPatch__controls.noFilter .discoveryPatch__controlStack--category {
  width: 100%;
}

.discoveryPatch.isMobile .discoveryPatch__controls.hasFilter .discoveryPatch__controlStack--category {
  position: relative;
  width: 100%;
  margin-left: 0;
}

.discoveryPatch.isMobile .discoveryPatch__controls.hasFilter .discoveryPatch__controlStack--filter {
  position: absolute;
  top: -1px;
  right: -2px;
  width: 185px;
  z-index: 2;
}

.discoveryPatch.isMobile .discoveryPatch__controlButton {
  width: 100%;
}

.discoveryPatch.isMobile .discoveryPatch__controlLabel {
  left: 34px;
  font-size: 15px;
  font-weight: 500;
  color: #000;
}

.discoveryPatch.isMobile .discoveryPatch__controlLabel--filter {
  max-width: calc(100% - 40px);
  overflow: hidden;
  text-overflow: ellipsis;
}

.discoveryPatch.isMobile .discoveryPatch__arrow {
  left: 8px;
  right: auto;
  width: 15px;
}

.discoveryPatch.isMobile .discoveryPatch__dropdown--category,
.discoveryPatch.isMobile .discoveryPatch__dropdown--filter {
  width: 130%;
}

.discoveryPatch.isMobile .discoveryPatch__dropdown--category .discoveryPatch__dropdownAsset {
  position: relative;
  left: -2px;
  top: 1px;
  transform: scaleX(0.41) scaleY(0.42);
  transform-origin: top left;
}

.discoveryPatch.isMobile .discoveryPatch__dropdown--filter .discoveryPatch__dropdownAsset {
  transform: scaleX(0.76);
  transform-origin: top left;
  position: relative;
  top: -2px;
  left: 1px;
}

.discoveryPatch.isMobile .discoveryPatch__dropdownList {
  padding: 12px 14px;
  gap: 8px;
}

.discoveryPatch.isMobile .discoveryPatch__dropdownItem {
  font-size: 15px;
}

.discoveryPatch.isMobile .discoveryPatch__dropdownItem--multiline {
  min-height: 60px;
  display: flex;
  align-items: center;
}

.discoveryPatch.isMobile .discoveryPatch__grid {
  width: 100%;
  max-width: 364px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
  padding-bottom: 0;
}

.discoveryPatch.isMobile .discoveryPatch__grid::after {
  content: "";
  display: block;
  height: 6px;
}

.discoveryPatch.isMobile .discoveryPatch__tile {
  width: 100%;
}

.discoveryPatch.isMobile .discoveryPatch__starButton {
  width: 24px;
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
      <a href="#home" onClick={handleHomeNavClick}>Home</a>
      <a href="#discovery" onClick={handleDiscoveryNavClick}>Discovery</a>
      <a href="#explore">Explore</a>
      <a href="#creatives">Creatives</a>
      <a href="#relays">Relays</a>
    </nav>

    <div className="menu" aria-hidden="true">☰</div>

   <div className="mobileIcons" aria-label="Mobile icons">
  <button className="mIcon mHome" type="button" aria-label="Home" onClick={() => navigate("/home")}>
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
        <section className={`discoveryPatch ${isMobile ? "isMobile" : "isDesktop"}`}>
      <div className="discoveryPatch__chrome">
                <div className="discoveryPatch__topBar">
          <img
            src={assets.topBar}
            alt=""
            className="discoveryPatch__topBarAsset"
            draggable="false"
          />

          <button
            type="button"
            className="discoveryPatch__closeButton"
            onClick={closeDiscovery}
            aria-label="Close Discovery"
          >
            <img
              src={UI_ASSETS.shared.close}
              alt=""
              className="discoveryPatch__closeIcon"
              draggable="false"
            />
          </button>
        </div>

        <div className={`discoveryPatch__controls ${selectedCategory ? "hasFilter" : "noFilter"}`}>
          <div className="discoveryPatch__controlStack discoveryPatch__controlStack--category">
            <button
              type="button"
              className="discoveryPatch__controlButton"
              onClick={handleCategoryBarClick}
              aria-expanded={openMenu === "category"}
              aria-label="Select Category"
            >
              <img
                src={assets.categoryBar}
                alt=""
                className="discoveryPatch__controlAsset"
                draggable="false"
              />
              <span className="discoveryPatch__controlLabel">{categoryBarLabel}</span>
              <img
                src={UI_ASSETS.shared.arrow}
                alt=""
                className={`discoveryPatch__arrow ${openMenu === "category" ? "isOpen" : ""}`}
                draggable="false"
              />
            </button>

            {openMenu === "category" && (
              <div className="discoveryPatch__dropdown discoveryPatch__dropdown--category">
                <img
                  src={assets.categoryBox}
                  alt=""
                  className="discoveryPatch__dropdownAsset"
                  draggable="false"
                />
                <div className="discoveryPatch__dropdownList">
                  {CATEGORY_LABELS.map((category) => {
                    const active =
  category.trim() === "Arts" ||
  category.trim() === "Automotive" ||
  category.trim() === "Camping" ||
  category.trim() === "Entertainment" ||
  category.trim() === "Fashion" ||
  category.trim() === "Food & Beverage" ||
  category.trim() === "Home Center" ||
  category.trim() === "Personal Care" ||
  category.trim() === "Pets" ||
  category.trim() === "Powersports" ||
  category.trim() === "Real Estate" ||
  category.trim() === "Vacation & Travel" ;
                    return (
                      <button
                        key={category}
                        type="button"
                        className={`discoveryPatch__dropdownItem ${!active ? "isInactive" : ""}`}
                        onClick={() => active && handleSelectCategory(category.trim())}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {selectedCategory && (
            <div className="discoveryPatch__controlStack discoveryPatch__controlStack--filter">
              <button
                type="button"
                className="discoveryPatch__controlButton"
                onClick={handleFilterBarClick}
                aria-expanded={openMenu === "filter"}
                aria-label="Filter"
              >
                <img
                  src={assets.filterBar}
                  alt=""
                  className="discoveryPatch__controlAsset"
                  draggable="false"
                />
                <span className="discoveryPatch__controlLabel discoveryPatch__controlLabel--filter">
                  {filterBarLabel}
                </span>
                
              </button>

              {openMenu === "filter" && (
                <div className="discoveryPatch__dropdown discoveryPatch__dropdown--filter">
                  <img
                    src={assets.filterBox}
                    alt=""
                    className="discoveryPatch__dropdownAsset"
                    draggable="false"
                  />
                  <div className="discoveryPatch__dropdownList">
                    {activeFilters.map((filter) => (
                      <button
                        key={filter.id}
                        type="button"
                        className="discoveryPatch__dropdownItem discoveryPatch__dropdownItem--multiline"
                        onClick={() => handleSelectFilter(filter)}
                      >
                        <span>{filter.dropdownLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
   </div>

      <div className="discoveryPatch__scrollArea">
        <div
        key={`${selectedCategory || "landing"}-${selectedFilter?.id || "all"}`}
          className={`discoveryPatch__grid ${isMobile ? "isMobile" : "isDesktop"} ${
            !selectedCategory ? "isLanding" : selectedFilter ? "isFiltered" : "isCategory"
          }`}
        >
  

        {displayedTiles.map((tile) => (
          <a
  key={`${selectedCategory || "landing"}-${tile.landingSlot || tile.id}-${tile.href}`}
  className="discoveryPatch__tile"
  href={tile.href}
  target="_blank"
  rel="noreferrer"
  aria-label={tile.label}
>
            <img
              src={tile.image}
              alt={tile.label}
              className="discoveryPatch__tileImage"
              draggable="false"
            />
            <button
              type="button"
              className="discoveryPatch__starButton"
              aria-label={`Add ${tile.label} to Profile Recs`}
              onClick={(event) => handleStarClick(event, tile)}
            >
              <img
                src={UI_ASSETS.shared.star}
                alt=""
                className="discoveryPatch__starIcon"
                draggable="false"
              />
            </button>
          </a>
        ))}
        
        </div>
      </div>
    </section>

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
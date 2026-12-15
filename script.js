// =========================================
// TOY SPECIFICATIONS DATA (FOR MODAL PANEL)
// =========================================
const toySpecsData = [
  {
    name: "Sunny Rainbow Stacker",
    age: "6 – 18 Months",
    category: "Fine Motor & Color Recognition",
    specs: {
      "Dimensions": "14 cm (W) × 21 cm (H)",
      "Primary Material": "FSC-Certified European Beechwood",
      "Coating": "Non-toxic water-based pastel stain",
      "Safety Standard": "EN-71 & ASTM F963 Certified",
      "Developmental Focus": "Hand-eye coordination, size sequencing",
      "Care Instructions": "Wipe clean with a damp cloth; do not submerge"
    }
  },
  {
    name: "Barnaby Pull-Along Pup",
    age: "12 – 30 Months",
    category: "Balance & Walking Confidence",
    specs: {
      "Dimensions": "22 cm (L) × 11 cm (W) × 15 cm (H)",
      "Primary Material": "Solid Maple Wood & Food-Grade Silicone",
      "Wheel Design": "Quiet-roll silicone grip tires",
      "Pull Cord": "18 cm safety-regulated cotton cord",
      "Developmental Focus": "Gross motor balance, cause-and-effect",
      "Care Instructions": "Wipe wheels and body with mild soap & damp cloth"
    }
  },
  {
    name: "Cloud-Soft Castle Blocks",
    age: "18 Months – 4 Years",
    category: "Spatial Awareness & Balance",
    specs: {
      "Piece Count": "24 Rounded Geometric Blocks",
      "Smallest Piece": "4.5 × 4.5 × 4.5 cm (100% Choke-Safe)",
      "Special Feature": "4 blocks contain gentle wooden chime beads",
      "Primary Material": "Lightweight Rubberwood",
      "Developmental Focus": "Spatial reasoning, bilateral coordination",
      "Storage": "Includes organic cotton drawstring tote"
    }
  },
  {
    name: "Melody Meadow Xylophone",
    age: "18 Months – 5 Years",
    category: "Auditory & Rhythm Play",
    specs: {
      "Dimensions": "28 cm (L) × 13 cm (W) × 5 cm (H)",
      "Key Material": "Anodized BPA-free aluminum tone bars",
      "Musical Scale": "8-Note C-Major Diatonic Scale",
      "Included Accessories": "2 oversized child-safe wooden mallets",
      "Developmental Focus": "Auditory discrimination, rhythm, wrist control",
      "Safety Note": "Mallets exceed 3.5 cm head diameter safety threshold"
    }
  },
  {
    name: "Safari Shape-Sorter House",
    age: "2 – 4 Years",
    category: "Problem Solving & Logic",
    specs: {
      "Dimensions": "20 cm (L) × 18 cm (W) × 19 cm (H)",
      "Piece Count": "12 chunky blocks + 1 sorting house",
      "Roof Mechanism": "Soft-close recessed safety magnets",
      "Primary Material": "Birch Plywood & Solid Beech Shapes",
      "Developmental Focus": "Shape matching, object permanence, logic",
      "Weight": "1.1 kg sturdy tip-resistant base"
    }
  },
  {
    name: "Choo-Choo Express Wooden Train",
    age: "2 – 5 Years",
    category: "Imaginative Storytelling",
    specs: {
      "Assembled Length": "44 cm × 8 cm × 11 cm",
      "Piece Count": "4 Train Cars + 14 Stackable Cargo Blocks",
      "Connectors": "Enclosed polarity-free safety magnets",
      "Track Fit": "Compatible with all standard wooden railway tracks",
      "Developmental Focus": "Imaginative roleplay, stacking dexterity",
      "Finish": "Water-based non-toxic lacquer"
    }
  },
  {
    name: "Woodland Chunky Peg Puzzle",
    age: "3 – 5 Years",
    category: "Pre-Writing Grip & Memory",
    specs: {
      "Board Dimensions": "30 cm × 22 cm × 2.5 cm",
      "Piece Thickness": "1.8 cm (Pieces stand upright independently)",
      "Knob Type": "Wide ergonomic beechwood pegs",
      "Illustrations": "Heat-transferred soy ink artwork (scratch-resistant)",
      "Developmental Focus": "Pincer grasp (pre-writing), vocabulary",
      "Piece Count": "9 Woodland Animals + Puzzle Tray"
    }
  },
  {
    name: "Little Explorer Balance Trike",
    age: "3 – 5 Years",
    category: "Gross Motor & Coordination",
    specs: {
      "Dimensions": "68 cm (L) × 38 cm (W) × 46 cm (H)",
      "Max Rider Weight": "25 kg (55 lbs)",
      "Seat Adjustment": "3 heights: 32 cm, 35 cm, and 38 cm",
      "Tires": "7-inch puncture-proof EVA foam indoor/outdoor tires",
      "Steering Limiter": "135-degree turn limiter prevents jackknifing",
      "Frame Weight": "2.6 kg ultra-light molded birch"
    }
  }
];

// =========================================
// DOM ELEMENTS & UI INTERACTIVITY
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Dropdown Menu Toggle
  const dropdownToggle = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");

  dropdownToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdownMenu.classList.toggle("show");
    dropdownToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close dropdown when clicking anywhere else
  document.addEventListener("click", () => {
    dropdownMenu.classList.remove("show");
    dropdownToggle.setAttribute("aria-expanded", "false");
  });

  // 2. Mobile Navigation Drawer Toggle
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");

  hamburgerBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
    });
  });

  // 3. Slide-Over Safety Panel
  const safetyPanelBtn = document.getElementById("safetyPanelBtn");
  const safetyPanel = document.getElementById("safetyPanel");
  const closePanelBtn = document.getElementById("closePanelBtn");
  const overlay = document.getElementById("panelOverlay");

  function openSafetyPanel() {
    safetyPanel.classList.add("open");
    overlay.classList.add("active");
    safetyPanel.setAttribute("aria-hidden", "false");
  }

  function closeAllPanels() {
    safetyPanel.classList.remove("open");
    specModal.classList.remove("open");
    overlay.classList.remove("active");
    safetyPanel.setAttribute("aria-hidden", "true");
    specModal.setAttribute("aria-hidden", "true");
  }

  safetyPanelBtn.addEventListener("click", openSafetyPanel);
  closePanelBtn.addEventListener("click", closeAllPanels);
  overlay.addEventListener("click", closeAllPanels);

  // 4. Toy Specifications Modal
  const specModal = document.getElementById("specModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalTitle = document.getElementById("modalTitle");
  const modalAgeBadge = document.getElementById("modalAgeBadge");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalSpecBody = document.getElementById("modalSpecBody");

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const toyIndex = btn.getAttribute("data-toy");
      const toy = toySpecsData[toyIndex];

      modalTitle.textContent = toy.name;
      modalAgeBadge.textContent = toy.age;
      modalSubtitle.textContent = toy.category;

      // Build table rows from specs object
      modalSpecBody.innerHTML = Object.entries(toy.specs)
        .map(([key, value]) => `<tr><th>${key}</th><td>${value}</td></tr>`)
        .join("");

      specModal.classList.add("open");
      overlay.classList.add("active");
      specModal.setAttribute("aria-hidden", "false");
    });
  });

  closeModalBtn.addEventListener("click", closeAllPanels);

  // Close panels/modals on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllPanels();
  });
});
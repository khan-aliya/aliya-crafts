// Handle Navbar Scroll Background
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar?.classList.add("nav-scrolled");
  } else {
    navbar?.classList.remove("nav-scrolled");
  }
});

// Handle Scroll Reveal Animations
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  },
);

revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// Prevent form submission default for the demo
const form = document.querySelector("form");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = form.querySelector("button");
  if (btn) {
    const originalText = btn.textContent;
    btn.textContent = "Message Sent! ✨";
    btn.classList.add("bg-brand-teal", "text-white");
    btn.classList.remove("bg-brand-pink", "text-white");

    setTimeout(() => {
      btn.textContent = originalText;
      btn.classList.remove("bg-brand-teal", "text-white");
      btn.classList.add("bg-brand-pink", "text-white");
      form.reset();
    }, 3000);
  }
});

// Gallery Data Generation (24 items)
const categories = ["Decoupage", "Hand-Painted", "Basket Weaving", "Upcycled"];
const galleryData = Array.from({ length: 24 }, (_, i) => {
  const category = categories[i % categories.length];
  let title = "";
  let price = Math.floor(Math.random() * 40) + 25;

  if (category === "Decoupage") title = "Vintage Floral Box";
  if (category === "Hand-Painted") title = "Aztec Terracotta Planter";
  if (category === "Basket Weaving") title = "Woven Cotton Basket";
  if (category === "Upcycled") title = "Repurposed Glass Vase";

  return {
    id: i + 1,
    title: `${title} #${i + 1}`,
    category: category,
    price: `$${price}`,
    img: `https://picsum.photos/seed/craft${i + 10}/800/800`,
    desc: `A beautiful, one-of-a-kind handmade piece created with patience and calm. Features ${category.toLowerCase()} techniques.`,
  };
});

const galleryGrid = document.getElementById("gallery-grid");
const viewAllBtn = document.getElementById("view-all-btn");
let isExpanded = false;
const INITIAL_COUNT = 6;

function renderGallery(items) {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = items
    .map(
      (item, index) => `
    <div class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 border border-brand-dark/5 transition-all duration-300 cursor-pointer gallery-item reveal active" data-id="${item.id}" style="transition-delay: ${(index % 6) * 50}ms;">
      <div class="aspect-square bg-gray-100 relative overflow-hidden">
        <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" referrerpolicy="no-referrer" />
        <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-brand-dark font-bold px-3 py-1 rounded-full font-display shadow-sm">
          ${item.price}
        </div>
      </div>
      <div class="p-6">
        <div class="flex flex-wrap gap-2 mb-3">
          ${(() => {
            let style = "";
            if (item.category === "Decoupage")
              style = "bg-pink-50 text-pink-600 border-pink-200";
            else if (item.category === "Hand-Painted")
              style = "bg-teal-50 text-teal-600 border-teal-200";
            else if (item.category === "Basket Weaving")
              style = "bg-amber-50 text-amber-600 border-amber-200";
            else if (item.category === "Upcycled")
              style = "bg-blue-50 text-blue-600 border-blue-200";
            else style = "bg-gray-50 text-gray-600 border-gray-200";
            return `<span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${style}">${item.category}</span>`;
          })()}
        </div>
        <h3 class="font-display text-xl font-bold mb-2 text-brand-dark">${item.title}</h3>
        <p class="text-brand-dark/70 text-sm line-clamp-2">${item.desc}</p>
      </div>
    </div>
  `,
    )
    .join("");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () =>
      openModal(item.getAttribute("data-id")),
    );
  });
}

renderGallery(galleryData.slice(0, INITIAL_COUNT));

viewAllBtn?.addEventListener("click", () => {
  if (!isExpanded) {
    renderGallery(galleryData);
    viewAllBtn.textContent = "Show Less";
    isExpanded = true;
  } else {
    renderGallery(galleryData.slice(0, INITIAL_COUNT));
    viewAllBtn.textContent = "View Full Gallery";
    isExpanded = false;
    document
      .getElementById("collection")
      ?.scrollIntoView({ behavior: "smooth" });
  }
});

// Modal Logic
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");
const closeModalBtn = document.getElementById("close-modal");

function openModal(id) {
  if (!id) return;
  const item = galleryData.find((c) => c.id == parseInt(id));
  if (!item || !modal || !modalImg || !modalTitle || !modalDesc || !modalPrice)
    return;

  modalImg.src = item.img;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.desc;
  modalPrice.textContent = item.price;

  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("opacity-0", "pointer-events-none");
    modal
      .querySelector(".modal-content")
      ?.classList.remove("scale-95", "opacity-0");
  }, 10);
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!modal) return;
  modal.classList.add("opacity-0", "pointer-events-none");
  modal.querySelector(".modal-content")?.classList.add("scale-95", "opacity-0");

  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }, 300);
}

closeModalBtn?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal?.classList.contains("hidden")) {
    closeModal();
  }
});

// Typing Animation for Logo
const logo = document.getElementById("site-logo");
if (logo) {
  const text = logo.textContent?.trim() || "Aliya Crafts";
  logo.textContent = "";
  logo.classList.add("typing-cursor");
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      logo.textContent += text.charAt(i);
      i++;
      const speed = Math.random() * 100 + 50; // Randomize speed for realism
      setTimeout(typeWriter, speed);
    } else {
      setTimeout(() => {
        logo.classList.remove("typing-cursor");
      }, 3000); // Remove cursor after 3 seconds
    }
  };
  setTimeout(typeWriter, 500);
}

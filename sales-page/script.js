/**
 * AI Marketing Products - Sales Page
 * Form Registration, Webhook & Payment
 */

// Current product data
let currentProduct = {
  name: "",
  priceBasic: 0,
  priceStandard: 0,
  pricePremium: 0,
};

// Format number to Vietnamese currency
function formatCurrency(amount) {
  return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
}

// Open register modal
function openRegisterModal(button) {
  const card =
    button.closest(".product-card") || button.closest(".bundle-card");
  if (!card) return;

  // Get product data from card attributes
  currentProduct = {
    name: card.dataset.product,
    priceBasic: parseInt(card.dataset.priceBasic) || 0,
    priceStandard: parseInt(card.dataset.priceStandard) || 0,
    pricePremium: parseInt(card.dataset.pricePremium) || 0,
  };

  // Get selected tier from card's radio buttons
  const selectedRadio = card.querySelector('input[type="radio"]:checked');
  const selectedTier = selectedRadio ? selectedRadio.value : "standard";

  // Update modal
  document.getElementById("modalProductName").textContent = currentProduct.name;
  document.getElementById("optionBasicPrice").textContent = formatCurrency(
    currentProduct.priceBasic,
  );
  document.getElementById("optionStandardPrice").textContent = formatCurrency(
    currentProduct.priceStandard,
  );
  document.getElementById("optionPremiumPrice").textContent = formatCurrency(
    currentProduct.pricePremium,
  );

  // Set selected option in form
  const formRadios = document.querySelectorAll(
    '#formOptions input[type="radio"]',
  );
  formRadios.forEach((radio) => {
    radio.checked = radio.value === selectedTier;
  });

  // Reset quantity
  document.getElementById("formQuantity").value = 1;

  // Calculate total
  updateTotal();

  // Show modal
  document.getElementById("registerModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close register modal
function closeModal() {
  document.getElementById("registerModal").classList.remove("active");
  document.body.style.overflow = "";
}

// Close payment modal
function closePaymentModal() {
  document.getElementById("paymentModal").classList.remove("active");
  document.body.style.overflow = "";
}

// Update total calculation
function updateTotal() {
  const selectedOption = document.querySelector(
    '#formOptions input[type="radio"]:checked',
  );
  const quantity = parseInt(document.getElementById("formQuantity").value) || 1;

  let unitPrice = 0;
  if (selectedOption) {
    switch (selectedOption.value) {
      case "basic":
        unitPrice = currentProduct.priceBasic;
        break;
      case "standard":
        unitPrice = currentProduct.priceStandard;
        break;
      case "premium":
        unitPrice = currentProduct.pricePremium;
        break;
    }
  }

  const total = unitPrice * quantity;
  document.getElementById("totalAmount").textContent = formatCurrency(total);
}

// Copy to clipboard
function copyToClipboard(text) {
  // Remove the small tag content if present
  const cleanText = text.replace(/\s*\(nhấn để sao chép\)\s*/g, "").trim();
  navigator.clipboard
    .writeText(cleanText)
    .then(() => {
      alert("Đã sao chép: " + cleanText);
    })
    .catch(() => {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = cleanText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      alert("Đã sao chép: " + cleanText);
    });
}

// Generate VietQR URL
function generateVietQR(amount, content) {
  // VietQR format for ACB bank
  // Bank ID: 970416 (ACB)
  // Account: 833336666
  // Template: compact2
  const bankId = "970416"; // ACB
  const accountNo = "833336666";
  const accountName = "VUONG NGUYEN BINH";
  const template = "compact2";

  // VietQR API URL
  const qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png?amount=${amount}&addInfo=${encodeURIComponent(content)}&accountName=${encodeURIComponent(accountName)}`;

  return qrUrl;
}

// Generate transfer content
function generateTransferContent(name, product) {
  // Format: BINHVUONG [Name] [Product short]
  const cleanName = name
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, "")
    .trim()
    .split(" ")
    .slice(-2)
    .join(" ");
  const productShort = product
    .substring(0, 20)
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, "");
  return `BV ${cleanName} ${productShort}`;
}

// Handle form submission
async function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const formData = new FormData(form);

  // Get values
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const level = formData.get("level");
  const question = formData.get("question");
  const option = formData.get("option");
  const quantity = parseInt(formData.get("quantity")) || 1;

  // Calculate price
  let unitPrice = 0;
  switch (option) {
    case "basic":
      unitPrice = currentProduct.priceBasic;
      break;
    case "standard":
      unitPrice = currentProduct.priceStandard;
      break;
    case "premium":
      unitPrice = currentProduct.pricePremium;
      break;
  }
  const totalAmount = unitPrice * quantity;

  // Map level to Vietnamese
  const levelMap = {
    beginner: "Mới bắt đầu",
    intermediate: "Đã biết cơ bản",
    advanced: "Đã có kinh nghiệm",
  };

  // Map option to Vietnamese
  const optionMap = {
    basic: "Cơ bản",
    standard: "Tiêu chuẩn",
    premium: "Nâng cao",
  };

  // Prepare webhook data
  const timestamp = new Date().toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const webhookData = {
    timestamp: timestamp,
    name: name,
    email: email,
    phone: phone,
    trinhDo: levelMap[level] || level,
    cauHoi: question || "",
    product: currentProduct.name,
    option: optionMap[option] || option,
    soLuong: quantity,
    tongTien: totalAmount,
    tongTienFormatted: formatCurrency(totalAmount),
  };

  // Show loading state
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Đang xử lý...";
  submitBtn.disabled = true;

  try {
    // Send webhook
    await fetch("https://auto.ngay.net/webhook-test/binhvuong2026", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(webhookData),
      mode: "no-cors", // Allow cross-origin
    });

    // Generate payment content
    const transferContent = generateTransferContent(name, currentProduct.name);

    // Update payment modal
    document.getElementById("paymentAmount").textContent =
      formatCurrency(totalAmount);
    document.getElementById("paymentContent").textContent = transferContent;

    // Generate and display QR code
    const qrUrl = generateVietQR(totalAmount, transferContent);
    document.getElementById("qrCode").innerHTML =
      `<img src="${qrUrl}" alt="QR Code" onerror="this.parentElement.innerHTML='<p style=\\'color:#999;font-size:13px;\\'>Không thể tải QR</p>'">`;

    // Close register modal and show payment modal
    closeModal();
    document.getElementById("paymentModal").classList.add("active");
    document.body.style.overflow = "hidden";

    // Reset form
    form.reset();
  } catch (error) {
    console.error("Webhook error:", error);
    // Still show payment modal even if webhook fails
    const transferContent = generateTransferContent(name, currentProduct.name);
    document.getElementById("paymentAmount").textContent =
      formatCurrency(totalAmount);
    document.getElementById("paymentContent").textContent = transferContent;

    const qrUrl = generateVietQR(totalAmount, transferContent);
    document.getElementById("qrCode").innerHTML =
      `<img src="${qrUrl}" alt="QR Code">`;

    closeModal();
    document.getElementById("paymentModal").classList.add("active");
    document.body.style.overflow = "hidden";
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
}

// Navigation active state
function updateActiveNavLink() {
  const sections = document.querySelectorAll(".section");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollPosition = window.scrollY + 150;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

// Smooth scroll for nav links
function initSmoothScroll() {
  const navLinks = document.querySelectorAll(".nav-link");
  const stickyNav = document.querySelector(".sticky-nav");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const navHeight = stickyNav ? stickyNav.offsetHeight : 60;
        const targetPosition = targetSection.offsetTop - navHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Generate tooltips for pricing options based on features
function generateTooltips() {
  const cards = document.querySelectorAll(".product-card, .bundle-card");

  cards.forEach((card) => {
    const features = card.querySelectorAll(".features li");
    const pricingOptions = card.querySelectorAll(".price-option");

    // Categorize features by tier
    const basicFeatures = [];
    const standardFeatures = [];
    const premiumFeatures = [];

    features.forEach((li) => {
      const tier = li.dataset.tier;
      const text = li.textContent.replace(/^\+\s*/, "").trim();

      if (!tier) {
        basicFeatures.push(text);
      } else if (tier === "standard") {
        standardFeatures.push(text);
      } else if (tier === "premium") {
        premiumFeatures.push(text);
      }
    });

    // Create tooltips for each option
    pricingOptions.forEach((option) => {
      const input = option.querySelector('input[type="radio"]');
      if (!input) return;

      const tier = input.value;
      let tooltipItems = [];
      let title = "";

      switch (tier) {
        case "basic":
          title = "Gói Cơ bản gồm:";
          tooltipItems = basicFeatures;
          break;
        case "standard":
          title = "Gói Tiêu chuẩn gồm:";
          tooltipItems = ["Tất cả trong gói Cơ bản", ...standardFeatures];
          break;
        case "premium":
          title = "Gói Nâng cao gồm:";
          tooltipItems = ["Tất cả trong gói Tiêu chuẩn", ...premiumFeatures];
          break;
      }

      // Only add tooltip if there are items
      if (tooltipItems.length > 0) {
        // Add info icon
        const infoIcon = document.createElement("span");
        infoIcon.className = "option-info";
        infoIcon.textContent = "?";
        // Tap to toggle tooltip on mobile
        infoIcon.addEventListener("click", (e) => {
          e.stopPropagation();
          const wasExpanded = infoIcon.classList.contains("expanded");
          // Close all other tooltips first
          document.querySelectorAll(".option-info.expanded").forEach((el) => {
            el.classList.remove("expanded");
          });
          if (!wasExpanded) infoIcon.classList.add("expanded");
        });
        option.appendChild(infoIcon);

        // Create tooltip
        const tooltip = document.createElement("div");
        tooltip.className = "option-tooltip";
        tooltip.innerHTML = `
          <strong>${title}</strong>
          <ul>${tooltipItems.map((item) => `<li>${item}</li>`).join("")}</ul>
        `;
        option.appendChild(tooltip);
      }
    });
  });
}

// Theme toggle — dark default, light-mode class on <html>
function initThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  const saved = localStorage.getItem("theme");
  const preferLight =
    saved === "light" ||
    (!saved && window.matchMedia("(prefers-color-scheme: light)").matches);

  if (preferLight) {
    document.documentElement.classList.add("light-mode");
    toggle.innerHTML = "&#9728;"; // sun
  }

  toggle.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("light-mode");
    toggle.innerHTML = isLight ? "&#9728;" : "&#9790;"; // sun / moon
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
}

// Scroll animations — IntersectionObserver
function initScrollAnimations() {
  const cards = document.querySelectorAll(
    ".product-card, .bundle-card, .section-header",
  );
  cards.forEach((card) => card.classList.add("animate-on-scroll"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );

  document
    .querySelectorAll(".animate-on-scroll")
    .forEach((el) => observer.observe(el));
}

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  // Theme toggle
  initThemeToggle();

  // Scroll animations
  initScrollAnimations();

  // Generate tooltips for pricing options
  generateTooltips();

  // Form event listeners
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", handleFormSubmit);
  }

  // Update total when option or quantity changes
  const formOptions = document.querySelectorAll(
    '#formOptions input[type="radio"]',
  );
  formOptions.forEach((radio) => {
    radio.addEventListener("change", updateTotal);
  });

  const quantityInput = document.getElementById("formQuantity");
  if (quantityInput) {
    quantityInput.addEventListener("input", updateTotal);
  }

  // Close modal when clicking outside
  const registerModal = document.getElementById("registerModal");
  const paymentModal = document.getElementById("paymentModal");

  if (registerModal) {
    registerModal.addEventListener("click", (e) => {
      if (e.target === registerModal) closeModal();
    });
  }

  if (paymentModal) {
    paymentModal.addEventListener("click", (e) => {
      if (e.target === paymentModal) closePaymentModal();
    });
  }

  // Escape key to close modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closePaymentModal();
    }
  });

  // Initialize smooth scroll
  initSmoothScroll();

  // Scroll event for nav active state
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveNavLink();
        ticking = false;
      });
      ticking = true;
    }
  });

  updateActiveNavLink();
});

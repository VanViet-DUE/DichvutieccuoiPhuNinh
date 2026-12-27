/* ==========================================================================
   Dịch Vụ Tiệc Ẩm Thực Phú Ninh — Interactive Logic
   ========================================================================== */

const MENU_DATA = {
  housewarming: {
    label: 'Tiệc Giỗ – Nhà Mới',
    tiers: [
      {
        id: 'house-cozy',
        tierLabel: 'Gói Tiêu Chuẩn',
        name: 'Thực Đơn 1',
        price: 1600000,
        popular: false,
        dishes: [
          'Món chờ: Nem chờ',
          'Khai vị: Trộn búp chuối hải sản + Ram – Chả – Bánh bột lọc',
          'Súp hải sản',
          'Gà – Bánh chưng',
          'Tôm luộc',
          'Mực hấp gừng',
          'Bê non ngũ vị',
          'Cà ri sườn bò nấm',
          'Tráng miệng: Trái cây'
        ]
      },
      {
        id: 'house-gathering',
        tierLabel: 'Gói Thịnh Soạn',
        name: 'Thực Đơn 2',
        price: 1700000,
        popular: true,
        dishes: [
          'Món chờ: Nem chờ',
          'Khai vị: Bắp chuối trộn bò búp + Ram – Chả – Bánh dày',
          'Súp',
          'Gà tiềm nguyên con',
          'Tôm rang muối',
          'Mực hấp',
          'Giò heo hầm',
          'Lẩu cá',
          'Tráng miệng: Trái cây'
        ]
      },
      {
        id: 'house-prosperity',
        tierLabel: 'Gói Truyền Thống',
        name: 'Thực Đơn 3',
        price: 1600000,
        popular: false,
        dishes: [
          'Khai vị: Nem chờ – Chuối chần',
          'Món chính: Búp chuối trộn hải sản + Ram – Chả – Bánh lọc',
          'Xáo bò',
          'Gà nướng – Xôi chiên',
          'Tôm luộc',
          'Mực hấp gừng',
          'Lẩu thập cẩm',
          'Tráng miệng: Trái cây'
        ]
      },
      {
        id: 'house-saver',
        tierLabel: 'Gói Tiết Kiệm',
        name: 'Thực Đơn 4',
        price: 1550000,
        popular: false,
        dishes: [
          'Khai vị: Nem chờ',
          'Món chính: Trộn bò búp bóp chua + Ram – Chả – Bánh lọc',
          'Súp hải sản',
          'Gà luộc – Bánh chưng',
          'Tôm rang muối',
          'Mực hấp',
          'Cà ri sườn bò – Bánh mì',
          'Tráng miệng: Trái cây'
        ]
      }
    ]
  }
};

function formatVND(amount) {
  return amount.toLocaleString('vi-VN') + 'đ';
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header scroll state & mobile navigation
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  const updateHeader = () => {
    if (window.scrollY > 36) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. Render Sample Menus
  const menuGrid = document.getElementById('menuGrid');
  const menuTabs = document.querySelectorAll('.menu-tab');

  function renderMenus(categoryKey) {
    const category = MENU_DATA[categoryKey];
    if (!category || !menuGrid) return;

    menuTabs.forEach((tab) => {
      const isMatch = tab.dataset.tab === categoryKey;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    menuGrid.innerHTML = category.tiers
      .map((tier) => {
        const dishesHtml = tier.dishes
          .map(
            (dish, idx) =>
              `<li><span class="dish-num">${idx + 1}</span><span>${dish}</span></li>`
          )
          .join('');

        return `
          <article class="menu-card ${tier.popular ? 'popular' : ''}">
            ${tier.popular ? '<span class="menu-popular-badge">Được chọn nhiều nhất</span>' : ''}
            <div class="menu-card-header">
              <div class="menu-tier">${tier.tierLabel}</div>
              <h3 class="menu-name">${tier.name}</h3>
              <div class="menu-price">${formatVND(tier.price)} <span>/ bàn 10 khách</span></div>
            </div>
            <ul class="dish-list">${dishesHtml}</ul>
            <div class="menu-card-actions">
              <a href="tel:0973975127" class="btn btn-primary btn-block">
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Gọi Đặt Ngay: 0973 975 127
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => renderMenus(tab.dataset.tab));
  });

  renderMenus('housewarming');

  // 3. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});

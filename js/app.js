// 零售小程序商城 - 页面交互脚本

// 全局变量
let currentPage = 'home.html';
let cartCount = 3; // 初始购物车数量
let isAnimating = false;

// DOM 加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// 初始化应用
function initializeApp() {
  // 添加页面切换动画
  setupPageTransitions();
  
  // 初始化底部导航
  setupBottomNavigation();
  
  // 初始化购物车徽章
  updateCartBadge();
  
  // 初始化搜索功能
  setupSearchFunctionality();
  
  // 初始化商品卡片点击事件
  setupProductCardInteractions();
  
  // 初始化规格选择弹窗
  setupSpecPopup();
  
  // 初始化图片轮播
  setupImageCarousel();
  
  // 初始化倒计时
  setupCountdown();
  
  // 初始化订单页面交互
  setupOrderPageInteractions();
  
  // 初始化购物车下拉菜单
  setupCartDropdown();
}

// 设置页面切换动画
function setupPageTransitions() {
  const appFrame = document.getElementById('app-frame');
  
  // 监听 iframe 加载完成事件
  if (appFrame) {
    appFrame.addEventListener('load', function() {
      // 添加淡入动画
      appFrame.classList.add('fade-in');
      
      // 更新当前页面状态
      updatePageState();
    });
  }
}

// 导航到指定页面
function navigateTo(page) {
  if (isAnimating || currentPage === page) return;
  
  isAnimating = true;
  
  const appFrame = document.getElementById('app-frame');
  if (!appFrame) return;
  
  // 添加页面切换动画
  appFrame.classList.add('slide-up');
  
  // 延迟加载新页面
  setTimeout(() => {
    appFrame.src = page;
    currentPage = page;
    
    // 更新底部导航状态
    updateBottomNavigation(page);
    
    // 移除动画类
    setTimeout(() => {
      appFrame.classList.remove('slide-up');
      isAnimating = false;
    }, 300);
  }, 200);
}

// 更新底部导航状态
function updateBottomNavigation(activePage) {
  const navItems = document.querySelectorAll('.bottom-nav-item');
  
  navItems.forEach(item => {
    item.classList.remove('active');
  });
  
  // 根据页面设置激活状态
  if (activePage.includes('home')) {
    navItems[0]?.classList.add('active');
  } else if (activePage.includes('category')) {
    navItems[1]?.classList.add('active');
  } else if (activePage.includes('cart')) {
    navItems[2]?.classList.add('active');
  } else if (activePage.includes('me') || activePage.includes('profile') || activePage.includes('order')) {
    navItems[3]?.classList.add('active');
  }
}

// 设置底部导航
function setupBottomNavigation() {
  // 底部导航已在 HTML 中直接设置了 onclick 事件
  // 这里可以添加额外的交互效果
  const navItems = document.querySelectorAll('.bottom-nav-item');
  
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      // 添加点击效果
      this.classList.add('pulse-once');
      setTimeout(() => {
        this.classList.remove('pulse-once');
      }, 300);
    });
  });
}

// 更新购物车徽章
function updateCartBadge() {
  const cartBadges = document.querySelectorAll('.cart-badge');
  
  cartBadges.forEach(badge => {
    if (cartCount > 0) {
      badge.textContent = cartCount > 99 ? '99+' : cartCount;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  });
}

// 添加商品到购物车
function addToCart(productId, productName, price) {
  // 模拟添加到购物车
  cartCount++;
  updateCartBadge();
  
  // 显示添加成功提示
  showToast('已添加到购物车');
}

// 显示提示信息
function showToast(message, duration = 2000) {
  // 创建提示元素
  const toast = document.createElement('div');
  toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-black text-white px-4 py-2 rounded-lg z-50 fade-in';
  toast.textContent = message;
  
  // 添加到页面
  document.body.appendChild(toast);
  
  // 自动移除
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, duration);
}

// 设置搜索功能
function setupSearchFunctionality() {
  // 这里可以添加搜索功能的实现
  // 由于搜索框在各个页面中，具体实现需要在各页面的脚本中处理
}

// 设置商品卡片交互
function setupProductCardInteractions() {
  // 这里可以添加商品卡片的通用交互逻辑
  // 具体实现需要在各页面的脚本中处理
}

// 设置规格选择弹窗
function setupSpecPopup() {
  // 这里可以添加规格选择弹窗的通用逻辑
  // 具体实现需要在商品详情页的脚本中处理
}

// 设置图片轮播
function setupImageCarousel() {
  // 这里可以添加图片轮播的通用逻辑
  // 具体实现需要在各页面的脚本中处理
}

// 设置倒计时
function setupCountdown() {
  // 这里可以添加倒计时的通用逻辑
  // 具体实现需要在各页面的脚本中处理
}

// 设置订单页面交互
function setupOrderPageInteractions() {
  // 这里可以添加订单页面的通用交互逻辑
  // 具体实现需要在订单页面的脚本中处理
}

// 设置购物车下拉菜单
function setupCartDropdown() {
  const cartNavLink = document.getElementById('cart-nav-link');
  const cartDropdown = document.getElementById('cart-dropdown');
  
  if (cartNavLink && cartDropdown) {
    // 点击购物车图标切换下拉菜单
    cartNavLink.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 切换下拉菜单显示状态
      const isHidden = cartDropdown.classList.contains('hidden');
      
      if (isHidden) {
        // 显示下拉菜单
        cartDropdown.classList.remove('hidden');
        // 使用 setTimeout 确保 CSS 类已应用后再添加 show 类
        setTimeout(() => {
          cartDropdown.classList.add('show');
        }, 10);
      } else {
        // 隐藏下拉菜单
        cartDropdown.classList.remove('show');
        // 等待动画完成后再添加 hidden 类
        setTimeout(() => {
          cartDropdown.classList.add('hidden');
        }, 300);
      }
    });
    
    // 点击页面其他地方关闭下拉菜单
    document.addEventListener('click', function(e) {
      if (!cartNavLink.contains(e.target) && !cartDropdown.contains(e.target)) {
        // 只有当下拉菜单显示时才处理
        if (!cartDropdown.classList.contains('hidden')) {
          cartDropdown.classList.remove('show');
          setTimeout(() => {
            cartDropdown.classList.add('hidden');
          }, 300);
        }
      }
    });
    
    // 初始化"去结算"按钮事件
    const checkoutBtn = document.getElementById('checkout-dropdown-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function() {
        // 调用结算功能
        processCheckout();
      });
    }
    
    // 初始化"查看购物车"按钮事件
    const viewCartBtn = document.getElementById('view-cart-btn');
    if (viewCartBtn) {
      viewCartBtn.addEventListener('click', function() {
        // 导航到购物车页面
        navigateTo('cart.html');
        // 关闭下拉菜单
        cartDropdown.classList.add('hidden');
      });
    }
  }
}

// 处理结算功能
function processCheckout() {
  // 获取购物车数据
  const cartItems = getCartItems();
  const selectedItems = cartItems.filter(item => item.selected);
  
  if (selectedItems.length === 0) {
    showToast('请选择要结算的商品');
    return;
  }
  
  // 保存选中的商品到localStorage，供结算页面使用
  localStorage.setItem('checkoutItems', JSON.stringify(selectedItems));
  
  // 关闭下拉菜单
  const cartDropdown = document.getElementById('cart-dropdown');
  if (cartDropdown && !cartDropdown.classList.contains('hidden')) {
    cartDropdown.classList.remove('show');
    setTimeout(() => {
      cartDropdown.classList.add('hidden');
    }, 300);
  }
  
  // 导航到结算页面
  navigateTo('checkout.html');
}

// 获取购物车数据
function getCartItems() {
  // 这里应该从本地存储或全局变量中获取购物车数据
  // 目前返回模拟数据
  return [
    { id: 1, name: '红富士苹果', price: 39.9, quantity: 2, selected: true },
    { id: 2, name: '新鲜香蕉', price: 19.9, quantity: 1, selected: true },
    { id: 3, name: '精选橙子', price: 29.8, quantity: 1, selected: false }
  ];
}

// 更新页面状态
function updatePageState() {
  // 根据当前页面执行特定逻辑
  console.log('当前页面:', currentPage);
}

// 工具函数：格式化价格
function formatPrice(price) {
  return '¥' + parseFloat(price).toFixed(2);
}

// 工具函数：格式化倒计时
function formatCountdown(endTime) {
  const now = Date.now();
  const remaining = Math.max(0, endTime - now);
  
  if (remaining <= 0) return '已结束';
  
  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
  
  return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
}

// 工具函数：补零
function padZero(num) {
  return num < 10 ? '0' + num : num.toString();
}

// 工具函数：防抖
function debounce(func, wait) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(context, args);
    }, wait);
  };
}

// 工具函数：节流
function throttle(func, wait) {
  let lastTime = 0;
  return function() {
    const now = Date.now();
    if (now - lastTime >= wait) {
      func.apply(this, arguments);
      lastTime = now;
    }
  };
}

// 导出全局函数供 HTML 使用
window.navigateTo = navigateTo;
window.addToCart = addToCart;
window.showToast = showToast;
window.formatPrice = formatPrice;
window.formatCountdown = formatCountdown;
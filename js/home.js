// 首页交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeHomePage();
});

// 初始化首页
function initializeHomePage() {
  // 初始化轮播图
  initBannerCarousel();
  
  // 初始化限时秒杀倒计时
  initFlashSaleCountdown();
  
  // 初始化商品卡片点击事件
  initProductCardClick();
  
  // 初始化分类导航点击事件
  initCategoryNavigation();
  
  // 初始化底部导航交互
  initBottomNavigation();
  
  // 加载商品数据
  loadHomeProducts();
}

// 初始化底部导航交互
function initBottomNavigation() {
  const navItems = document.querySelectorAll('.bottom-nav-item');
  
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 获取页面名称
      const pageName = this.getAttribute('data-page');
      
      // 在控制台输出点击的菜单名称
      console.log('点击了菜单:', pageName);
      
      // 移除所有导航项的激活状态
      navItems.forEach(navItem => {
        navItem.classList.remove('text-primary');
        navItem.classList.add('text-gray-500');
      });
      
      // 设置当前点击项为激活状态
      this.classList.remove('text-gray-500');
      this.classList.add('text-primary');
      
      // 如果是购物车，保持数字提示不变
      if (pageName === 'cart') {
        const cartBadge = this.querySelector('.absolute');
        if (cartBadge) {
          cartBadge.classList.remove('hidden');
        }
      }
      
      // 页面跳转逻辑
      let targetPage = '';
      switch(pageName) {
        case 'home':
          targetPage = 'home.html';
          break;
        case 'category':
          targetPage = 'category.html';
          break;
        case 'cart':
          targetPage = 'cart.html';
          break;
        case 'me':
          targetPage = 'me.html';
          break;
      }
      
      // 使用父窗口的navigateTo函数进行页面跳转
      if (targetPage && window.parent && window.parent.navigateTo) {
        window.parent.navigateTo(targetPage);
      }
    });
  });
}

// 初始化轮播图
function initBannerCarousel() {
  const bannerIndicators = document.querySelectorAll('.carousel-indicator');
  let currentBanner = 0;
  
  // 自动轮播
  setInterval(() => {
    currentBanner = (currentBanner + 1) % bannerIndicators.length;
    updateBannerIndicator(currentBanner);
  }, 3000);
  
  // 点击指示器切换
  bannerIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      currentBanner = index;
      updateBannerIndicator(currentBanner);
    });
  });
}

// 更新轮播图指示器
function updateBannerIndicator(index) {
  const indicators = document.querySelectorAll('.carousel-indicator');
  indicators.forEach((indicator, i) => {
    if (i === index) {
      indicator.classList.add('active');
    } else {
      indicator.classList.remove('active');
    }
  });
}

// 初始化限时秒杀倒计时
function initFlashSaleCountdown() {
  // 获取所有倒计时元素
  const countdownElements = document.querySelectorAll('.countdown');
  
  // 设置结束时间（1小时后）
  const endTime = Date.now() + 3600000;
  
  // 更新倒计时
  function updateCountdown() {
    countdownElements.forEach(element => {
      element.textContent = formatCountdown(endTime);
    });
    
    // 如果倒计时结束，显示"已结束"
    if (Date.now() >= endTime) {
      countdownElements.forEach(element => {
        element.textContent = '已结束';
      });
      return;
    }
    
    // 继续更新
    setTimeout(updateCountdown, 1000);
  }
  
  // 立即更新一次
  updateCountdown();
}

// 初始化商品卡片点击事件
function initProductCardClick() {
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    card.addEventListener('click', function() {
      // 添加点击动画
      this.classList.add('pulse-once');
      
      // 获取商品ID
      const productId = this.getAttribute('data-product-id');
      
      // 导航到商品详情页
      if (productId) {
        window.parent.navigateTo(`product.html?id=${productId}`);
      }
      
      // 移除动画类
      setTimeout(() => {
        this.classList.remove('pulse-once');
      }, 300);
    });
  });
}

// 初始化分类导航点击事件
function initCategoryNavigation() {
  const categoryItems = document.querySelectorAll('.category-item');
  
  categoryItems.forEach(item => {
    item.addEventListener('click', function() {
      // 获取分类ID
      const categoryId = this.getAttribute('data-category-id');
      
      // 导航到分类页面
      if (categoryId) {
        window.parent.navigateTo(`category.html?id=${categoryId}`);
      }
    });
  });
}

// 加载商品数据
function loadHomeProducts() {
  // 模拟加载商品数据
  setTimeout(() => {
    // 这里可以添加从服务器加载商品数据的逻辑
    console.log('首页商品数据加载完成');
  }, 500);
}

// 查看更多商品
function viewMoreProducts(type) {
  if (type === 'flash') {
    window.parent.navigateTo('category.html?type=flash');
  } else if (type === 'featured') {
    window.parent.navigateTo('category.html?type=featured');
  }
}
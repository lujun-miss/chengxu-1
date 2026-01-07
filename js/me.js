// 个人中心页面交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeMePage();
});

// 初始化个人中心页
function initializeMePage() {
  // 初始化用户信息
  initUserInfo();
  
  // 初始化订单状态
  initOrderStatus();
  
  // 初始化功能入口
  initFeatureEntries();
  
  // 初始化设置选项
  initSettings();
  
  // 初始化底部导航交互
  initBottomNavigation();
  
  // 加载个人数据
  loadPersonalData();
}

// 初始化用户信息
function initUserInfo() {
  const loginBtn = document.querySelector('.login-btn');
  const avatarImg = document.querySelector('.user-avatar');
  const userName = document.querySelector('.user-name');
  
  // 检查是否已登录
  const isLoggedIn = checkLoginStatus();
  
  if (isLoggedIn) {
    // 显示用户信息
    const userInfo = getUserInfo();
    
    if (avatarImg && userInfo.avatar) {
      avatarImg.src = userInfo.avatar;
    }
    
    if (userName && userInfo.name) {
      userName.textContent = userInfo.name;
    }
    
    // 隐藏登录按钮
    if (loginBtn) {
      loginBtn.style.display = 'none';
    }
  } else {
    // 显示登录按钮
    if (loginBtn) {
      loginBtn.style.display = 'block';
      loginBtn.addEventListener('click', function() {
        // 跳转到登录页面
        window.location.href = 'login.html';
      });
    }
    
    // 隐藏用户信息
    if (avatarImg) {
      avatarImg.src = 'images/default-avatar.png';
    }
    
    if (userName) {
      userName.textContent = '点击登录';
    }
  }
  
  // 点击头像区域
  const userHeader = document.querySelector('.user-header');
  if (userHeader) {
    userHeader.addEventListener('click', function() {
      if (!isLoggedIn) {
        // 跳转到登录页面
        window.location.href = 'login.html';
      } else {
        // 跳转到个人信息页面
        window.location.href = 'profile.html';
      }
    });
  }
}

// 初始化订单状态
function initOrderStatus() {
  const orderItems = document.querySelectorAll('.order-item');
  
  orderItems.forEach(item => {
    item.addEventListener('click', function() {
      const status = this.dataset.status;
      
      // 跳转到订单列表页面，并传递状态参数
      window.location.href = `order.html?status=${status}`;
    });
  });
}

// 初始化功能入口
function initFeatureEntries() {
  const featureItems = document.querySelectorAll('.feature-item');
  
  featureItems.forEach(item => {
    item.addEventListener('click', function() {
      const feature = this.dataset.feature;
      
      switch (feature) {
        case 'address':
          // 跳转到地址管理页面
          window.location.href = 'address.html';
          break;
        case 'coupon':
          // 跳转到优惠券页面
          window.location.href = 'coupon.html';
          break;
        case 'favorite':
          // 跳转到收藏页面
          window.location.href = 'favorite.html';
          break;
        case 'history':
          // 跳转到浏览历史页面
          window.location.href = 'history.html';
          break;
        case 'feedback':
          // 跳转到意见反馈页面
          window.location.href = 'feedback.html';
          break;
        case 'about':
          // 跳转到关于我们页面
          window.location.href = 'about.html';
          break;
        default:
          console.log('未知功能:', feature);
      }
    });
  });
}

// 初始化设置选项
function initSettings() {
  const settingItems = document.querySelectorAll('.setting-item');
  
  settingItems.forEach(item => {
    item.addEventListener('click', function() {
      const setting = this.dataset.setting;
      
      switch (setting) {
        case 'notification':
          // 跳转到通知设置页面
          window.location.href = 'notification-setting.html';
          break;
        case 'privacy':
          // 跳转到隐私设置页面
          window.location.href = 'privacy-setting.html';
          break;
        case 'language':
          // 跳转到语言设置页面
          window.location.href = 'language-setting.html';
          break;
        case 'clear-cache':
          // 清除缓存
          clearCache();
          break;
        default:
          console.log('未知设置:', setting);
      }
    });
  });
  
  // 退出登录按钮
  const logoutBtn = document.querySelector('.logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      logout();
    });
  }
}

// 检查登录状态
function checkLoginStatus() {
  const token = localStorage.getItem('token');
  return !!token;
}

// 获取用户信息
function getUserInfo() {
  const userInfoStr = localStorage.getItem('userInfo');
  return userInfoStr ? JSON.parse(userInfoStr) : {};
}

// 加载个人数据
function loadPersonalData() {
  // 检查登录状态
  const isLoggedIn = checkLoginStatus();
  
  if (!isLoggedIn) {
    return;
  }
  
  // 加载订单数量
  loadOrderCount();
  
  // 加载优惠券数量
  loadCouponCount();
  
  // 加载收藏数量
  loadFavoriteCount();
}

// 加载订单数量
function loadOrderCount() {
  // 这里应该从服务器获取订单数量
  // 简化处理，使用模拟数据
  
  const orderCounts = {
    pending: 2,    // 待付款
    paid: 1,        // 待发货
    shipped: 3,    // 待收货
    completed: 0   // 待评价
  };
  
  // 更新订单数量显示
  updateOrderCount('pending', orderCounts.pending);
  updateOrderCount('paid', orderCounts.paid);
  updateOrderCount('shipped', orderCounts.shipped);
  updateOrderCount('completed', orderCounts.completed);
}

// 更新订单数量显示
function updateOrderCount(status, count) {
  const badge = document.querySelector(`.order-item[data-status="${status}"] .badge`);
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'block' : 'none';
  }
}

// 加载优惠券数量
function loadCouponCount() {
  // 这里应该从服务器获取优惠券数量
  // 简化处理，使用模拟数据
  const couponCount = 5;
  
  // 更新优惠券数量显示
  const badge = document.querySelector('.feature-item[data-feature="coupon"] .badge');
  if (badge) {
    badge.textContent = couponCount;
    badge.style.display = couponCount > 0 ? 'block' : 'none';
  }
}

// 加载收藏数量
function loadFavoriteCount() {
  // 从本地存储获取收藏数量
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const favoriteCount = favorites.length;
  
  // 更新收藏数量显示
  const badge = document.querySelector('.feature-item[data-feature="favorite"] .badge');
  if (badge) {
    badge.textContent = favoriteCount;
    badge.style.display = favoriteCount > 0 ? 'block' : 'none';
  }
}

// 清除缓存
function clearCache() {
  // 显示确认对话框
  if (confirm('确定要清除缓存吗？')) {
    // 清除本地存储中的非必要数据
    const keysToRemove = ['searchHistory', 'browseHistory', 'tempData'];
    
    keysToRemove.forEach(key => {
      localStorage.removeItem(key);
    });
    
    // 显示成功提示
    showToast('缓存已清除');
  }
}

// 退出登录
function logout() {
  // 显示确认对话框
  if (confirm('确定要退出登录吗？')) {
    // 清除登录信息
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    
    // 显示成功提示
    showToast('已退出登录');
    
    // 重新加载页面
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }
}

// 显示提示信息
function showToast(message) {
  // 创建提示元素
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  
  // 添加到页面
  document.body.appendChild(toast);
  
  // 显示动画
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // 自动隐藏
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 2000);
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
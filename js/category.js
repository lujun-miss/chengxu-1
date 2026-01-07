// 分类页面交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeCategoryPage();
});

// 初始化分类页面
function initializeCategoryPage() {
  // 初始化左侧分类导航
  initCategorySidebar();
  
  // 初始化子分类标签
  initSubcategoryTags();
  
  // 初始化商品列表
  initProductList();
  
  // 初始化排序和筛选
  initSortAndFilter();
  
  // 初始化底部导航交互
  initBottomNavigation();
  
  // 加载分类数据
  loadCategoryData();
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

// 初始化左侧分类导航
function initCategorySidebar() {
  const categoryItems = document.querySelectorAll('.category-item');
  
  categoryItems.forEach(item => {
    item.addEventListener('click', function() {
      // 移除所有激活状态
      categoryItems.forEach(cat => {
        cat.classList.remove('active');
      });
      
      // 添加当前激活状态
      this.classList.add('active');
      
      // 获取分类ID
      const categoryId = this.getAttribute('data-category-id');
      
      // 加载子分类和商品
      if (categoryId) {
        loadSubcategories(categoryId);
        loadProducts(categoryId);
      }
    });
  });
}

// 初始化子分类标签
function initSubcategoryTags() {
  const subcategoryTags = document.querySelectorAll('.subcategory-tag');
  
  subcategoryTags.forEach(tag => {
    tag.addEventListener('click', function() {
      // 移除所有激活状态
      subcategoryTags.forEach(t => {
        t.classList.remove('active');
      });
      
      // 添加当前激活状态
      this.classList.add('active');
      
      // 获取子分类ID
      const subcategoryId = this.getAttribute('data-subcategory-id');
      
      // 加载商品
      if (subcategoryId) {
        loadProductsBySubcategory(subcategoryId);
      }
    });
  });
}

// 初始化商品列表
function initProductList() {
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

// 初始化排序和筛选
function initSortAndFilter() {
  // 排序按钮
  const sortButtons = document.querySelectorAll('.sort-btn');
  sortButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 移除所有激活状态
      sortButtons.forEach(btn => {
        btn.classList.remove('active');
      });
      
      // 添加当前激活状态
      this.classList.add('active');
      
      // 获取排序方式
      const sortBy = this.getAttribute('data-sort');
      
      // 重新排序商品
      if (sortBy) {
        sortProducts(sortBy);
      }
    });
  });
  
  // 筛选按钮
  const filterButton = document.querySelector('.filter-btn');
  if (filterButton) {
    filterButton.addEventListener('click', function() {
      // 切换筛选面板显示状态
      const filterPanel = document.querySelector('.filter-panel');
      if (filterPanel) {
        filterPanel.classList.toggle('show');
      }
    });
  }
}

// 加载分类数据
function loadCategoryData() {
  // 从URL参数获取分类ID
  const urlParams = new URLSearchParams(window.location.search);
  const categoryId = urlParams.get('id');
  
  if (categoryId) {
    // 激活对应分类
    const categoryItem = document.querySelector(`.category-item[data-category-id="${categoryId}"]`);
    if (categoryItem) {
      categoryItem.click();
    }
  } else {
    // 默认激活第一个分类
    const firstCategory = document.querySelector('.category-item');
    if (firstCategory) {
      firstCategory.click();
    }
  }
}

// 加载子分类
function loadSubcategories(categoryId) {
  // 模拟加载子分类数据
  setTimeout(() => {
    // 这里可以添加从服务器加载子分类数据的逻辑
    console.log(`加载分类 ${categoryId} 的子分类`);
  }, 300);
}

// 加载商品
function loadProducts(categoryId) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟加载商品数据
  setTimeout(() => {
    // 这里可以添加从服务器加载商品数据的逻辑
    console.log(`加载分类 ${categoryId} 的商品`);
    
    // 隐藏加载状态
    hideLoadingState();
  }, 800);
}

// 根据子分类加载商品
function loadProductsBySubcategory(subcategoryId) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟加载商品数据
  setTimeout(() => {
    // 这里可以添加从服务器加载商品数据的逻辑
    console.log(`加载子分类 ${subcategoryId} 的商品`);
    
    // 隐藏加载状态
    hideLoadingState();
  }, 800);
}

// 排序商品
function sortProducts(sortBy) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟排序商品数据
  setTimeout(() => {
    // 这里可以添加排序商品数据的逻辑
    console.log(`按 ${sortBy} 排序商品`);
    
    // 隐藏加载状态
    hideLoadingState();
  }, 500);
}

// 显示加载状态
function showLoadingState() {
  const productList = document.querySelector('.product-list');
  if (productList) {
    productList.innerHTML = `
      <div class="loading-state">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>
    `;
  }
}

// 隐藏加载状态
function hideLoadingState() {
  // 这里可以添加恢复商品列表显示的逻辑
  // 实际情况下，应该用加载后的商品数据替换加载状态
}
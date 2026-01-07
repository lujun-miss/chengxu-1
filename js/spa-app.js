// 零售小程序商城 - 单页面应用 (SPA) 脚本

// 全局变量
let currentPage = 'home';
let cartCount = 3; // 初始购物车数量

// DOM 加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// 初始化应用
function initializeApp() {
  // 初始化底部导航
  setupBottomNavigation();
  
  // 初始化购物车功能
  setupCartFunctionality();
  
  // 初始化分类页面功能
  setupCategoryFunctionality();
  
  // 初始化搜索功能
  setupSearchFunctionality();
  
  // 初始化倒计时
  setupCountdown();
  
  // 显示默认页面
  showPage('home');
}

// 设置底部导航
function setupBottomNavigation() {
  const navItems = document.querySelectorAll('.bottom-nav-item');
  
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 获取页面名称
      const pageName = this.getAttribute('data-page');
      
      // 在控制台输出点击的菜单名称
      console.log('点击了菜单:', pageName);
      
      // 显示对应页面
      showPage(pageName);
    });
  });
}

// 显示指定页面
function showPage(pageName) {
  // 隐藏所有页面
  const pages = document.querySelectorAll('.page-content');
  pages.forEach(page => {
    page.classList.add('hidden');
  });
  
  // 显示目标页面
  const targetPage = document.getElementById(`${pageName}-page`);
  if (targetPage) {
    targetPage.classList.remove('hidden');
  }
  
  // 更新底部导航状态
  updateBottomNavigation(pageName);
  
  // 更新当前页面
  currentPage = pageName;
  
  // 执行页面特定的初始化
  initializePage(pageName);
  
  // 修复图片URL（确保直接打开HTML文件时也能正常显示）
  if (window.fixImageUrls) {
    // 使用setTimeout确保DOM更新完成后再修复图片
    setTimeout(window.fixImageUrls, 100);
  }
}

// 更新底部导航状态
function updateBottomNavigation(activePage) {
  const navItems = document.querySelectorAll('.bottom-nav-item');
  
  // 对于确认订单和订单成功页面，不激活任何底部导航项
  if (activePage === 'checkout' || activePage === 'order-success') {
    navItems.forEach(item => {
      item.classList.remove('text-primary');
      item.classList.add('text-gray-500');
    });
    return;
  }
  
  navItems.forEach(item => {
    const pageName = item.getAttribute('data-page');
    
    // 移除所有激活状态
    item.classList.remove('text-primary');
    item.classList.add('text-gray-500');
    
    // 设置当前页面为激活状态
    if (pageName === activePage) {
      item.classList.remove('text-gray-500');
      item.classList.add('text-primary');
      
      // 如果是购物车，保持数字提示不变
      if (pageName === 'cart') {
        const cartBadge = item.querySelector('.absolute');
        if (cartBadge) {
          cartBadge.classList.remove('hidden');
        }
      }
    }
  });
}

// 页面特定的初始化
function initializePage(pageName) {
  switch(pageName) {
    case 'home':
      initializeHomePage();
      break;
    case 'category':
      initializeCategoryPage();
      break;
    case 'cart':
      initializeCartPage();
      break;
    case 'checkout':
      initializeCheckoutPage();
      break;
    case 'order-success':
      initializeOrderSuccessPage();
      break;
    case 'me':
      initializeMePage();
      break;
  }
}

// 初始化首页
function initializeHomePage() {
  console.log('初始化首页');
  // 可以在这里添加首页特定的初始化逻辑
}

// 初始化分类页面
function initializeCategoryPage() {
  console.log('初始化分类页面');
  setupCategorySidebar();
  setupSubcategoryTags();
}

// 初始化购物车页面
function initializeCartPage() {
  console.log('初始化购物车页面');
  setupCartItems();
}

// 初始化个人中心页面
function initializeMePage() {
  console.log('初始化个人中心页面');
  // 可以在这里添加个人中心页面特定的初始化逻辑
}

// 初始化确认订单页面
function initializeCheckoutPage() {
  console.log('初始化确认订单页面');
  renderCheckoutItems();
  
  // 绑定提交订单按钮
  const submitOrderBtn = document.getElementById('submit-order');
  if (submitOrderBtn) {
    submitOrderBtn.addEventListener('click', submitOrder);
  }
}

// 初始化订单成功页面
function initializeOrderSuccessPage() {
  console.log('初始化订单成功页面');
  renderOrderItems();
}

// 设置分类页面功能
function setupCategoryFunctionality() {
  // 分类侧边栏点击事件
  const categoryItems = document.querySelectorAll('#category-page aside ul li');
  categoryItems.forEach(item => {
    item.addEventListener('click', function() {
      // 移除所有激活状态
      categoryItems.forEach(cat => {
        cat.classList.remove('text-primary', 'font-medium');
        cat.classList.add('text-gray-600');
        const bar = cat.querySelector('div');
        if (bar) {
          bar.classList.add('hidden');
        }
      });
      
      // 设置当前项为激活状态
      this.classList.add('text-primary', 'font-medium');
      this.classList.remove('text-gray-600');
      const bar = this.querySelector('div');
      if (bar) {
        bar.classList.remove('hidden');
      }
      
      // 更新分类标题
      const categoryName = this.textContent.trim();
      updateCategoryBanner(categoryName);
      
      // 更新子分类标签
      updateSubcategoryTags(categoryName);
      
      // 更新商品列表
      updateProductList(categoryName);
    });
  });
}

// 设置分类侧边栏
function setupCategorySidebar() {
  // 分类侧边栏已在setupCategoryFunctionality中处理
}

// 设置子分类标签
function setupSubcategoryTags() {
  const subcategoryTags = document.querySelectorAll('#category-page .flex-wrap span');
  subcategoryTags.forEach(tag => {
    tag.addEventListener('click', function() {
      // 移除所有激活状态
      subcategoryTags.forEach(t => {
        t.classList.remove('bg-primary', 'text-white');
        t.classList.add('bg-gray-100', 'text-gray-700');
      });
      
      // 设置当前标签为激活状态
      this.classList.remove('bg-gray-100', 'text-gray-700');
      this.classList.add('bg-primary', 'text-white');
      
      // 更新商品列表
      const subcategoryName = this.textContent.trim();
      updateProductListBySubcategory(subcategoryName);
    });
  });
}

// 更新分类横幅
function updateCategoryBanner(categoryName) {
  const banner = document.querySelector('#category-page .bg-gradient-to-r');
  if (banner) {
    const titleElement = banner.querySelector('h2');
    const descElement = banner.querySelector('p');
    
    if (titleElement) titleElement.textContent = categoryName;
    if (descElement) descElement.textContent = '每日新鲜直供';
  }
}

// 更新子分类标签
function updateSubcategoryTags(categoryName) {
  // 根据分类更新子分类标签
  // 这里可以有一个映射对象，根据不同分类显示不同的子分类
  // 为了简化，这里只更新第一个标签为激活状态
  const subcategoryTags = document.querySelectorAll('#category-page .flex-wrap span');
  subcategoryTags.forEach((tag, index) => {
    if (index === 0) {
      tag.classList.remove('bg-gray-100', 'text-gray-700');
      tag.classList.add('bg-primary', 'text-white');
    } else {
      tag.classList.remove('bg-primary', 'text-white');
      tag.classList.add('bg-gray-100', 'text-gray-700');
    }
  });
}

// 更新商品列表
function updateProductList(categoryName) {
  // 这里可以根据分类加载不同的商品
  // 为了简化，这里只是模拟更新
  console.log('更新商品列表:', categoryName);
}

// 根据子分类更新商品列表
function updateProductListBySubcategory(subcategoryName) {
  // 这里可以根据子分类加载不同的商品
  // 为了简化，这里只是模拟更新
  console.log('根据子分类更新商品列表:', subcategoryName);
}

// 设置结算按钮
function setupCheckoutButton() {
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    // 添加触摸反馈效果
    checkoutBtn.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.95)';
    });
    
    checkoutBtn.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
    
    // 结算按钮点击事件
    checkoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 收集选中的商品
      const selectedItems = [];
      const selectedCheckboxes = document.querySelectorAll('.cart-item input[type="checkbox"]:checked');
      
      if (selectedCheckboxes.length === 0) {
        showToast('请选择要结算的商品');
        return;
      }
      
      // 添加按钮加载状态
      const originalText = this.textContent;
      this.disabled = true;
      this.textContent = '处理中...';
      this.classList.add('opacity-75');
      
      selectedCheckboxes.forEach(checkbox => {
        const cartItem = checkbox.closest('.cart-item');
        if (cartItem) {
          // 从DOM元素中获取商品信息
          const nameElement = cartItem.querySelector('h3');
          const priceElement = cartItem.querySelector('.text-primary.font-bold');
          const imgElement = cartItem.querySelector('img');
          const quantityText = cartItem.querySelector('.quantity-btn').parentElement.querySelector('span').textContent;
          const quantity = parseInt(quantityText);
          
          // 提取价格文本中的数字
          const priceText = priceElement ? priceElement.textContent : '¥0';
          const price = parseFloat(priceText.replace('¥', ''));
          
          // 生成商品ID（使用名称的简化版本）
          const id = nameElement ? nameElement.textContent.trim().replace(/\s+/g, '_').toLowerCase() : 'unknown';
          
          selectedItems.push({
            id: id,
            name: nameElement ? nameElement.textContent.trim() : '未知商品',
            price: price,
            image: imgElement ? imgElement.src : '',
            quantity: quantity,
            stock: 100, // 默认库存
            description: cartItem.querySelector('.text-xs.text-gray-500') ? cartItem.querySelector('.text-xs.text-gray-500').textContent : ''
          });
        }
      });
      
      // 保存选中的商品到localStorage
      localStorage.setItem('checkoutItems', JSON.stringify(selectedItems));
      
      // 计算总金额
      const totalAmount = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      localStorage.setItem('checkoutTotal', totalAmount.toString());
      
      // 显示提示信息
      showToast(`正在处理${selectedItems.length}件商品的结算...`);
      
      // 延迟一下让用户看到提示，然后跳转到结算页面
      setTimeout(() => {
        // 恢复按钮状态
        this.disabled = false;
        this.textContent = originalText;
        this.classList.remove('opacity-75');
        
        // 在SPA中直接跳转到结算页面
        window.location.href = 'checkout.html';
      }, 1000);
    });
  }
}

// 设置购物车功能
function setupCartFunctionality() {
  setupQuantityControls();
  setupItemSelection();
  setupCheckoutButton();
  
  // 全选功能
  const selectAll = document.getElementById('select-all');
  const selectAllBottom = document.getElementById('select-all-bottom');
  const checkboxes = document.querySelectorAll('.cart-item input[type="checkbox"]');
  
  if (selectAll && selectAllBottom && checkboxes.length > 0) {
    // 全选/取消全选
    function updateSelectAll() {
      const checkedCount = document.querySelectorAll('.cart-item input[type="checkbox"]:checked').length;
      const allChecked = checkedCount === checkboxes.length;
      
      selectAll.checked = allChecked;
      selectAllBottom.checked = allChecked;
      
      // 更新结算按钮
      const checkoutBtn = document.getElementById('checkout-btn');
      if (checkoutBtn) {
        checkoutBtn.textContent = `去结算(${checkedCount})`;
      }
      
      // 更新总价
      updateTotalPrice();
    }
    
    // 全选按钮点击事件
    selectAll.addEventListener('change', function() {
      checkboxes.forEach(checkbox => {
        checkbox.checked = this.checked;
      });
      if (selectAllBottom) selectAllBottom.checked = this.checked;
      updateSelectAll();
    });
    
    // 底部全选按钮点击事件
    if (selectAllBottom) {
      selectAllBottom.addEventListener('change', function() {
        checkboxes.forEach(checkbox => {
          checkbox.checked = this.checked;
        });
        if (selectAll) selectAll.checked = this.checked;
        updateSelectAll();
      });
    }
    
    // 商品项选择事件
    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('change', updateSelectAll);
    });
  }
  
  // 初始化总价和结算按钮
  updateTotalPrice();
}

// 设置购物车项
function setupCartItems() {
  // 购物车功能已在setupCartFunctionality中处理
}

// 更新总价
function updateTotalPrice() {
  let totalPrice = 0;
  const cartItems = document.querySelectorAll('.cart-item');
  
  cartItems.forEach(item => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    if (checkbox && checkbox.checked) {
      const priceElement = item.querySelector('.text-primary.font-bold');
      if (priceElement) {
        const priceText = priceElement.textContent;
        const price = parseFloat(priceText.replace('¥', ''));
        const quantitySpan = item.querySelector('.quantity-btn').parentElement.querySelector('span');
        if (quantitySpan) {
          const quantity = parseInt(quantitySpan.textContent);
          totalPrice += price * quantity;
        }
      }
    }
  });
  
  const totalPriceElement = document.querySelector('.text-primary.font-bold.text-base');
  if (totalPriceElement) {
    totalPriceElement.textContent = `¥${totalPrice.toFixed(1)}`;
  }
}

// 设置搜索功能
function setupSearchFunctionality() {
  const searchInputs = document.querySelectorAll('input[placeholder="搜索商品"]');
  searchInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      const searchTerm = e.target.value.trim();
      if (searchTerm.length > 0) {
        console.log('搜索:', searchTerm);
        // 这里可以实现搜索逻辑
      }
    });
  });
}

// 设置倒计时
function setupCountdown() {
  // 限时秒杀倒计时
  const countdownElements = document.querySelectorAll('.bg-primary.text-white.px-1.rounded');
  if (countdownElements.length === 3) {
    setInterval(() => {
      const now = new Date();
      const endTime = new Date();
      endTime.setHours(23, 59, 59);
      
      const remaining = endTime - now;
      if (remaining > 0) {
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
        
        countdownElements[0].textContent = padZero(hours);
        countdownElements[1].textContent = padZero(minutes);
        countdownElements[2].textContent = padZero(seconds);
      }
    }, 1000);
  }
}

// 添加商品到购物车
function addToCart(productId, productName, price) {
  // 模拟添加到购物车
  cartCount++;
  updateCartBadge();
  
  // 显示添加成功提示
  showToast('已添加到购物车');
}

// 更新购物车徽章
function updateCartBadge() {
  const cartBadges = document.querySelectorAll('.absolute.top-1.right-4');
  
  cartBadges.forEach(badge => {
    if (cartCount > 0) {
      badge.textContent = cartCount > 99 ? '99+' : cartCount;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  });
}

// 显示提示信息
function showToast(message, duration = 2000) {
  // 创建提示元素
  const toast = document.createElement('div');
  toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-black text-white px-4 py-2 rounded-lg z-50';
  toast.textContent = message;
  
  // 添加到页面
  document.body.appendChild(toast);
  
  // 自动移除
  setTimeout(() => {
    document.body.removeChild(toast);
  }, duration);
}

// 工具函数：补零
function padZero(num) {
  return num < 10 ? '0' + num : num.toString();
}

// 工具函数：格式化价格
function formatPrice(price) {
  return '¥' + parseFloat(price).toFixed(2);
}

// 设置数量控制
function setupQuantityControls() {
  const decreaseButtons = document.querySelectorAll('.decrease-quantity');
  const increaseButtons = document.querySelectorAll('.increase-quantity');
  
  decreaseButtons.forEach(button => {
    button.addEventListener('click', function() {
      const itemId = this.getAttribute('data-item-id');
      const quantityElement = document.getElementById(`quantity-${itemId}`);
      let quantity = parseInt(quantityElement.textContent);
      
      if (quantity > 1) {
        quantity--;
        quantityElement.textContent = quantity;
        updateCartItemTotal(itemId, quantity);
      }
    });
  });
  
  increaseButtons.forEach(button => {
    button.addEventListener('click', function() {
      const itemId = this.getAttribute('data-item-id');
      const quantityElement = document.getElementById(`quantity-${itemId}`);
      let quantity = parseInt(quantityElement.textContent);
      
      quantity++;
      quantityElement.textContent = quantity;
      updateCartItemTotal(itemId, quantity);
    });
  });
}

// 设置项目选择
function setupItemSelection() {
  const checkboxes = document.querySelectorAll('.cart-item input[type="checkbox"]');
  
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      updateSelectAllState();
      updateCartSummary();
    });
  });
}

// 更新购物车项目总价
function updateCartItemTotal(itemId, quantity) {
  const priceElement = document.getElementById(`price-${itemId}`);
  const totalElement = document.getElementById(`item-total-${itemId}`);
  
  if (priceElement && totalElement) {
    const price = parseFloat(priceElement.textContent.replace('¥', ''));
    const total = price * quantity;
    totalElement.textContent = formatPrice(total);
    updateCartSummary();
  }
}

// 更新全选状态
function updateSelectAllState() {
  const checkboxes = document.querySelectorAll('.cart-item input[type="checkbox"]');
  const selectAll = document.getElementById('select-all');
  const selectAllBottom = document.getElementById('select-all-bottom');
  
  if (checkboxes.length > 0) {
    const checkedCount = document.querySelectorAll('.cart-item input[type="checkbox"]:checked').length;
    const isChecked = checkedCount === checkboxes.length;
    
    if (selectAll) selectAll.checked = isChecked;
    if (selectAllBottom) selectAllBottom.checked = isChecked;
  }
}

// 更新购物车汇总
function updateCartSummary() {
  const checkboxes = document.querySelectorAll('.cart-item input[type="checkbox"]:checked');
  let subtotal = 0;
  
  checkboxes.forEach(checkbox => {
    const itemId = checkbox.getAttribute('data-item-id');
    const totalElement = document.getElementById(`item-total-${itemId}`);
    
    if (totalElement) {
      const total = parseFloat(totalElement.textContent.replace('¥', ''));
      subtotal += total;
    }
  });
  
  const shipping = subtotal > 0 ? 6 : 0;
  const total = subtotal + shipping;
  
  // 更新显示
  const subtotalElements = document.querySelectorAll('#cart-subtotal, #checkout-subtotal, #subtotal');
  const shippingElements = document.querySelectorAll('#cart-shipping, #shipping');
  const totalElements = document.querySelectorAll('#cart-total, #checkout-total, #total, #footer-total');
  
  subtotalElements.forEach(el => {
    if (el) el.textContent = formatPrice(subtotal);
  });
  
  shippingElements.forEach(el => {
    if (el) el.textContent = formatPrice(shipping);
  });
  
  totalElements.forEach(el => {
    if (el) el.textContent = formatPrice(total);
  });
}

// 获取购物车数据
function getCartItems() {
  // 从localStorage获取结算商品
  const checkoutItems = localStorage.getItem('checkoutItems');
  if (checkoutItems) {
    return JSON.parse(checkoutItems);
  }
  
  // 如果没有结算商品，获取所有购物车商品
  const savedCart = localStorage.getItem('cartItems');
  if (savedCart) {
    return JSON.parse(savedCart);
  }
  
  // 模拟数据
  return [
    { id: 1, name: '红富士苹果', price: 39.9, quantity: 2, selected: true, image: '/proxy/unsplash/photo-1560806887-1e4cd0b6cbd6?w=60&h=60&fit=crop' },
    { id: 2, name: '新鲜香蕉', price: 19.9, quantity: 1, selected: true, image: '/proxy/unsplash/photo-1571771894821-ce9b6c11b08e?w=60&h=60&fit=crop' },
    { id: 3, name: '精选橙子', price: 29.8, quantity: 1, selected: false, image: '/proxy/unsplash/photo-1547514701-42782101795e?w=60&h=60&fit=crop' }
  ];
}

// 渲染确认订单页面的商品列表
function renderCheckoutItems() {
  const cartItems = getCartItems();
  const checkoutItemsEl = document.getElementById('checkout-items');
  
  if (!checkoutItemsEl) return;
  
  let html = '';
  cartItems.forEach(item => {
    html += `
      <div class="flex items-center py-3 border-b border-gray-100 last:border-0">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover mr-3">
        <div class="flex-1">
          <h4 class="font-medium">${item.name}</h4>
          <p class="text-sm text-gray-500 mt-1">规格: 标准装</p>
          <div class="flex items-center justify-between mt-2">
            <span class="text-primary font-bold">¥${item.price.toFixed(2)}</span>
            <span class="text-gray-600">x${item.quantity}</span>
          </div>
        </div>
      </div>
    `;
  });
  
  checkoutItemsEl.innerHTML = html;
  
  // 计算总价
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 6.00;
  const total = subtotal + shipping;
  
  // 更新价格显示
  const subtotalEl = document.getElementById('subtotal');
  const totalEl = document.getElementById('total');
  const footerTotalEl = document.getElementById('footer-total');
  
  if (subtotalEl) subtotalEl.textContent = `¥${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `¥${total.toFixed(2)}`;
  if (footerTotalEl) footerTotalEl.textContent = `¥${total.toFixed(2)}`;
}

// 获取订单数据
function getOrderData() {
  // 从localStorage获取或使用模拟数据
  const savedOrder = localStorage.getItem('lastOrder');
  if (savedOrder) {
    return JSON.parse(savedOrder);
  }
  
  // 模拟数据
  return {
    orderNumber: '2023122856789',
    orderTime: '2023-12-28 14:30:25',
    items: [
      { id: 1, name: '红富士苹果', price: 39.9, quantity: 2, image: '/proxy/unsplash/photo-1560806887-1e4cd0b6cbd6?w=60&h=60&fit=crop' },
      { id: 2, name: '新鲜香蕉', price: 19.9, quantity: 1, image: '/proxy/unsplash/photo-1571771894821-ce9b6c11b08e?w=60&h=60&fit=crop' }
    ],
    subtotal: 99.7,
    shipping: 6.00,
    total: 105.7,
    paymentMethod: '支付宝'
  };
}

// 渲染订单成功页面的商品列表
function renderOrderItems() {
  const orderData = getOrderData();
  const orderItemsEl = document.getElementById('order-items');
  
  if (!orderItemsEl) return;
  
  let html = '';
  orderData.items.forEach(item => {
    html += `
      <div class="flex items-center py-3 border-b border-gray-100 last:border-0">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover mr-3">
        <div class="flex-1">
          <h4 class="font-medium">${item.name}</h4>
          <p class="text-sm text-gray-500 mt-1">规格: 标准装</p>
          <div class="flex items-center justify-between mt-2">
            <span class="text-primary font-bold">¥${item.price.toFixed(2)}</span>
            <span class="text-gray-600">x${item.quantity}</span>
          </div>
        </div>
      </div>
    `;
  });
  
  orderItemsEl.innerHTML = html;
  
  // 更新订单信息
  const orderNumberEl = document.getElementById('order-number');
  const orderTimeEl = document.getElementById('order-time');
  const orderSubtotalEl = document.getElementById('order-subtotal');
  const orderTotalEl = document.getElementById('order-total');
  const paymentMethodEl = document.getElementById('payment-method');
  
  if (orderNumberEl) orderNumberEl.textContent = orderData.orderNumber;
  if (orderTimeEl) orderTimeEl.textContent = orderData.orderTime;
  if (orderSubtotalEl) orderSubtotalEl.textContent = `¥${orderData.subtotal.toFixed(2)}`;
  if (orderTotalEl) orderTotalEl.textContent = `¥${orderData.total.toFixed(2)}`;
  if (paymentMethodEl && orderData.paymentMethod) {
    paymentMethodEl.textContent = orderData.paymentMethod;
  }
}

// 提交订单
function submitOrder() {
  const cartItems = getCartItems();
  
  if (cartItems.length === 0) {
    showToast('请选择要结算的商品');
    return;
  }
  
  // 获取选中的支付方式
  const selectedPaymentMethod = document.querySelector('input[name="payment"]:checked');
  const paymentMethod = selectedPaymentMethod ? 
    (selectedPaymentMethod.parentElement.querySelector('.fab.fa-alipay') ? '支付宝' : '微信支付') : '支付宝';
  
  // 生成订单数据
  const orderData = {
    orderNumber: '2023' + new Date().getTime().toString().slice(-6),
    orderTime: new Date().toLocaleString('zh-CN'),
    items: cartItems,
    subtotal: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    shipping: 6.00,
    total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + 6.00,
    paymentMethod: paymentMethod
  };
  
  // 保存订单数据到localStorage
  localStorage.setItem('lastOrder', JSON.stringify(orderData));
  
  // 从购物车中移除已结算的商品
  const allCartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
  const remainingItems = allCartItems.filter(item => 
    !cartItems.some(checkoutItem => checkoutItem.id === item.id)
  );
  localStorage.setItem('cartItems', JSON.stringify(remainingItems));
  
  // 清除结算商品数据
  localStorage.removeItem('checkoutItems');
  
  // 模拟提交订单
  showToast('订单提交成功！');
  
  // 跳转到订单成功页面
  setTimeout(() => {
    showPage('order-success');
  }, 1500);
}

// 切换首页标签（精选/推荐）
function switchTab(tabName) {
  // 获取所有标签指示器
  const tabIndicators = document.querySelectorAll('.tab-indicator');
  
  // 隐藏所有标签指示器
  tabIndicators.forEach(indicator => {
    indicator.classList.add('hidden');
  });
  
  // 获取所有标签的span元素
  const tabFeaturedSpan = document.querySelector('#tab-featured span');
  const tabRecommendSpan = document.querySelector('#tab-recommend span');
  
  // 重置所有标签的样式
  tabFeaturedSpan.classList.remove('text-primary', 'font-medium');
  tabFeaturedSpan.classList.add('text-gray-500');
  tabRecommendSpan.classList.remove('text-primary', 'font-medium');
  tabRecommendSpan.classList.add('text-gray-500');
  
  // 根据选中的标签更新样式
  if (tabName === 'featured') {
    // 显示精选标签指示器
    const featuredIndicator = document.querySelector('#tab-featured .tab-indicator');
    if (featuredIndicator) {
      featuredIndicator.classList.remove('hidden');
    }
    // 更新精选标签样式
    tabFeaturedSpan.classList.add('text-primary', 'font-medium');
    tabFeaturedSpan.classList.remove('text-gray-500');
    // 显示精选页面
    showPage('home');
  } else if (tabName === 'recommend') {
    // 显示推荐标签指示器
    const recommendIndicator = document.querySelector('#tab-recommend .tab-indicator');
    if (recommendIndicator) {
      recommendIndicator.classList.remove('hidden');
    }
    // 更新推荐标签样式
    tabRecommendSpan.classList.add('text-primary', 'font-medium');
    tabRecommendSpan.classList.remove('text-gray-500');
    // 显示推荐页面
    showPage('recommend');
  }
}

// 导出全局函数供 HTML 使用
window.addToCart = addToCart;
window.showToast = showToast;
window.formatPrice = formatPrice;
window.switchTab = switchTab;
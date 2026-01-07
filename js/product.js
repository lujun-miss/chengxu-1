// 商品详情页面交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeProductPage();
});

// 初始化商品详情页
function initializeProductPage() {
  // 初始化图片轮播
  initImageCarousel();
  
  // 初始化规格选择
  initSpecSelection();
  
  // 初始化数量调整
  initQuantityAdjustment();
  
  // 初始化加入购物车
  initAddToCart();
  
  // 初始化立即购买
  initBuyNow();
  
  // 初始化收藏功能
  initFavorite();
  
  // 初始化客服咨询
  initCustomerService();
  
  // 加载商品数据
  loadProductData();
}

// 初始化图片轮播
function initImageCarousel() {
  const images = document.querySelectorAll('.product-image');
  const indicators = document.querySelectorAll('.image-indicator');
  
  if (!images.length || !indicators.length) return;
  
  let currentIndex = 0;
  
  // 点击指示器切换图片
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', function() {
      showImage(index);
    });
  });
  
  // 显示指定索引的图片
  function showImage(index) {
    // 隐藏所有图片
    images.forEach(img => img.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    // 显示当前图片
    images[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentIndex = index;
  }
  
  // 左右滑动切换图片
  let startX = 0;
  let endX = 0;
  
  const carousel = document.querySelector('.image-carousel');
  if (carousel) {
    carousel.addEventListener('touchstart', function(e) {
      startX = e.touches[0].clientX;
    });
    
    carousel.addEventListener('touchend', function(e) {
      endX = e.changedTouches[0].clientX;
      handleSwipe();
    });
  }
  
  function handleSwipe() {
    const threshold = 50; // 滑动阈值
    const diff = startX - endX;
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentIndex < images.length - 1) {
        // 向左滑动，显示下一张
        showImage(currentIndex + 1);
      } else if (diff < 0 && currentIndex > 0) {
        // 向右滑动，显示上一张
        showImage(currentIndex - 1);
      }
    }
  }
}

// 初始化规格选择
function initSpecSelection() {
  const specOptions = document.querySelectorAll('.spec-option');
  
  specOptions.forEach(option => {
    option.addEventListener('click', function() {
      const specGroup = this.closest('.spec-group');
      const groupName = specGroup.dataset.spec;
      
      // 移除同组其他选项的选中状态
      specGroup.querySelectorAll('.spec-option').forEach(opt => {
        opt.classList.remove('active');
      });
      
      // 添加当前选项的选中状态
      this.classList.add('active');
      
      // 更新价格
      updatePrice();
      
      // 更新库存
      updateStock();
    });
  });
}

// 初始化数量调整
function initQuantityAdjustment() {
  const decreaseBtn = document.querySelector('.quantity-decrease');
  const increaseBtn = document.querySelector('.quantity-increase');
  const quantityInput = document.querySelector('.quantity-input');
  
  if (!decreaseBtn || !increaseBtn || !quantityInput) return;
  
  // 减少数量
  decreaseBtn.addEventListener('click', function() {
    let quantity = parseInt(quantityInput.value) || 1;
    if (quantity > 1) {
      quantityInput.value = quantity - 1;
    }
  });
  
  // 增加数量
  increaseBtn.addEventListener('click', function() {
    let quantity = parseInt(quantityInput.value) || 1;
    const maxStock = parseInt(this.dataset.maxStock) || 999;
    
    if (quantity < maxStock) {
      quantityInput.value = quantity + 1;
    }
  });
  
  // 手动输入数量
  quantityInput.addEventListener('input', function() {
    let quantity = parseInt(this.value) || 1;
    const maxStock = parseInt(increaseBtn.dataset.maxStock) || 999;
    
    if (quantity < 1) {
      this.value = 1;
    } else if (quantity > maxStock) {
      this.value = maxStock;
    }
  });
}

// 初始化加入购物车
function initAddToCart() {
  const addToCartBtn = document.querySelector('.add-to-cart');
  
  if (!addToCartBtn) return;
  
  addToCartBtn.addEventListener('click', function() {
    // 获取选中的规格
    const selectedSpecs = getSelectedSpecs();
    
    // 获取数量
    const quantity = parseInt(document.querySelector('.quantity-input').value) || 1;
    
    // 添加到购物车
    addToCart(selectedSpecs, quantity);
    
    // 显示成功提示
    showToast('已加入购物车');
  });
}

// 初始化立即购买
function initBuyNow() {
  const buyNowBtn = document.querySelector('.buy-now');
  
  if (!buyNowBtn) return;
  
  buyNowBtn.addEventListener('click', function() {
    // 获取选中的规格
    const selectedSpecs = getSelectedSpecs();
    
    // 获取数量
    const quantity = parseInt(document.querySelector('.quantity-input').value) || 1;
    
    // 跳转到结算页面
    goToCheckout(selectedSpecs, quantity);
  });
}

// 初始化收藏功能
function initFavorite() {
  const favoriteBtn = document.querySelector('.favorite-btn');
  
  if (!favoriteBtn) return;
  
  favoriteBtn.addEventListener('click', function() {
    const isFavorited = this.classList.contains('favorited');
    
    if (isFavorited) {
      // 取消收藏
      this.classList.remove('favorited');
      this.querySelector('i').className = 'far fa-heart';
      showToast('已取消收藏');
    } else {
      // 添加收藏
      this.classList.add('favorited');
      this.querySelector('i').className = 'fas fa-heart';
      showToast('已添加收藏');
    }
    
    // 更新收藏状态到服务器
    updateFavoriteStatus(!isFavorited);
  });
}

// 初始化客服咨询
function initCustomerService() {
  const serviceBtn = document.querySelector('.customer-service');
  
  if (!serviceBtn) return;
  
  serviceBtn.addEventListener('click', function() {
    // 打开客服聊天窗口
    openCustomerService();
  });
}

// 获取选中的规格
function getSelectedSpecs() {
  const specs = {};
  
  document.querySelectorAll('.spec-group').forEach(group => {
    const groupName = group.dataset.spec;
    const selectedOption = group.querySelector('.spec-option.active');
    
    if (selectedOption) {
      specs[groupName] = selectedOption.textContent.trim();
    }
  });
  
  return specs;
}

// 更新价格
function updatePrice() {
  const priceElement = document.querySelector('.product-price');
  const originalPrice = parseFloat(priceElement.dataset.originalPrice) || 0;
  
  // 根据选中的规格计算价格
  // 这里简化处理，实际应该根据规格组合计算
  let price = originalPrice;
  
  priceElement.textContent = `¥${price.toFixed(2)}`;
}

// 更新库存
function updateStock() {
  const stockElement = document.querySelector('.product-stock');
  const maxStock = parseInt(stockElement.dataset.maxStock) || 0;
  
  // 根据选中的规格更新库存
  // 这里简化处理，实际应该根据规格组合查询库存
  let stock = maxStock;
  
  stockElement.textContent = `库存: ${stock}件`;
  
  // 更新数量调整器的最大值
  const increaseBtn = document.querySelector('.quantity-increase');
  if (increaseBtn) {
    increaseBtn.dataset.maxStock = stock;
  }
}

// 添加到购物车
function addToCart(specs, quantity) {
  // 获取商品信息
  const productId = document.querySelector('.product-id').value;
  const productName = document.querySelector('.product-name').textContent;
  const productPrice = parseFloat(document.querySelector('.product-price').textContent.replace('¥', ''));
  const productImage = document.querySelector('.product-image.active').src;
  
  // 构建购物车商品项
  const cartItem = {
    id: productId,
    name: productName,
    price: productPrice,
    image: productImage,
    specs: specs,
    quantity: quantity,
    selected: true
  };
  
  // 获取现有购物车数据
  let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
  
  // 检查是否已存在相同规格的商品
  const existingItemIndex = cartItems.findIndex(item => 
    item.id === cartItem.id && JSON.stringify(item.specs) === JSON.stringify(cartItem.specs)
  );
  
  if (existingItemIndex >= 0) {
    // 更新数量
    cartItems[existingItemIndex].quantity += quantity;
  } else {
    // 添加新商品
    cartItems.push(cartItem);
  }
  
  // 保存到本地存储
  localStorage.setItem('cartItems', JSON.stringify(cartItems));
  
  // 更新购物车数量
  updateCartCount();
}

// 跳转到结算页面
function goToCheckout(specs, quantity) {
  // 先添加到购物车
  addToCart(specs, quantity);
  
  // 跳转到购物车页面
  window.location.href = 'cart.html';
}

// 更新收藏状态
function updateFavoriteStatus(isFavorited) {
  // 这里应该发送请求到服务器更新收藏状态
  // 简化处理，只保存到本地存储
  const productId = document.querySelector('.product-id').value;
  let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  
  if (isFavorited) {
    if (!favorites.includes(productId)) {
      favorites.push(productId);
    }
  } else {
    favorites = favorites.filter(id => id !== productId);
  }
  
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

// 打开客服聊天窗口
function openCustomerService() {
  // 这里应该打开客服聊天窗口
  // 简化处理，显示提示
  showToast('客服功能暂未开放');
}

// 更新购物车数量
function updateCartCount() {
  const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
  const count = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  // 更新购物车图标上的数量
  const cartCountElements = document.querySelectorAll('.cart-count');
  cartCountElements.forEach(element => {
    element.textContent = count;
    element.style.display = count > 0 ? 'block' : 'none';
  });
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

// 加载商品数据
function loadProductData() {
  // 这里应该从服务器加载商品数据
  // 简化处理，使用模拟数据
  
  // 检查收藏状态
  const productId = document.querySelector('.product-id').value;
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  
  if (favorites.includes(productId)) {
    const favoriteBtn = document.querySelector('.favorite-btn');
    if (favoriteBtn) {
      favoriteBtn.classList.add('favorited');
      favoriteBtn.querySelector('i').className = 'fas fa-heart';
    }
  }
  
  // 更新购物车数量
  updateCartCount();
}
// 购物车页面交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeCartPage();
});

// 初始化购物车页面
function initializeCartPage() {
  // 初始化商品选择
  initItemSelection();
  
  // 初始化数量调整
  initQuantityAdjustment();
  
  // 初始化商品删除
  initItemDeletion();
  
  // 初始化全选功能
  initSelectAll();
  
  // 初始化结算按钮
  initCheckoutButton();
  
  // 初始化底部导航交互
  initBottomNavigation();
  
  // 加载购物车数据
  loadCartItems();
}

// 初始化商品选择
function initItemSelection() {
  const checkboxes = document.querySelectorAll('.cart-item input[type="checkbox"]');
  
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      // 更新总价和全选状态
      updateTotalPrice();
      updateSelectAllState();
    });
  });
}

// 初始化数量调整
function initQuantityAdjustment() {
  const quantityButtons = document.querySelectorAll('.quantity-btn');
  
  quantityButtons.forEach(button => {
    button.addEventListener('click', function() {
      const action = this.getAttribute('data-action');
      const quantitySpan = this.parentElement.querySelector('span');
      let quantity = parseInt(quantitySpan.textContent);
      
      if (action === 'increase') {
        quantity++;
      } else if (action === 'decrease' && quantity > 1) {
        quantity--;
      }
      
      quantitySpan.textContent = quantity;
      updateTotalPrice();
    });
  });
}

// 初始化商品删除
function initItemDeletion() {
  // 删除按钮是在编辑模式下动态创建的，所以这里不需要初始化
  // 删除逻辑在编辑模式切换中处理
}

// 初始化全选功能
function initSelectAll() {
  const selectAllCheckbox = document.getElementById('select-all');
  
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', function() {
      // 更新所有商品选中状态
      const itemCheckboxes = document.querySelectorAll('.cart-item input[type="checkbox"]');
      itemCheckboxes.forEach(checkbox => {
        checkbox.checked = this.checked;
        
        // 商品选择状态已更新
      });
      
      // 更新总价
      updateTotalPrice();
    });
  }
}

// 初始化结算按钮
function initCheckoutButton() {
  const checkoutButton = document.querySelector('#checkout-btn');
  
  if (checkoutButton) {
    checkoutButton.addEventListener('click', function() {
      // 获取选中的商品
      const selectedItems = [];
      const cartItems = document.querySelectorAll('.cart-item');
      
      cartItems.forEach(item => {
        const checkbox = item.querySelector('input[type="checkbox"]');
        if (checkbox && checkbox.checked) {
          const name = item.querySelector('h3').textContent;
          const priceText = item.querySelector('.text-primary.font-bold').textContent;
          const price = parseFloat(priceText.replace('¥', ''));
          const quantity = parseInt(item.querySelector('.quantity-btn').parentElement.querySelector('span').textContent);
          const imgSrc = item.querySelector('img').src;
          
          selectedItems.push({
            id: Date.now() + Math.random(), // 生成唯一ID
            name: name,
            price: price,
            quantity: quantity,
            selected: true,
            image: imgSrc
          });
        }
      });
      
      if (selectedItems.length === 0) {
        alert('请选择要结算的商品');
        return;
      }
      
      // 保存选中的商品到localStorage
      localStorage.setItem('checkoutItems', JSON.stringify(selectedItems));
      
      // 跳转到结算页面
      // 优先使用parent的navigateTo函数，如果不可用则使用window.location
      if (window.parent && window.parent.navigateTo) {
        window.parent.navigateTo('checkout.html');
      } else {
        window.location.href = 'checkout.html';
      }
    });
  }
}

// 加载购物车数据
function loadCartItems() {
  // 购物车数据已经在HTML中，直接初始化
  updateTotalPrice();
  updateSelectAllState();
  updateCartBadge();
}

// 更新总价
function updateTotalPrice() {
  let totalPrice = 0;
  let selectedCount = 0;
  
  // 计算选中商品的总价
  const itemCheckboxes = document.querySelectorAll('.cart-item input[type="checkbox"]:checked');
  itemCheckboxes.forEach(checkbox => {
    const cartItem = checkbox.closest('.cart-item');
    
    if (cartItem) {
      const priceText = cartItem.querySelector('.text-primary.font-bold').textContent;
      const price = parseFloat(priceText.replace('¥', ''));
      const quantityText = cartItem.querySelector('.quantity-btn').parentElement.querySelector('span').textContent;
      const quantity = parseInt(quantityText);
      
      totalPrice += price * quantity;
      selectedCount++;
    }
  });
  
  // 更新总价显示
  const totalPriceElement = document.querySelector('.text-primary.font-bold.text-base');
  if (totalPriceElement) {
    totalPriceElement.textContent = `¥${totalPrice.toFixed(1)}`;
  }
  
  // 更新结算按钮文本
  const checkoutButton = document.getElementById('checkout-btn');
  if (checkoutButton) {
    checkoutButton.textContent = `去结算(${selectedCount})`;
  }
  
  // 更新选中数量显示
  const selectedCountElement = document.querySelector('.selected-count');
  if (selectedCountElement) {
    selectedCountElement.textContent = `已选(${selectedCount})`;
  }
  
  // 更新结算按钮状态
  const checkoutButtonState = document.getElementById('checkout-btn');
  if (checkoutButtonState) {
    checkoutButtonState.disabled = selectedCount === 0;
  }
}

// 更新全选状态
function updateSelectAllState() {
  const itemCheckboxes = document.querySelectorAll('.cart-item input[type="checkbox"]');
  const checkedCheckboxes = document.querySelectorAll('.cart-item input[type="checkbox"]:checked');
  const selectAllCheckbox = document.getElementById('select-all');
  
  if (selectAllCheckbox) {
    selectAllCheckbox.checked = itemCheckboxes.length > 0 && itemCheckboxes.length === checkedCheckboxes.length;
  }
}

// 更新购物车徽章
function updateCartBadge() {
  const cartItems = document.querySelectorAll('.cart-item');
  const cartCount = cartItems.length;
  
  // 更新页面中的购物车徽章
  const cartBadge = document.querySelector('.bottom-nav-item[data-page="cart"] .absolute');
  if (cartBadge) {
    cartBadge.textContent = cartCount;
  }
  
  // 更新父窗口的购物车徽章（如果存在）
  if (window.parent && window.parent.updateCartBadge && window.parent.updateCartBadge !== updateCartBadge) {
    window.parent.cartCount = cartCount;
    window.parent.updateCartBadge();
  }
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
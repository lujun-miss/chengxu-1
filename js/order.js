// 订单页面交互脚本

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  initializeOrderPage();
});

// 初始化订单页面
function initializeOrderPage() {
  // 初始化订单状态标签
  initOrderTabs();
  
  // 初始化订单操作按钮
  initOrderActions();
  
  // 初始化复制运单号功能
  initCopyTrackingNumber();
  
  // 初始化下拉刷新
  initPullToRefresh();
  
  // 加载订单数据
  loadOrderData();
}

// 初始化订单状态标签
function initOrderTabs() {
  const orderTabs = document.querySelectorAll('.order-tab');
  
  orderTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // 移除所有激活状态
      orderTabs.forEach(t => {
        t.classList.remove('active');
      });
      
      // 添加当前激活状态
      this.classList.add('active');
      
      // 获取订单状态
      const status = this.getAttribute('data-status');
      
      // 加载对应状态的订单
      loadOrdersByStatus(status);
    });
  });
}

// 初始化订单操作按钮
function initOrderActions() {
  // 取消订单按钮
  const cancelButtons = document.querySelectorAll('.cancel-order-btn');
  cancelButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取订单ID
      const orderId = this.getAttribute('data-order-id');
      
      // 显示确认对话框
      if (confirm('确定要取消该订单吗？')) {
        cancelOrder(orderId);
      }
    });
  });
  
  // 立即付款按钮
  const payButtons = document.querySelectorAll('.pay-order-btn');
  payButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取订单ID
      const orderId = this.getAttribute('data-order-id');
      
      // 导航到支付页面
      window.parent.navigateTo(`payment.html?orderId=${orderId}`);
    });
  });
  
  // 确认收货按钮
  const confirmButtons = document.querySelectorAll('.confirm-order-btn');
  confirmButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取订单ID
      const orderId = this.getAttribute('data-order-id');
      
      // 显示确认对话框
      if (confirm('确认已收到商品吗？')) {
        confirmOrder(orderId);
      }
    });
  });
  
  // 查看物流按钮
  const logisticsButtons = document.querySelectorAll('.logistics-btn');
  logisticsButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取订单ID
      const orderId = this.getAttribute('data-order-id');
      
      // 导航到物流页面
      window.parent.navigateTo(`logistics.html?orderId=${orderId}`);
    });
  });
  
  // 评价按钮
  const reviewButtons = document.querySelectorAll('.review-order-btn');
  reviewButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取订单ID
      const orderId = this.getAttribute('data-order-id');
      
      // 导航到评价页面
      window.parent.navigateTo(`review.html?orderId=${orderId}`);
    });
  });
  
  // 删除订单按钮
  const deleteButtons = document.querySelectorAll('.delete-order-btn');
  deleteButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取订单ID
      const orderId = this.getAttribute('data-order-id');
      
      // 显示确认对话框
      if (confirm('确定要删除该订单吗？')) {
        deleteOrder(orderId);
      }
    });
  });
  
  // 再次购买按钮
  const buyAgainButtons = document.querySelectorAll('.buy-again-btn');
  buyAgainButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取订单ID
      const orderId = this.getAttribute('data-order-id');
      
      // 再次购买
      buyAgain(orderId);
    });
  });
}

// 初始化复制运单号功能
function initCopyTrackingNumber() {
  const copyButtons = document.querySelectorAll('.copy-tracking-btn');
  
  copyButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取运单号
      const trackingNumber = this.getAttribute('data-tracking-number');
      
      // 复制运单号
      copyToClipboard(trackingNumber);
      
      // 显示复制成功提示
      const originalText = this.textContent;
      this.textContent = '已复制';
      
      setTimeout(() => {
        this.textContent = originalText;
      }, 2000);
    });
  });
}

// 初始化下拉刷新
function initPullToRefresh() {
  let startY = 0;
  let isPulling = false;
  
  const orderContainer = document.querySelector('.order-container');
  
  if (orderContainer) {
    orderContainer.addEventListener('touchstart', function(e) {
      if (orderContainer.scrollTop === 0) {
        startY = e.touches[0].pageY;
        isPulling = true;
      }
    });
    
    orderContainer.addEventListener('touchmove', function(e) {
      if (!isPulling) return;
      
      const currentY = e.touches[0].pageY;
      const diff = currentY - startY;
      
      if (diff > 0 && diff < 100) {
        orderContainer.style.transform = `translateY(${diff / 2}px)`;
      }
    });
    
    orderContainer.addEventListener('touchend', function() {
      if (!isPulling) return;
      
      isPulling = false;
      orderContainer.style.transform = '';
      
      // 如果下拉距离足够，刷新数据
      if (parseInt(orderContainer.style.transform.replace(/[^0-9-]/g, '')) > 50) {
        refreshOrderData();
      }
    });
  }
}

// 加载订单数据
function loadOrderData() {
  // 从URL参数获取订单状态
  const urlParams = new URLSearchParams(window.location.search);
  const status = urlParams.get('status');
  
  if (status) {
    // 激活对应状态标签
    const statusTab = document.querySelector(`.order-tab[data-status="${status}"]`);
    if (statusTab) {
      statusTab.click();
    }
  } else {
    // 默认加载全部订单
    loadOrdersByStatus('all');
  }
}

// 根据状态加载订单
function loadOrdersByStatus(status) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟加载订单数据
  setTimeout(() => {
    // 这里可以添加从服务器加载订单数据的逻辑
    console.log(`加载状态为 ${status} 的订单`);
    
    // 隐藏加载状态
    hideLoadingState();
  }, 800);
}

// 刷新订单数据
function refreshOrderData() {
  // 获取当前激活的状态标签
  const activeTab = document.querySelector('.order-tab.active');
  const status = activeTab ? activeTab.getAttribute('data-status') : 'all';
  
  // 重新加载订单数据
  loadOrdersByStatus(status);
  
  // 显示刷新提示
  window.parent.showToast('刷新成功');
}

// 取消订单
function cancelOrder(orderId) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟取消订单
  setTimeout(() => {
    // 移除订单元素
    const orderElement = document.querySelector(`.order-card[data-order-id="${orderId}"]`);
    if (orderElement) {
      orderElement.remove();
    }
    
    // 隐藏加载状态
    hideLoadingState();
    
    // 显示取消成功提示
    window.parent.showToast('订单已取消');
  }, 1000);
}

// 确认收货
function confirmOrder(orderId) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟确认收货
  setTimeout(() => {
    // 更新订单状态
    const orderElement = document.querySelector(`.order-card[data-order-id="${orderId}"]`);
    if (orderElement) {
      const statusElement = orderElement.querySelector('.order-status');
      if (statusElement) {
        statusElement.textContent = '已完成';
        statusElement.className = 'order-status completed';
      }
      
      // 更新操作按钮
      const actionsElement = orderElement.querySelector('.order-actions');
      if (actionsElement) {
        actionsElement.innerHTML = `
          <button class="order-btn" onclick="window.parent.navigateTo('orderDetail.html?id=${orderId}')">查看详情</button>
          <button class="order-btn review-order-btn" data-order-id="${orderId}">评价</button>
          <button class="order-btn buy-again-btn" data-order-id="${orderId}">再次购买</button>
          <button class="order-btn delete-order-btn" data-order-id="${orderId}">删除订单</button>
        `;
      }
    }
    
    // 隐藏加载状态
    hideLoadingState();
    
    // 显示确认成功提示
    window.parent.showToast('确认收货成功');
  }, 1000);
}

// 删除订单
function deleteOrder(orderId) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟删除订单
  setTimeout(() => {
    // 移除订单元素
    const orderElement = document.querySelector(`.order-card[data-order-id="${orderId}"]`);
    if (orderElement) {
      orderElement.remove();
    }
    
    // 隐藏加载状态
    hideLoadingState();
    
    // 显示删除成功提示
    window.parent.showToast('订单已删除');
  }, 1000);
}

// 再次购买
function buyAgain(orderId) {
  // 显示加载状态
  showLoadingState();
  
  // 模拟添加商品到购物车
  setTimeout(() => {
    // 隐藏加载状态
    hideLoadingState();
    
    // 显示添加成功提示
    window.parent.showToast('已添加到购物车');
    
    // 更新购物车数量
    window.parent.cartCount += 1;
    window.parent.updateCartBadge();
  }, 1000);
}

// 复制到剪贴板
function copyToClipboard(text) {
  // 创建临时输入框
  const tempInput = document.createElement('input');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
}

// 显示加载状态
function showLoadingState() {
  const orderContainer = document.querySelector('.order-container');
  if (orderContainer) {
    orderContainer.innerHTML = `
      <div class="loading-state">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>
    `;
  }
}

// 隐藏加载状态
function hideLoadingState() {
  // 这里可以添加恢复订单列表显示的逻辑
  // 实际情况下，应该用加载后的订单数据替换加载状态
}
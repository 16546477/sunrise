/**
 * 主导航 & 交互逻辑
 * 仿照小米官网 TopNav.js, Nav.js, channel.js, phone.js, appliance.js
 * 的数据驱动渲染模式
 */

(function () {
    // ==================== 1. 渲染侧边栏导航 ====================
    function renderSlideNav() {
        var slideUl = document.querySelector('.slide>ul');
        if (!slideUl) return;

        // 保留已有HTML结构，替换空列表项
        var items = slideUl.querySelectorAll('li');
        items.forEach(function (item, index) {
            var navItem = navData[index];
            if (!navItem) return;
            var aTag = item.querySelector('a');
            if (aTag) {
                // 更新文字（保留箭头图标）
                var iTag = aTag.querySelector('i');
                aTag.childNodes[0].nodeValue = navItem.title;
            }
            // 如果有子列表数据，更新slide-list
            if (navItem.list && navItem.list.length > 0) {
                var slideList = item.querySelector('.slide-list ul');
                if (slideList) {
                    slideList.innerHTML = '';
                    navItem.list.forEach(function (sub) {
                        var li = document.createElement('li');
                        li.innerHTML =
                            '<a href="#">' +
                            '<img src="' + sub.img + '" alt="' + sub.name + '">' +
                            '<span>' + sub.name + '</span>' +
                            '</a>';
                        slideList.appendChild(li);
                    });
                }
            }
        });
    }

    // ==================== 2. 渲染主导航下拉 ====================
    function renderMainNavDropdown() {
        var navBarLis = document.querySelectorAll('.nav-bar>ul>li');
        // 跳过第1个li（首页）
        navBarLis.forEach(function (li, index) {
            if (index === 0) return; // 跳过首页
            var navItem = navListData[index - 1];
            if (!navItem) return;

            var dropdown = li.querySelector('.nav-dropdown');
            if (!dropdown) return;

            if (navItem.list && navItem.list.length > 0) {
                var ul = dropdown.querySelector('ul');
                if (ul) {
                    ul.innerHTML = '';
                    navItem.list.forEach(function (sub) {
                        var cardLi = document.createElement('li');
                        cardLi.innerHTML =
                            '<a href="#">' +
                            '<div class="img-box">' +
                            '<img src="' + sub.img + '" alt="' + sub.title + '">' +
                            '</div>' +
                            '<p class="name">' + sub.title + '</p>' +
                            '<p class="desc">' + sub.desc + '</p>' +
                            '</a>';
                        ul.appendChild(cardLi);
                    });
                }
            }
        });
    }

    // ==================== 3. 渲染快速通道 ====================
    function renderChannel() {
        var channelUl = document.querySelector('.channel-aside ul');
        if (!channelUl) return;

        var lis = channelUl.querySelectorAll('li');
        lis.forEach(function (li, index) {
            var ch = channelData[index];
            if (!ch) return;
            var aTag = li.querySelector('a');
            if (aTag) {
                var img = aTag.querySelector('img');
                var p = aTag.querySelector('p');
                if (img) img.src = ch.img;
                if (img) img.alt = ch.title;
                if (p) p.textContent = ch.title;
            }
        });
    }

    // ==================== 4. 渲染车轮产品模块 ====================
    function renderWheelProducts() {
        var productBoxLeft = document.querySelector('.product-box-left a img');
        if (productBoxLeft) {
            productBoxLeft.src = wheelData.cover;
        }

        var productItems = document.querySelectorAll('.product-box-right .item');
        productItems.forEach(function (item, index) {
            var product = wheelData.list[index];
            if (!product) return;
            var img = item.querySelector('.item-img');
            var name = item.querySelector('.item-name');
            var desc = item.querySelector('.item-desc');
            if (img) img.src = product.img;
            if (img) img.alt = product.title;
            if (name) name.textContent = product.title;
            if (desc) desc.textContent = product.desc;
        });
    }

    // ==================== 5. 渲染钢结构产品模块 ====================
    function renderSteelProducts() {
        // 左侧封面
        var steelLeftItems = document.querySelectorAll('.steel-left .steel-item a img');
        steelLeftItems.forEach(function (img, index) {
            if (steelData.covers[index]) {
                img.src = steelData.covers[index].img;
                img.alt = steelData.covers[index].title;
            }
        });

        // 右侧产品
        var steelRightItems = document.querySelectorAll('.steel-right .item');
        steelRightItems.forEach(function (item, index) {
            var product = steelData.list[index];
            if (!product) return;
            var img = item.querySelector('.item-img');
            var name = item.querySelector('.item-name');
            var desc = item.querySelector('.item-desc');
            if (img) img.src = product.img;
            if (img) img.alt = product.title;
            if (name) name.textContent = product.title;
            if (desc) desc.textContent = product.desc;
        });
    }

    // ==================== 6. 白色导航吸顶效果 ====================
    function initStickyNav() {
        var mainNav = document.querySelector('.main-nav');
        if (!mainNav) return;
        var navTop = mainNav.offsetTop;

        window.addEventListener('scroll', function () {
            if (window.scrollY > navTop) {
                mainNav.style.position = 'fixed';
                mainNav.style.top = '0';
                mainNav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            } else {
                mainNav.style.position = 'relative';
                mainNav.style.top = 'auto';
                mainNav.style.boxShadow = 'none';
            }
        });
    }

    // ==================== 7. 搜索框交互 ====================
    function initSearch() {
        var searchInput = document.querySelector('.search input');
        var searchBtn = document.querySelector('.search button');
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', function () {
                var keyword = searchInput.value.trim();
                if (keyword) {
                    alert('搜索：' + keyword + '\n\n（演示网站，搜索功能尚未接入后端）');
                }
            });
            searchInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    searchBtn.click();
                }
            });
        }
    }

    // ==================== 初始化 ====================
    function init() {
        renderSlideNav();
        renderMainNavDropdown();
        renderChannel();
        renderWheelProducts();
        renderSteelProducts();
        initSearch();
        initStickyNav();
        console.log('日上集团官网初始化完成');
    }

    // DOM加载完成后执行
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

/**
 * Banner 轮播图
 * 仿照小米官网 swiper.js 的轮播逻辑
 */
(function () {
    var bannerImgs = document.querySelectorAll('.banner-img');
    var indicators = document.querySelectorAll('.indicator');
    var bannerContainer = document.querySelector('.banner-container');
    var currentIndex = 0;
    var timer = null;
    var total = bannerImgs.length;

    // 切换到指定索引的图片
    function goToBanner(index) {
        if (index === currentIndex) return;

        // 移除当前激活状态
        bannerImgs[currentIndex].classList.remove('active');
        indicators[currentIndex].classList.remove('active');

        // 设置新的激活状态
        currentIndex = index;
        bannerImgs[currentIndex].classList.add('active');
        indicators[currentIndex].classList.add('active');
    }

    // 下一张
    function nextBanner() {
        var nextIndex = (currentIndex + 1) % total;
        goToBanner(nextIndex);
    }

    // 指示器点击事件
    for (var i = 0; i < indicators.length; i++) {
        (function (idx) {
            indicators[idx].addEventListener('click', function () {
                goToBanner(idx);
                resetTimer();
            });
        })(i);
    }

    // 自动播放
    function startTimer() {
        timer = setInterval(nextBanner, 3000);
    }

    function stopTimer() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function resetTimer() {
        stopTimer();
        startTimer();
    }

    // 鼠标悬停暂停，离开恢复
    if (bannerContainer) {
        bannerContainer.addEventListener('mouseenter', stopTimer);
        bannerContainer.addEventListener('mouseleave', startTimer);
    }

    // 启动自动播放
    startTimer();
})();

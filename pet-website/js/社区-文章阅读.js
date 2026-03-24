document.addEventListener('DOMContentLoaded', function () {
    const backToTopIcon = document.querySelector('.icon-huidaodingbujiantou');
    backToTopIcon.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    const likeStatus = {};
    const likednum = document.querySelector('liked-num')
    const likebutton = document.querySelector('.icon-dianzan')
    likebutton.addEventListener('click', function (e) {
        e.preventDefault();
        const currentCount = parseInt(likednum.textContent);
        if (!likeStatus) {
            // 首次点赞
            likeStatus = true;
            likednum.textContent = currentCount + 1;
            // 添加点赞特效，添加 liked 类，移除 unliked 类
            this.classList.add('liked');
            this.classList.remove('unliked');
            setTimeout(() => {
            }, 300);
        } else {
            // 取消点赞
            likeStatus = false;
            if (currentCount > 0) {
                likednum.textContent = currentCount - 1;
            }
            // 移除点赞特效，移除 liked 类，添加 unliked 类
            this.classList.remove('liked');
            this.classList.add('unliked');
        }
    })
});
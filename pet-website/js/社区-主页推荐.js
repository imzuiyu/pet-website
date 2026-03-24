document.addEventListener('DOMContentLoaded', function () {

    // 全局点击事件监听器
    document.addEventListener('click', function (event) {
        const isClickInsideHoverImg = hoverImg.contains(event.target);
        const isClickInsideDropdown = dropdown.contains(event.target);

        if (!isClickInsideHoverImg && !isClickInsideDropdown) {
            clearTimeout(timeoutId);
            dropdown.style.display = 'none';
        }
    })

    // 左侧悬停下拉列表
    const hoverImg = document.getElementById('hoverImg');
    const dropdown = document.querySelector('.dropdown');
    let timeoutId;

    hoverImg.addEventListener('mouseenter', function () {
        // 清除之前的定时器（如果有的话）
        clearTimeout(timeoutId);
        // 显示下拉列表
        dropdown.style.display = 'block';
    });
    hoverImg.addEventListener('mouseleave', function () {
        // 设置一个 3 秒的定时器
        timeoutId = setTimeout(() => {
            dropdown.style.display = 'none';
        }, 3000);
    });

    dropdown.addEventListener('mouseenter', function () {
        // 当鼠标进入下拉列表时，清除定时器，防止下拉列表隐藏
        clearTimeout(timeoutId);
    });

    dropdown.addEventListener('mouseleave', function () {
        // 当鼠标离开下拉列表时，重新设置 3 秒定时器
        timeoutId = setTimeout(() => {
            dropdown.style.display = 'none';
        }, 3000);
    });

    // 处理所有 post-section
    const postSections = document.querySelectorAll('.post-section');
    postSections.forEach(postSection => {

        const postImagesContainer = postSection.querySelector('.post-images');
        const galleryId = `gallery-${Date.now()}`; // 生成唯一的组标识符
        postImagesContainer.setAttribute('data-gallery', galleryId);

        const images = postImagesContainer.querySelectorAll('.thumbnail');
        const modal = document.createElement('div');
        modal.classList.add('modal');
        modal.setAttribute('id', galleryId);

        const modalContent = document.createElement('img');
        modalContent.classList.add('modal-content');
        modalContent.setAttribute('id', `modalImage${galleryId}`);

        const closeBtn = document.createElement('span');
        closeBtn.classList.add('close');
        closeBtn.innerHTML = '&times;';

        modal.appendChild(closeBtn);
        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        images.forEach((img) => {
            img.addEventListener('click', function () {
                modal.style.display = 'block';
                modalContent.src = this.src;
                modalContent.alt = this.alt;
            });
        });

        closeBtn.addEventListener('click', function () {
            modal.style.display = 'none';
        });

        modal.addEventListener('click', function (event) {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        });
        const leftArrow = document.createElement('span');
        leftArrow.classList.add('modal-arrow', 'modal-arrow-left', 'iconfont', 'icon-youjiantou'); // 添加 iconfont 和对应的图标类名

        const rightArrow = document.createElement('span');
        rightArrow.classList.add('modal-arrow', 'modal-arrow-right', 'iconfont', 'icon-zuojiantou'); // 添加 iconfont 和对应的图标类名

        const indexDisplay = document.createElement('span');
        indexDisplay.classList.add('modal-index');
        modal.appendChild(leftArrow);
        modal.appendChild(rightArrow);
        modal.appendChild(indexDisplay);

        let currentImageIndex = 0;
        const updateIndexDisplay = () => {
            indexDisplay.textContent = `${currentImageIndex + 1}/${images.length}`;
        }
        images.forEach((img, index) => {
            img.addEventListener('click', function () {
                modal.style.display = 'block';
                modalContent.src = this.src;
                modalContent.alt = this.alt;
                currentImageIndex = index;
                updateIndexDisplay();
            });
        });

        leftArrow.addEventListener('click', function () {
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            modalContent.src = images[currentImageIndex].src;
            modalContent.alt = images[currentImageIndex].alt;
            updateIndexDisplay();
        });

        rightArrow.addEventListener('click', function () {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            modalContent.src = images[currentImageIndex].src;
            modalContent.alt = images[currentImageIndex].alt;
            updateIndexDisplay();
        });

        const postContents = document.querySelectorAll('.post-content p');
        const expandBtns = document.querySelectorAll('.expand-btn');
        const collapseBtns = document.querySelectorAll('.collapse-btn');
        //超过三行不显示
        // 如果有多个.post-content p，需要为每个元素单独处理
        postContents.forEach((postContent, index) => {
            const expandBtn = expandBtns[index];
            const collapseBtn = collapseBtns[index];

            // 检查文本是否超过三行

            if (postContent.scrollHeight > postContent.clientHeight) {
                expandBtn.style.display = 'inline-block';
            }

            expandBtn.addEventListener('click', function () {
                postContent.classList.add('expanded');
                expandBtn.style.display = 'none';
                collapseBtn.style.display = 'inline-block';
            });

            collapseBtn.addEventListener('click', function () {
                postContent.classList.remove('expanded');
                expandBtn.style.display = 'inline-block';
                collapseBtn.style.display = 'none';
            });
        });
        // 评论部分
        const commentButton = postSection.querySelector('#commentButton');
        const comment = postSection.querySelector('#comment');
        const hr = postSection.querySelector('#hr');
        const input = postSection.querySelector('#input');
        const sendButton = postSection.querySelector('#sendButton');
        const commentList = postSection.querySelector('#commentList');
        const likeButtons = postSection.querySelectorAll('#liked');
        const likeCounts = postSection.querySelectorAll('.count');

        const commentCountSpans = postSection.querySelectorAll('.clicks:nth-child(2) .count');
        // 用于存储点赞状态的对象
        const likeStatus = {};

        // 给点赞按钮添加点击事件监听器
        likeButtons.forEach((button, index) => {
            button.addEventListener('click', function (e) {
                e.preventDefault();
                const countElement = likeCounts[index];
                const currentCount = parseInt(countElement.textContent);
                if (!likeStatus[index]) {
                    // 首次点赞
                    likeStatus[index] = true;
                    countElement.textContent = currentCount + 1;
                    // 添加点赞特效，添加 liked 类，移除 unliked 类
                    this.classList.add('liked');
                    this.classList.remove('unliked');
                    setTimeout(() => {
                    }, 300);
                } else {
                    // 取消点赞
                    likeStatus[index] = false;
                    if (currentCount > 0) {
                        countElement.textContent = currentCount - 1;
                    }
                    // 移除点赞特效，移除 liked 类，添加 unliked 类
                    this.classList.remove('liked');
                    this.classList.add('unliked');
                }
            });
        });

        // 点击发送按钮事件处理函数
        sendButton.addEventListener('click', function (e) {
            e.preventDefault();
            addComment(commentList, input, commentCountSpans);
        });
        // 输入框按 Enter 键事件处理函数
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addComment(commentList, input, commentCountSpans);
            }
        });
        // 添加评论的函数
        function addComment(commentList, input, commentCountSpan) {
            const commentText = input.value.trim();
            if (commentText) {
                // 创建新的评论元素
                const newComment = document.createElement('div');
                newComment.classList.add('comment-item');
                newComment.innerHTML = `
                    <div class="comment-content">
                        <div class="post-header">
                            <img src="../images/images3/dog01.jpg" alt="图片" class="avatar">
                            <div class="text-container">
                                <p>用户名<span class="time">刚刚</span></p>
                                <span class="level">${commentText}</span>
                            </div>
                        </div>
                        <div class="post-interaction">
                            <div class="clicks"><a href="#"><span class="iconfont icon-dianzan"></span><span class="comment-like-button">点赞 </span></a><span class="count">0</span>
                            </div>
                            <div class="clicks"><a href="#" id="commentButton"><span class="iconfont icon-pinglun"></span><span class="click">评论</span></a><span class="count">0</span>
                            </div>
                        </div>
                    </div>
                `;
                // 将新评论添加到评论列表中
                commentList.appendChild(newComment);
                // 清空输入框
                input.value = '';
                // 更新评论数
                commentCountSpans.forEach(commentCountSpan => {
                    const currentCommentCount = parseInt(commentCountSpan.textContent);
                    commentCountSpan.textContent = currentCommentCount + 1;
                });
                // 为新评论的点赞按钮添加点击事件监听器
                //const commentLikeButtons = newComment.querySelectorAll('.comment-like-button');
                // commentLikeButtons.forEach((button) => {
                //     const countElement = button.nextElementSibling;
                //     let commentLikeStatus = false;
                //     button.addEventListener('click', function (e) {
                //         e.preventDefault();
                //         const currentCount = parseInt(countElement.textContent);
                //         if (!commentLikeStatus) {
                //             // 首次点赞
                //             commentLikeStatus = true;
                //             countElement.textContent = currentCount + 1;
                //             // 添加点赞特效，添加 liked 类，移除 unliked 类
                //             this.classList.add('liked');
                //             this.classList.remove('unliked');
                //             setTimeout(() => {
                //             }, 300);
                //         } else {
                //             // 取消点赞
                //             commentLikeStatus = false;
                //             if (currentCount > 0) {
                //                 countElement.textContent = currentCount - 1;
                //             }
                //             // 移除点赞特效，移除 liked 类，添加 unliked 类
                //             this.classList.remove('liked');
                //             this.classList.add('unliked');
                //         }
                //     });
                // });
                // 为新评论的评论按钮添加点击事件监听器
                // const commentButton2 = newComment.querySelector('#commentButton');
                // const input2 = commentList.querySelector('.input2');
                // const sendReplyButton = input2.querySelector('.send-reply');
                // const replyList = commentList.querySelector('.reply-list');

                // commentButton2.addEventListener('click', function (e) {
                //     e.preventDefault();
                //     input2.style.display = 'block';
                // });

                // sendReplyButton.addEventListener('click', function (e) {
                //     e.preventDefault();
                //     const replyInput = input2.querySelector('.reply-input');
                //     const replyText = replyInput.value.trim();
                //     if (replyText) {
                //         创建新的回复评论元素
                //         const newReply = document.createElement('div');
                //         newReply.classList.add('reply-item');
                //         newReply.innerHTML = `
                //             <div class="comment-content">
                //                 <div class="post-header">
                //                     <img src="../照片/m2.jpg" alt="图片" class="avatar">
                //                     <div class="text-container">
                //                         <p>用户名<span class="time">刚刚</span></p>
                //                         <span class="level">${replyText}</span>
                //                     </div>
                //                 </div>
                //                 <div class="post-interaction">
                //                     <div class="clicks"><a href="#"><span class="iconfont icon-dianzan"></span><span class="click">点赞</span></a><span class="count">0</span>
                //                     </div>
                //                     <div class="clicks"><a href="#" class="commentButton2"><span class="iconfont icon-pinglun"></span><span class="click">评论</span></a><span class="count">0</span>
                //                     </div>
                //                 </div>
                //             </div>
                //         `;
                //         将新回复添加到回复列表中
                //         replyList.appendChild(newReply);
                //         清空输入框
                //         replyInput.value = '';
                //         隐藏输入框
                //         input2.style.display = 'none';
                //     }
                // });

            }
        }

        // 输入框的焦点事件
        input.addEventListener('click', function () {
            this.classList.add('highlight');
        });
        input.addEventListener('blur', function () {
            this.classList.remove('highlight');
        });

        commentButton.addEventListener('click', function (event) {
            event.preventDefault(); // 阻止默认行为
            // 评论列表的显示状态
            if (comment.style.display === 'none') {
                comment.style.display = 'block';
                hr.style.display = 'none';
                postSection.style.padding = '20px 20px 10px 20px';
            } else {
                comment.style.display = 'none';
                hr.style.display = 'block';
                postSection.style.padding = '20px 20px 0 20px';
            }
            postSection.classList.toggle('show-border');
        });
    });

    // 时间切换
    function formatTimeDifference(timestamp) {
        const now = new Date();
        const past = new Date(timestamp);
        const diffMs = now - past;
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHour = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHour / 24);
        const diffMonth = now.getMonth() - past.getMonth() + (now.getFullYear() - past.getFullYear()) * 12;
        const diffYear = now.getFullYear() - past.getFullYear();
        if (diffMin < 1) {
            return '刚刚';
        } else if (diffHour < 1) {
            return `${diffMin}分钟前`;
        } else if (diffDay < 1) {
            return `${diffHour}小时前`;
        } else if (diffMonth < 1) {
            return `${diffDay}天前`;
        } else if (diffYear < 1) {
            return `${diffMonth}个月前`;
        } else {
            return `${diffYear}年前`;
        }
    }

    function updateCommentTimes() {
        const timeSpans = document.querySelectorAll('.time');
        timeSpans.forEach(span => {
            const timestamp = parseInt(span.dataset.timestamp);
            if (timestamp) {
                span.textContent = formatTimeDifference(timestamp);
            }
        });
    }
    setInterval(updateCommentTimes, 60000);

    // 点击按钮刷新热门话题的小图
    const rightArrow = document.getElementById('rightArrow');
    const sideCards = document.querySelectorAll('.side-card');
    const newImages = ["../images/images3/dog07.jpg", "../images/images3/龙猫04.jpg", "../images/images3/cat01.JPG", "../images/images3/三花.jpg"];
    const newTexts = ["#听说伸出手就知道有没有打过小狗", "#预制小狗的朋狗圈", "#养猫人唯一的KPI", "#怎么会有小猫这样睡觉的"];
    const originalImages = [];
    const originalTexts = [];

    sideCards.forEach((card) => {
        const img = card.querySelector('img');
        const p = card.querySelector('p');
        originalImages.push(img.src);
        originalTexts.push(p.textContent);
    });

    let isShowingNewContent = false;

    rightArrow.addEventListener('click', function () {
        sideCards.forEach((card, index) => {
            const img = card.querySelector('img');
            const p = card.querySelector('p');
            if (isShowingNewContent) {
                // 显示原始内容
                img.src = originalImages[index];
                p.textContent = originalTexts[index];
            } else {
                // 显示新内容
                img.src = newImages[index];
                p.textContent = newTexts[index];
            }
        });
        // 切换显示状态
        isShowingNewContent = !isShowingNewContent;
    });

    // 实现推荐关注部分悬停效果
    const recommendSection = document.getElementById('recommendSection');
    if (recommendSection) {
        const recommendTop = recommendSection.offsetTop;
        const recommendLeft = recommendSection.offsetLeft;//受margin-left影响
        window.addEventListener('scroll', function () {
            // 兼容不同浏览器获取滚动距离
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            if (scrollTop >= recommendTop) {
                recommendSection.style.position = 'fixed';
                recommendSection.style.top = '0';
                recommendSection.style.left = recommendLeft + 'px';
            } else {
                recommendSection.style.position = 'relative';
                recommendSection.style.top = 'initial';
                recommendSection.style.left = 'initial';
            }
        });
    }
});
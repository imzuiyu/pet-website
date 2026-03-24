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

    //左侧悬停下拉列表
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
        // 设置一个 5 秒的定时器
        timeoutId = setTimeout(() => {
            dropdown.style.display = 'none';
        }, 3000);
    });

    dropdown.addEventListener('mouseenter', function () {
        // 当鼠标进入下拉列表时，清除定时器，防止下拉列表隐藏
        clearTimeout(timeoutId);
    });

    dropdown.addEventListener('mouseleave', function () {
        // 当鼠标离开下拉列表时，重新设置 5 秒定时器
        timeoutId = setTimeout(() => {
            dropdown.style.display = 'none';
        }, 3000);
    });

    //修改照片
    const avatarImg = document.querySelector('.avatar-container img');
    const changeAvatarBtn = document.querySelector('.change-avatar-btn');

    avatarImg.addEventListener('mouseenter', function () {
        changeAvatarBtn.style.display = 'block';
    });

    avatarImg.addEventListener('mouseleave', function () {
        changeAvatarBtn.style.display = 'none';
    });
    //更换图片
    const avatar = document.getElementById('avatar');
    const fileInput = document.getElementById('file-input');

    changeAvatarBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                avatar.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    //修改信息
    const briefEditIcon = document.querySelector('.userintro p:nth-child(2) .icon-bianji');
    const petEditIcon = document.querySelector('.userintro p:nth-child(3) .icon-bianji');
    const customPopup = document.querySelector('.custom-popup');
    const briefPopup = document.querySelector('.popup-content1');
    const petPopup = document.querySelector('.popup-content2');
    const briefInput = document.getElementById('briefInput');
    const petInput = document.getElementById('petInput');
    const confirmBtn = document.querySelector('.confirm-btn');
    const cancelBtn = document.querySelector('.cancel-btn');
    let isEditingBrief = false;

    briefEditIcon.addEventListener('click', () => {
        const currentBrief = document.querySelector('.userintro p:nth-child(2) .text').textContent;
        briefInput.value = currentBrief;
        customPopup.style.display = 'block';
        briefPopup.style.display = 'block';
        petPopup.style.display = 'none';
        isEditingBrief = true;
    });

    petEditIcon.addEventListener('click', () => {
        const currentPet = document.querySelector('.userintro p:nth-child(3) .text').textContent;
        petInput.value = currentPet;
        customPopup.style.display = 'block';
        petPopup.style.display = 'block';
        briefPopup.style.display = 'none';
        isEditingBrief = false;
    });

    confirmBtn.addEventListener('click', () => {
        if (isEditingBrief) {
            const newBrief = briefInput.value;
            document.querySelector('.userintro p:nth-child(2) .text').textContent = newBrief;
        } else {
            const newPet = petInput.value;
            document.querySelector('.userintro p:nth-child(3) .text').textContent = newPet;
        }
        customPopup.style.display = 'none';
    });

    cancelBtn.addEventListener('click', () => {
        customPopup.style.display = 'none';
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
            console.log(postContent.scrollHeight);
            console.log(postContent.clientHeight);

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
                            <img src="https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E5%A4%B4%E5%83%8F02.jpg" alt="图片" class="avatar">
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
    // 获取“我的文章”和“我的图文”链接元素
    const myArticleLink = document.querySelector('.choose li:nth-of-type(1) a');
    const myImageTextLink = document.querySelector('.choose li:nth-of-type(2) a');
    const myLikeTextLink = document.querySelector('.choose li:nth-of-type(3) a');
    const myStarTextLink = document.querySelector('.choose li:nth-of-type(4) a');
    // 获取文章板块和图文板块元素
    const articleBox = document.querySelector('.article-box');
    const imageBox = document.querySelector('.image-box');
    const likeBox = document.querySelector('.like-box');
    const starBox = document.querySelector('.star-box');
    // 获取对应的 hr 元素
    const myArticleHr = document.querySelector('.choose li:nth-of-type(1) hr');
    const myImageTextHr = document.querySelector('.choose li:nth-of-type(2) hr');
    const myLikeHr = document.querySelector('.choose li:nth-of-type(3) hr');
    const myStarHr = document.querySelector('.choose li:nth-of-type(4) hr');
    // 点击“我的文章”切换板块并显示 hr
    myArticleLink.addEventListener('click', function (event) {
        event.preventDefault();
        // 切换 active 类
        document.querySelector('.choose li.active2').classList.remove('active2');
        this.parentElement.classList.add('active2');
        // 切换显示板块
        articleBox.style.display = 'block';
        imageBox.style.display = 'none';
        likeBox.style.display = 'none';
        starBox.style.display = 'none';
        // 切换 hr 显示状态
        myArticleHr.style.display = 'block';
        myImageTextHr.style.display = 'none';
        myLikeHr.style.display = 'none';
        myStarHr.style.display = 'none';
    });

    // 点击“我的图文”切换板块并显示 hr（保留之前的功能）
    myImageTextLink.addEventListener('click', function (event) {
        event.preventDefault();
        // 切换 active 类
        document.querySelector('.choose li.active2').classList.remove('active2');
        this.parentElement.classList.add('active2');
        // 切换显示板块
        articleBox.style.display = 'none';
        imageBox.style.display = 'block';
        likeBox.style.display = 'none';
        starBox.style.display = 'none';
        // 切换 hr 显示状态
        myArticleHr.style.display = 'none';
        myImageTextHr.style.display = 'block';
        myLikeHr.style.display = 'none';
        myStarHr.style.display = 'none';
    });
    // 点击“我点赞的文章”切换板块并显示 hr
    myLikeTextLink.addEventListener('click', function (event) {
        event.preventDefault();
        // 切换 active 类
        document.querySelector('.choose li.active2').classList.remove('active2');
        this.parentElement.classList.add('active2');
        // 切换显示板块
        articleBox.style.display = 'none';
        imageBox.style.display = 'none';
        likeBox.style.display = 'block';
        starBox.style.display = 'none';
        // 切换 hr 显示状态
        myArticleHr.style.display = 'none';
        myImageTextHr.style.display = 'none';
        myLikeHr.style.display = 'block';
        myStarHr.style.display = 'none';
    });

    // 点击“我收藏的文章”切换板块并显示 hr
    myStarTextLink.addEventListener('click', function (event) {
        event.preventDefault();
        // 切换 active 类
        document.querySelector('.choose li.active2').classList.remove('active2');
        this.parentElement.classList.add('active2');
        // 切换显示板块
        articleBox.style.display = 'none';
        imageBox.style.display = 'none';
        likeBox.style.display = 'none';
        starBox.style.display = 'block';
        // 切换 hr 显示状态
        myArticleHr.style.display = 'none';
        myImageTextHr.style.display = 'none';
        myLikeHr.style.display = 'none';
        myStarHr.style.display = 'block';
    });
})
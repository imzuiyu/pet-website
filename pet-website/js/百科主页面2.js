const petTitles = document.querySelectorAll('.pet-title');
petTitles.forEach(title => {
    title.addEventListener('click', function () {
        const icon = this.querySelector('.iconfont');
        icon.classList.toggle('rotate');
        const subList = this.nextElementSibling;
        subList.style.display = subList.style.display === 'block' ? 'none' : 'block';
    });
});
//左侧导航栏切换
const sort = document.querySelector('.sort')
sort.addEventListener('click', function (e) {
    console.log(e.target.dataset.id);
    if (e.target.tagName === 'LI') {
        const old = document.querySelector('.sub-item.pet-active')
        if (old) old.classList.remove('pet-active')
        e.target.classList.add('pet-active')
        const animalType = getAnimalTypeByDataId(e.target.dataset.id); // 根据 data-id 获取动物类型
        console.log('当前的动物类型:', animalType);

        const oldActive = document.querySelector('.box .box-active');
        if (oldActive) {
            oldActive.classList.remove('box-active');
        }

        const nowActive = document.querySelector(`.box ul[data-animal-type="${animalType}"]`);
        if (nowActive) {
            nowActive.classList.add('box-active');
        }
    }
});
function getAnimalTypeByDataId(dataId) {
    switch (dataId) {
        case '0':
            return 'cat';
        case '1':
            return 'dog';
        case '2':
            return 'hamster';
        case '3':
            return 'chinchilla';
        case '4':
            return 'guineapig';
        case '5':
            return 'turtle';
        case '6':
            return 'lizard';
        case '7':
            return 'snake';
        case '8':
            return 'fish';
        default:
            return null;
    }
}
// 初始化所有动物类型的 graph 盒子
function initAllGraphBoxes() {
    const graphBoxes = document.querySelectorAll('.graph');
    graphBoxes.forEach(initGraphBox);
}

// 初始化单个 graph 盒子
function initGraphBox(graphBox) {
    // 获取当前 graph 盒子所属的动物类型，通过 data-animal-type 属性指定
    const animalType = graphBox.closest('[data-animal-type]').dataset.animalType;
    const leftArrow = graphBox.querySelector('.icon-youjiantou');
    const rightArrow = graphBox.querySelector('.icon-zuojiantou');
    const sideCards = graphBox.querySelectorAll('.side-card');
    const mainIntro = graphBox.closest('.intro').querySelector('.main-intro');
    const petInfo = mainIntro.querySelector(`#${animalType}Info`);

    // 获取对应动物类型的数据
    const animalData = getAnimalData(animalType);
    const [originalImages, originalTexts, originalPetData, newImages, newTexts, newPetData] =
        getAnimalImageAndTextData(animalType);
    let isShowingNewContent = false;

    // 为每个卡片添加点击事件监听器
    sideCards.forEach(sideCard => {
        sideCard.addEventListener('click', () => {
            const petType = sideCard.dataset[animalType];
            const data = animalData[petType];

            // 更新展示信息
            petInfo.querySelector('.image img').src = data.imgSrc;
            petInfo.querySelector(`#${animalType}Feature`).textContent = data.feature;
            petInfo.querySelector(`#${animalType}Character`).textContent = data.character;
            petInfo.querySelector(`#${animalType}Lifespan`).textContent = data.lifespan;
            petInfo.querySelector(`#${animalType}Difficulty`).textContent = data.difficulty;
            petInfo.querySelector('.image p').textContent = petType;
            mainIntro.style.display = 'block';
        });
    });

    // 定义更新卡片内容的函数
    const updateCards = (showNew) => {
        sideCards.forEach((card, index) => {
            const img = card.querySelector('img');
            const p = card.querySelector('p');
            card.dataset[animalType] = showNew ? newPetData[index] : originalPetData[index];
            img.src = showNew ? newImages[index] : originalImages[index];
            p.textContent = showNew ? newTexts[index] : originalTexts[index];
        });
    };

    // 左箭头点击事件
    leftArrow.addEventListener('click', () => {
        isShowingNewContent = !isShowingNewContent;
        updateCards(isShowingNewContent);
    });

    // 右箭头点击事件
    rightArrow.addEventListener('click', () => {
        isShowingNewContent = !isShowingNewContent;
        updateCards(isShowingNewContent);
    });
}

//获取对应动物类型的数据
function getAnimalData(animalType) {
    const allAnimalData = {
        cat: {
            '狸花猫': {
                imgSrc: '../images/images3/狸花猫.jpg',
                feature: '中国本土猫种，体格健壮，毛发短而硬，斑纹美丽，通常是棕色或黑色的虎斑花纹，额头有 M 状花纹，身体两侧的花纹呈鱼骨状或豹点状。',
                character: '性格独立，聪明伶俐，对主人忠诚，身体素质好，抵抗力强。具有较强的捕猎能力，对周围环境的变化非常敏感。',
                lifespan: '一般在 10 - 15 年。',
                difficulty: '饲养难度较低。狸花猫不挑食，适应能力强，能很好地适应各种生活环境。但由于其独立性较强，可能不太喜欢被过度束缚。'
            },
            '三花猫': {
                imgSrc: '../images/images3/三花.jpg',
                feature: '三花猫通常是指毛色由黑、红（橘）、白三种颜色组成的猫，其毛色分布没有固定模式，每只三花猫的花纹都是独一无二的。身体形态因品种而异，因为三花猫可以是不同品种的猫。',
                character: '性格温柔、善良，通常比较安静，喜欢与人亲近，对主人有很强的依赖感。不过，有些三花猫可能会比较胆小，需要主人耐心安抚。',
                lifespan: '一般在 10 - 15 年左右。',
                difficulty: '饲养难度中等。三花猫的性格较为敏感，需要主人给予更多的关爱和耐心。此外，由于其毛色基因的特殊性，三花猫大多为母猫，在繁殖方面需要特别注意。'
            },
            '奶牛猫': {
                imgSrc: '../images/images3/奶牛猫.jpg',
                feature: '又称黑白猫，毛色主要为黑色和白色，像奶牛的颜色，因此得名。其被毛短而光滑，身体结构匀称，眼睛通常为蓝色、黄色或绿色。',
                character: '性格活泼好动，充满好奇心，喜欢探索新事物。它们非常聪明，学习能力强，但也比较调皮捣蛋，常常会做出一些让人哭笑不得的事情。',
                lifespan: '一般在 10 - 15 年。',
                difficulty: '饲养难度中等。奶牛猫精力充沛，需要主人花费较多的时间陪它们玩耍，以消耗其多余的精力。如果缺乏陪伴，它们可能会出现拆家等行为。'
            },
            '布偶猫': {
                imgSrc: '../images/images3/布偶猫.jpg',
                feature: '体型较大，身体柔软，毛发蓬松，犹如布娃娃一般。眼睛大而湛蓝，呈杏仁状。毛色有多种，常见的有双色、重点色、手套色等，面部有类似面具的花纹。',
                character: '性格温顺、亲人，喜欢与人互动，对主人非常依赖，会主动寻求主人的陪伴。被称为“仙女猫”，举止优雅，叫声轻柔悦耳。',
                lifespan: '通常在 12 - 15 年。',
                difficulty: '饲养难度中等。布偶猫的毛发较长，需要定期梳理，以保持毛发的整洁和顺滑。此外，它们的肠胃相对较敏感，饮食上需要注意选择易消化的食物。'
            },
            '波斯猫': {
                imgSrc: '../images/images3/波斯猫.jpg',
                feature: '拥有圆滚滚的脸蛋，扁扁的鼻子，眼睛大而圆，被毛长而华丽，身体厚实、四肢短粗。毛色丰富，常见的有白色、黑色、蓝色、奶油色等。',
                character: '性格温和、文静，举止优雅，叫声轻柔，喜欢安静的环境，不喜欢剧烈运动，对主人忠诚，喜欢陪伴在主人身边。',
                lifespan: '一般在12 - 15年左右。',
                difficulty: '饲养难度中等偏高。其长毛需要每天梳理，以防止打结；由于鼻腔较短，容易出现呼吸问题和眼部疾病，需要主人定期清理眼部和关注呼吸状况。'
            },
            '暹罗猫': {
                imgSrc: '../images/images3/暹罗猫.jpg',
                feature: '身材修长，四肢细长，面部呈V字形，眼睛为杏仁状，颜色多为蓝色。被毛短而光滑，毛色通常为重点色，即面部、耳朵、四肢和尾巴颜色较深，身体其他部位颜色较浅。',
                character: '性格活泼好动，聪明伶俐，好奇心强，喜欢与人互动，对主人非常忠诚，甚至会像小狗一样跟随主人。叫声较大，且较为频繁。',
                lifespan: '通常在12 - 20年。',
                difficulty: '饲养难度中等。暹罗猫精力旺盛，需要主人提供足够的玩具和陪伴，以满足其运动需求。此外，它们对温度较为敏感，耐寒能力较差。'
            },
            '英短猫': {
                imgSrc: '../images/images3/英短猫.jpg',
                feature: '身体短而厚实，腿部粗壮，头大脸圆，眼睛又大又圆，根据毛色不同眼睛颜色也有所差异。被毛短而密集，质地柔软，常见的毛色有蓝色、蓝白、银渐层、金渐层等。',
                character: '性格温顺、安静，对人友善，适应能力强，很少出现情绪暴躁的情况。喜欢安静地陪伴在主人身边，也不会过于黏人。',
                lifespan: '一般为12 - 20年。',
                difficulty: '饲养难度较低。它们的适应能力强，不挑食，容易喂养。不过英短猫容易发腮，需要注意控制饮食，避免过度肥胖引发疾病。'
            },
            '美短猫': {
                imgSrc: '../images/images3/美短猫.jpg',
                feature: '体型中等，肌肉发达，身体线条流畅。头部呈椭圆形，眼睛大而明亮，多为绿色或黄色。被毛短而硬，毛色多样，常见的有银虎斑、棕虎斑等，其虎斑花纹清晰美观。',
                character: '性格活泼、聪明，对环境的适应能力强，勇敢且充满好奇心。喜欢玩耍，能与家庭成员和谐相处，包括与其他宠物。',
                lifespan: '大约在15 - 20年。',
                difficulty: '饲养难度中等。美短猫比较活跃，需要主人提供一定的活动空间和玩具。同时，要注意定期为其驱虫和接种疫苗，以保证健康。'
            }
        },
        dog: {
            '金毛': {
                imgSrc: '../images/images3/金毛.jpg',
                feature: '体型较大，身体匀称，毛发浓密，多为金黄色，外层毛硬而有弹性，内层毛柔软防水。头盖骨宽，眼睛友善，呈深褐色。',
                character: '性格温顺、友善，对人充满热情，尤其喜欢与小孩相处。智商高，容易训练，对主人忠诚，服从性强。',
                lifespan: '一般在 10 - 12 年。',
                difficulty: '饲养难度中等。需要较多的运动和空间，食量大，毛发需要定期梳理，以防止打结和脱毛。'
            },
            '拉布拉多': {
                imgSrc: '../images/images3/拉布拉多.jpg',
                feature: '体型中等，结构紧凑，肌肉发达。毛发短而密，有黑色、黄色和巧克力色等。头部宽阔，眼睛呈褐色或黄色，眼神温和。',
                character: '性格活泼、开朗，对人没有攻击性，充满活力。智商高，学习能力强，服从性好，常作为工作犬。',
                lifespan: '通常为 10 - 12 年。',
                difficulty: '饲养难度中等。需要充足的运动来消耗精力，容易发胖，要注意饮食控制和定期运动。'
            },
            '边牧': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog03.jpg',
                feature: '体型中等，身体结构匀称，毛发有粗毛和短毛两种，颜色多样，常见有黑白、蓝白等。眼睛明亮有神，多为褐色或蓝色。',
                character: '智商极高，学习能力强，能快速理解主人的指令。对主人忠诚，精力充沛，喜欢工作和运动。',
                lifespan: '一般在 12 - 15 年。',
                difficulty: '饲养难度中等。需要大量的运动和智力刺激，以满足其精力和智力需求，否则可能会出现行为问题。'
            },
            '中华田园犬': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog04.jpg',
                feature: '体型大小不一，身体结构匀称，毛发多为短毛，颜色丰富，有黄、白、黑、花等色。耳朵直立或半立，尾巴呈镰刀状或卷曲状。',
                character: '性格忠诚、憨厚，对主人和家庭非常保护。适应能力强，身体素质好，不易生病，能很好地适应各种生活环境。',
                lifespan: '一般在 12 - 20 年。',
                difficulty: '饲养难度较低。不挑食，对食物要求不高，能适应不同的气候和环境，但需要一定的活动空间。'
            },
            '哈士奇': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog05.jpg',
                feature: '中型犬，外观英俊潇洒，毛发厚密，有多种颜色，如黑白、灰白等。眼睛呈蓝色或褐色，耳朵直立，尾巴像刷子。',
                character: '性格活泼好动，精力旺盛，比较调皮，喜欢奔跑和玩耍，对人友善，但服从性相对较低。',
                lifespan: '一般在 11 - 13 年。',
                difficulty: '饲养难度中等偏高。需要大量的运动来消耗精力，否则可能会出现拆家等行为，而且比较独立，训练需要耐心。'
            },
            '泰迪': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog06.jpg',
                feature: '属于小型犬，身体比例匀称，大多修剪成泰迪熊模样。毛发卷曲，质地柔软，颜色多样，常见有红色、褐色、黑色、白色等。',
                character: '性情温顺、精力充沛，聪明活跃，极易近人，喜欢陪伴主人，不过容易有分离焦虑。',
                lifespan: '10 - 18 年。',
                difficulty: '饲养难度中等。毛发需要定期梳理和修剪，以防止打结和褪色，需要主人较多的陪伴和关注。'
            },
            '柯基': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog07.jpg',
                feature: '中型犬，身体矮小但结实，胸部宽阔，腿部较短。毛发中等长度，质地较硬，常见颜色有黄白、黑白等。耳朵直立，尾巴短小，整体外形憨态可掬。',
                character: '性格温和、勇敢大胆，对人友善，有较强的好奇心。喜欢玩耍，同时也具备一定的独立性，能适应独自在家一段时间。',
                lifespan: '一般在 12 - 15 年。',
                difficulty: '饲养难度中等。需要定期运动防止肥胖，因其毛发较长，需定期梳理，也要注意关节护理，避免过度上下楼梯等。'
            },
            '博美': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog08.jpg',
                feature: '小型玩赏犬，体型小巧玲珑，毛发蓬松，多为白色、黄色、橙色等。头部圆润，眼睛大而明亮，耳朵小巧直立。',
                character: '性格活泼、警惕，对主人依赖度高，喜欢被关注，偶尔会表现出勇敢的一面，但可能会比较爱叫。',
                lifespan: '一般在 12 - 16 年。',
                difficulty: '饲养难度中等。毛发需要经常梳理，以保持整洁，对环境变化比较敏感，需要主人细心照顾。'
            }
        },
        hamster: {
            '金丝熊': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A001.jpg',
                feature: '毛发金黄/奶油色，毛质柔软，背部可能有深黄色背线，体型较大（15-20cm）。',
                character: '温顺亲人，好奇心强，会用颊囊储存食物。',
                lifespan: '2-3年。',
                difficulty: '饲养难度中等，需较大活动空间和跑轮，避免高温高湿'
            },
            '冬白仓鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A002.jpg',
                feature: '冬季毛色纯白（夏季浅灰/浅棕），毛质细软，背部隐约可见浅色背线，体型小巧（体长约8-11cm）。',
                character: '温顺敏感，对主人依赖性强，需耐心建立信任，夜间活动频繁。',
                lifespan: '2-3年。',
                difficulty: '饲养难度中等。需注意冬季保暖（18-25℃），提供足够垫材供其筑巢，避免频繁打扰。'
            },
            '布丁仓鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A003.jpg',
                feature: '毛色似布丁，多为浅黄或乳白色，身体圆润，体长8-11厘米。',
                character: '温顺胆小，喜欢与人亲近，安静，活动量小。',
                lifespan: '2-3年左右。',
                difficulty: '饲养难度较低，对食物要求不高，但毛色易变。'
            },
            '银狐仓鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A004.jpg',
                feature: '全身白色，背部可能有灰或黑条纹，眼睛黑色，体长8-11厘米，毛发短密。',
                character: '温顺亲人，适应能力强，比较安静。',
                lifespan: '2-3年。',
                difficulty: '饲养难度较低，对环境要求不高，饮食以仓鼠粮为主。'
            },
            '金狐仓鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A005.png',
                feature: '身体白色，背线为金色，腹部白色，眼睛黑色，体型与银狐相似。',
                character: '性格温和，较为活泼，对主人有一定的依赖性。',
                lifespan: '2-3年。',
                difficulty: '中等，需要注意其对温度和湿度的要求，避免环境过于潮湿。'
            },
            '奶茶仓鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A006.png',
                feature: '毛色像珍珠奶茶的颜色，呈浅灰色或米黄色，毛质细腻，体型圆润，体长约8-12厘米。',
                character: '性格温顺，亲人，比较安静，活动量适中。',
                lifespan: '2-3年。',
                difficulty: '较低，对食物和环境的适应能力较好，但要注意预防肥胖。'
            },
            '紫仓仓鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A007.jpg',
                feature: '毛色为淡紫色，在阳光下会呈现出淡淡的紫色光泽，背线不明显，体型与金丝熊相近。',
                character: '性格较为温和，安静，对新环境的适应能力较强，比较容易饲养。',
                lifespan: '2-3年。',
                difficulty: '较低，饮食和生活习性与其他仓鼠相似，注意保持环境清洁。'
            },
            '公婆仓鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A008.jpg',
                feature: '体型小巧，体长4-5厘米，是最小的仓鼠品种。毛色多为灰色或褐色，两颊有白色的毛，眼睛上方有白色的眉毛状毛发，看起来像老公公和老婆婆。',
                character: '行动敏捷，胆子很小，比较难亲近人，但如果从小开始饲养并耐心训练，也能与主人建立一定的感情。',
                lifespan: '3-3.5年。',
                difficulty: '较高，由于其体型小、行动快，需要使用较小的笼子和跑轮，并且要注意防止其逃跑。'
            }
        },
        chinchilla: {
            '标灰龙猫': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB01.jpg',
                feature: '全身呈灰色，腹部为白色，毛质柔软浓密。耳朵较大且薄，眼睛明亮有神。体型中等，成年体长20-25厘米左右。',
                character: '温顺活泼，好奇心强，对主人亲近，可训练互动如上手玩耍。',
                lifespan: '10-15年。',
                difficulty: '饲养难度中等。需保持环境清洁干燥，温度18-25℃，避免阳光直射。主食苜蓿草、提摩西草和专用粮，提供充足饮水。'
            },
            '丝绒黑龙猫': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB02.jpg',
                feature: '毛色深黑带丝绒光泽，腹部白色，毛质更柔软细腻，体型与标灰相近。',
                character: '性格独立温顺，喜安静环境，熟悉后表现活泼，对主人有依赖性。',
                lifespan: '10-15年左右。',
                difficulty: '饲养难度中等。夏季需特别注意防暑降温，其他与标灰龙猫相似。'
            },
            '粉白龙猫': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB02.png',
                feature: '全身白色，耳眼周围可能带淡粉色，红眼睛，毛质蓬松，体型较小（成年体长18-22厘米）。',
                character: '温顺胆小，需耐心适应新环境，熟悉后依赖主人，喜欢亲近。',
                lifespan: '约10-15年。',
                difficulty: '饲养难度稍高。需柔和光线环境，预防疾病，保证营养均衡。'
            },
            '米色龙猫': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB03.jpg',
                feature: '米黄色毛发，腹部白色，毛质柔软有光泽，黑眼睛，体型中等（成年体长20-24厘米）。',
                character: '活泼开朗，喜欢探索，主动亲近主人，适应能力强。',
                lifespan: '通常10-15年。',
                difficulty: '饲养难度中等。需注意环境温湿度控制，饮食需新鲜多样化，可适量添加蔬果干零食。'
            }
        },
        guineapig: {
            '英国种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A001.jpg',
                feature: '毛发短而光滑紧贴身体，毛色包括白/黑/棕/灰及斑纹组合。短粗体型，大圆头，小耳，明亮眼睛。',
                character: '温顺亲人，适应力强，易互动，适合家庭饲养。',
                lifespan: '4-7年。',
                difficulty: '饲养难度较低。提供干净食物水和适宜环境即可，不挑食。'
            },
            '美国种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A002.jpg',
                feature: '毛发略长柔软，毛色丰富，紧凑体型四肢短粗。',
                character: '活泼好奇，依赖主人，通过叫声交流。',
                lifespan: '4-7年左右。',
                difficulty: '饲养难度中等。需充足活动空间和玩具，定期梳理毛发。'
            },
            '秘鲁种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A003.jpg',
                feature: '长而柔软毛发（15-40cm+），丝缎质感，纯色或少量斑纹，大圆眼小耳。',
                character: '温顺胆小，适应期较长，熟悉后亲昵。',
                lifespan: '4-7年。',
                difficulty: '饲养难度较高。需每日梳理毛发防打结，保持环境干燥清洁。'
            },
            '安哥拉种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A004.jpg',
                feature: '浓密长毛覆盖全身，几乎不见眼耳，毛色丰富，圆身体短四肢。',
                character: '温顺喜静，依赖主人需较多关注。',
                lifespan: '4-7年。',
                difficulty: '饲养难度高。需每日打理毛发，定期洗澡防毛球影响行动。'
            },
            '泰迪种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A005.jpg',
                feature: '短卷硬毛似泰迪熊，毛色多样，大头小眼小耳。',
                character: '活泼聪明，可训练简单技能如便盆使用。',
                lifespan: '4-7年左右。',
                difficulty: '饲养难度中等。需定期清洁卷毛，提供充足活动空间。'
            },
            '喜乐蒂种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A006.png',
                feature: '短滑毛发，白与其他颜色组合（如黑白/棕白），修长体型四肢较长。',
                character: '活泼敏捷，初期警惕，熟悉后亲近主人。',
                lifespan: '4-7年。',
                difficulty: '饲养难度中等。需较大活动空间，注意防逃（可能钻缝隙）。'
            },
            '冠毛种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A007.png',
                feature: '身体大部分无毛，仅头颈部有小撮毛，皮肤粉/灰/黑色，大眼大耳。',
                character: '温顺依赖主人，对温度敏感需特别护理。',
                lifespan: '4-7年左右。',
                difficulty: '饲养难度高。需每日皮肤护理，注意保暖防暑，避免皮肤感染。'
            },
            '喜马拉雅种豚鼠': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A008.png',
                feature: '白色主体，耳/鼻/四肢/尾深色（黑/棕），短软毛，圆身体黑眼睛。',
                character: '温和安静，主动寻求主人陪伴。',
                lifespan: '4-7年。',
                difficulty: '饲养难度中等。需保持白色毛发清洁，关注深色部位皮肤健康。'
            }
        },
        turtle: {
            '巴西红耳龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F01.jpg',
                feature: '头部宽大，吻钝，头颈处具有黄绿相镶的纵条纹，眼后有一对红色斑块。背甲扁平，呈翠绿色或苹果色，有规则的黄色纵条纹，腹甲淡黄色，具有黑色圆环纹。',
                character: '生性活泼，好动，比较凶猛，在同类中常有争食、互咬的现象。对新环境适应能力较强，能很快熟悉周围环境。',
                lifespan: '一般在 15 - 25 年左右。',
                difficulty: '饲养难度较低。对水质、食物要求不苛刻，适应能力强，但要注意预防白眼病等常见疾病，需提供充足的晒背场地和清洁的水源。'
            },
            '中华草龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F02.jpg',
                feature: '背甲较扁平，有三条纵棱，腹甲棕黄色，各盾片有黑褐色大斑块。头部橄榄色或黑褐色，四肢灰褐色，具爪。雄龟体型较小，尾长，有臭味，性成熟时背甲、腹甲墨黑色；雌龟体型较大，尾短。',
                character: '性格温顺，大多数情况下不会主动攻击其他龟类或动物。胆子较小，遇到危险时会迅速将头、四肢和尾巴缩进壳内。',
                lifespan: '通常为 20 - 30 年，在良好的饲养条件下，有些可活到 50 年以上。',
                difficulty: '饲养难度中等。对水质有一定要求，需要用经过晾晒的水饲养，要预防烂甲病和腐皮病，需提供水陆结合的环境，让其有足够的活动空间。'
            },
            '中华花龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F03.jpg',
                feature: '头部较小，头背皮肤光滑。背甲呈浅棕色，有三条纵棱，中央棱明显，每块盾片上都有同心纹。腹甲平坦，淡黄色，具有黑色斑点。四肢有网状鳞片，指、趾间具蹼。',
                character: '性情温和，不主动攻击其他龟类，但在争夺食物时可能会有一些小争斗。比较活泼，喜欢在水中游动，也常爬到岸边晒太阳。',
                lifespan: '一般在 20 年左右。',
                difficulty: '饲养难度中等。对水质要求较高，容易出现烂甲、腐皮等问题，饲养时要注意保持水质清洁，提供丰富的食物，包括水生植物、小鱼虾、昆虫等。'
            },
            '金钱龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F04.jpg',
                feature: '金钱龟背甲呈红棕色，具三条黑色纵纹（中央最长），腹甲可完全闭合形成保护盒，头部蜡黄或橄榄色，喉部浅橘红，四肢及尾部皮肤橘红，指趾间有蹼。成年体长 15-20 厘米，雄性略小，背甲较窄且尾粗长，雌性背甲宽而尾细短。',
                character: '金钱龟生性胆小敏感，遇威胁即缩入壳内，适应新环境需数周。喜群居，建议成对或多只混养（雌雄比 2:1），但雄性间可能争斗。长期饲养后可能主动索食或亲近主人，可通过定时互动增进信任，但需避免频繁干扰。',
                lifespan: '野生金钱龟寿命 30-50 年，少数可达 80 年以上。',
                difficulty: '饲养难度中等偏上，需科学管理。环境需水陆两栖，水域水深过背 2-5 厘米，陆台占 1/3 并保持湿度，水温 24-28℃。'
            },
            '麝香龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F05.png',
                feature: '背甲呈椭圆形，较为扁平，颜色多为棕色或黑色，有三条纵向的棱突，随着年龄增长会逐渐变得不明显。头部较小，呈三角形，眼睛较大，颈部有黄色或白色的斑纹。',
                character: '性格活泼，胆子较大，对周围环境充满好奇心。在饲养环境中经常会四处游动，探索新事物。当受到威胁时，会释放出一种特殊的气味来保护自己。',
                lifespan: '一般在 15 - 25 年。',
                difficulty: '饲养难度中等。适合在深水中饲养，但需要设置晒台。对水质要求较高，需要定期换水并使用过滤设备，以保持水质清洁，预防疾病。'
            },
            '地图龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F06.png',
                feature: '背甲上有独特的花纹，形状如同地图上的纹路，因此得名。不同种类的地图龟花纹有所差异，颜色多为棕色、橄榄色或黑色。头部相对较小，有明显的斑纹，眼睛后方通常有一条或多条条纹。',
                character: '性格活泼好动，喜欢在水中游动，也喜欢晒背。对周围环境变化比较敏感，具有一定的互动性，能与主人有一定的眼神交流和行为互动。',
                lifespan: '通常在 10 - 15 年左右。',
                difficulty: '饲养难度中等。对水质要求较高，需要保持水质清洁，提供充足的氧气。饲养环境中需要有足够的晒背场地和藏身之处，以满足其生活习性。'
            },
            '火焰龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F07.jpg',
                feature: '背甲呈椭圆形，颜色鲜艳，多为红色或橙红色，有黑色的斑纹，随着年龄增长，颜色会逐渐加深。头部较小，呈三角形，眼睛黑色，颈部有黄色或橙色的条纹。',
                character: '性格活泼，适应能力强，对新环境能快速适应。比较贪吃，对食物不挑剔，在饲养过程中容易与主人建立互动关系，能主动向主人索要食物。',
                lifespan: '一般在 15 - 25 年。',
                difficulty: '饲养难度较低。对水质和温度的适应范围较广，不易生病。但需要注意避免水温剧烈变化，食物以鱼虾、昆虫、蔬菜、水果等为主，保证营养均衡。'
            },
            '黄缘闭壳龟': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F08.jpg',
                feature: '背甲隆起较高，呈椭圆形，颜色多为棕红色或黑褐色，有明显的脊棱。腹甲黑色，边缘黄色，能与背甲完全闭合，这是其显著的特征。头部光滑，呈黄色或橄榄色，眼睛较大，鼓膜清晰。',
                character: '性格温顺，胆子较小，初到新环境时会比较谨慎。但经过一段时间饲养后，会与主人建立良好的互动关系，表现出较高的灵性，会主动跟随主人或在主人靠近时做出积极反应。',
                lifespan: '一般在 40 - 60 年，在良好的饲养条件下，部分个体可活到 80 年以上。',
                difficulty: '饲养难度中等偏上。需要提供水陆两栖的环境，对湿度和温度要求较为严格，要注意预防呼吸道疾病和肠胃疾病。食物以昆虫、蚯蚓、鱼虾、水果、蔬菜等为主，要保证食物的多样性和新鲜度。'
            }
        },
        lizard: {
            '绿鬣蜥': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B401.jpg',
                feature: '身体呈绿色，体表覆盖着角质鳞片，背部有一排锯齿状的脊突。头部呈三角形，眼睛大而明亮，有可活动的眼睑。成年绿鬣蜥体型较大，一般能长到 1.2 - 2 米左右，尾巴细长，约占身体长度的三分之二。',
                character: '在幼年时期比较温顺，随着年龄增长，可能会变得有些倔强和独立。需要适当的社交和训练，否则可能会对主人表现出攻击性。它们对周围环境较为敏感，喜欢攀爬和晒太阳。',
                lifespan: '一般在 10 - 15 年，在良好的饲养条件下，有些个体可以活到 20 年左右。',
                difficulty: '饲养难度中等偏高。需要较大的饲养空间，提供充足的光照（包括紫外线）、适宜的温度和湿度。饮食以新鲜的蔬菜和水果为主，需要注意营养均衡，同时要定期清理饲养环境，预防疾病。'
            },
            '鬃狮蜥': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B402.jpg',
                feature: '身体粗壮，头部较大，有三角形的头部和突出的下巴。体表覆盖着粗糙的鳞片，背部和颈部有一排尖刺状的鬃毛，这也是其名称的由来。颜色多样，常见的有棕色、灰色、黄色等，有些个体还带有斑纹或斑点。',
                character: '性格相对温顺，容易饲养和驯化，对主人有一定的互动性。通常比较活跃，喜欢在饲养箱内爬行和探索，在适当的环境下会表现出积极的进食和活动行为。',
                lifespan: '一般在 7 - 10 年，在精心饲养下，部分个体可活到 12 年左右。',
                difficulty: '饲养难度中等。需要提供温暖、干燥且有足够光照的环境，饲养箱内要设置躲避屋和攀爬物。食物以昆虫和蔬菜为主，要注意控制食物的大小和种类，避免过度喂食导致肥胖。'
            },
            '豹纹守宫': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B403.jpg',
                feature: '身体小巧，全长一般在 15 - 25 厘米左右。体表有独特的豹纹状斑纹，颜色丰富，常见的有棕色、黄色、白色等相间的花纹。它们的眼睛大而圆，没有眼睑，不能眨眼。四肢短小，脚趾上有细小的刚毛，有助于它们在各种表面爬行。',
                character: '性格温顺，胆子较小，通常比较安静，不喜欢过于嘈杂的环境。对主人的互动需求不高，但在适当的接触和照顾下，也能与主人建立一定的信任关系。',
                lifespan: '一般在 8 - 10 年，在良好的饲养条件下，有些个体可以活到 15 年左右。',
                difficulty: '饲养难度中等偏低。饲养空间不需要太大，但需要提供适宜的温度、湿度和光照条件。食物以昆虫为主，如蟋蟀、面包虫等，要注意定期补充钙和维生素。饲养环境要保持清洁，防止细菌和寄生虫滋生。'
            },
            '蓝舌石龙子': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B404.jpg',
                feature: '身体较为粗壮，全长通常在 40 - 60 厘米左右。体表覆盖着光滑的鳞片，颜色多为深灰色、棕色或黑色，带有浅色的斑纹或条纹。最显著的特征是其蓝色的舌头，在受到威胁或兴奋时会伸出舌头发出警告。',
                character: '性格温顺，对人类比较友好，很少主动攻击。它们适应能力较强，比较容易饲养，在人工饲养环境中能很快适应新环境，并且表现出一定的好奇心和探索欲。',
                lifespan: '一般在 10 - 15 年，在良好的饲养条件下，有些个体可以活到 20 年左右。',
                difficulty: '饲养难度中等。需要提供较大的饲养空间，温度和湿度要适宜，并且要有足够的隐蔽场所。饮食比较多样化，包括昆虫、水果、蔬菜、小型哺乳动物等，要注意合理搭配食物，保证营养全面。'
            }
        },
        snake: {
            '玉米蛇': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8701.jpg',
                feature: '玉米蛇是游蛇科锦蛇属，颜色花纹多样，通常有红、橙、黄、白等颜色组成的斑纹，腹部有黑白相间的方格状花纹。身体细长，成年体长一般在 1 - 1.8 米左右。头部呈椭圆形，与颈部区分明显，眼睛大而圆，瞳孔圆形。',
                character: '性格温顺，大多数玉米蛇不会主动攻击人类。它们比较活泼，喜欢在饲养环境中探索，适应环境后会表现得较为从容。对主人的存在一般不会表现出明显的抵触，但互动性相对较弱，主要是通过熟悉主人的气味和动作来适应饲养环境。',
                lifespan: '在人工饲养条件下，玉米蛇的寿命通常为 15 - 20 年，一些饲养得当的个体可以活到 20 年以上。',
                difficulty: '相对容易，适合新手饲养。饲养空间一般长、宽、高在 60 厘米 ×40 厘米 ×40 厘米左右的饲养箱即可。需要提供适宜的温度（25 - 30℃）和湿度（50% - 60%），定期投喂小白鼠等食物，注意食物的大小要与蛇的体型相适应，并且要保持饲养环境的清洁卫生，预防疾病。'
            },
            '王蛇': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8702.jpg',
                feature: '王蛇属有多种，常见的如黑白王蛇，身体主要为黑色和白色相间的环状花纹，白色部分有的略带黄色。身体粗壮，成年体长一般在 1 - 1.5 米左右。头部相对较小，呈三角形，眼睛中等大小，瞳孔圆形。',
                character: '性格较为温顺，一般情况下不会主动攻击人类。它们具有较强的适应能力和好奇心，在新环境中会积极探索。王蛇的领地意识相对较强，但只要饲养环境足够大，就可以减少因领地问题而产生的应激反应。对主人的态度比较中性，不太会主动寻求互动，但也不会轻易攻击主人。',
                lifespan: '人工饲养的王蛇寿命通常在 10 - 15 年左右，在良好的饲养条件下，部分个体可以活到 20 年。',
                difficulty: '中等。饲养箱需要有足够的空间供其活动和隐藏，一般建议长、宽、高为 80 厘米 ×40 厘米 ×40 厘米左右。温度保持在 25 - 28℃，湿度在 40% - 60%。食物以小白鼠为主，也可以适当投喂一些小型蜥蜴或鸟类。需要注意的是，王蛇具有一定的捕食能力和攻击性，在投喂时要小心操作，避免被咬伤。'
            },
            '奶蛇': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8703.jpg',
                feature: '奶蛇也是游蛇科锦蛇属，外观艳丽，通常有红、黑、黄（或白）三种颜色组成的环状花纹，有 “珊瑚王蛇” 之称，但与剧毒的珊瑚蛇有明显区别，其花纹排列顺序为红 - 黑 - 黄 - 黑。身体粗细适中，成年体长一般在 0.6 - 1.2 米左右。头部较小，呈椭圆形，眼睛大而明亮，瞳孔圆形。',
                character: '性格温和，比较容易上手，一般不会对人类产生攻击行为。它们喜欢在阴暗潮湿的环境中活动，白天通常会躲在隐蔽的地方，晚上出来觅食和活动。奶蛇对主人有一定的适应性，经过一段时间的饲养后，会逐渐熟悉主人的气味和动作，表现得较为温顺。',
                lifespan: '在人工饲养条件下，奶蛇的寿命一般为 12 - 18 年。',
                difficulty: '中等。饲养环境需要提供适宜的温度（24 - 28℃）和湿度（50% - 70%），可以使用加热垫和加湿器来控制温湿度。饲养箱内要设置躲避屋和攀爬物，以满足其生活习性。食物以小白鼠、乳鼠为主，根据蛇的大小和生长阶段选择合适的食物规格，定期投喂，保持饲养环境的清洁。'
            },
            '球蟒': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8704.jpg',
                feature: '球蟒身体粗壮，成年体长一般在 0.9 - 1.5 米左右。体表有独特的花纹，通常为深棕色或黑色的斑纹分布在浅棕色或黄色的底色上，腹部颜色较浅。当受到惊吓或感到威胁时，球蟒会将身体蜷缩成球状，把头埋在中间，这也是其名称的由来。头部相对较小，呈三角形，眼睛较小，瞳孔垂直。',
                character: '性格较为温顺，大多数球蟒在熟悉环境后会表现得比较安静。它们是夜行性动物，白天喜欢躲在阴暗的地方休息，晚上活动较为频繁。球蟒对环境的变化比较敏感，需要主人耐心地让其适应新环境，一旦适应后，对主人的接触和操作会比较容忍。',
                lifespan: '在人工饲养条件下，球蟒的寿命通常为 20 - 30 年，一些长寿的个体可以活到 30 年以上。',
                difficulty: '中等。饲养球蟒需要提供一个温暖、潮湿且安静的环境。饲养箱的温度应保持在 28 - 32℃，湿度在 60% - 70%。需要使用温度计和湿度计来监测环境参数，并通过加热垫、水盆等设备来调节温湿度。食物以小白鼠为主，对于幼蛇，可以投喂乳鼠。在饲养过程中，要注意避免频繁打扰球蟒，尤其是在其进食和蜕皮期间，以免引起应激反应。'
            }
        },
        fish: {
            '金鱼': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC01.jpg',
                feature: '通常具有色彩斑斓的鳞片，颜色有红、橙、黄、白、黑、花斑等多种。身体呈流线型或侧扁型，品种繁多，不同品种在外形上有很大差异，如草种金鱼体型近似鲫鱼，较为修长；文种金鱼体型短圆，各鳍发达；龙种金鱼眼球突出，形如龙眼；蛋种金鱼无背鳍，身体短圆，形似鸭蛋。',
                character: '性格温和，行动缓慢，喜欢在水中悠闲地游动。它们对环境的适应能力较强，但对水质变化比较敏感。金鱼之间一般不会相互攻击，适合群养。',
                lifespan: '一般在 6 - 7 年，在良好的饲养条件下，一些品种的金鱼可以活到 10 - 15 年，甚至更长。',
                difficulty: '中等。饲养金鱼需要保持水质清洁，定期换水，但注意换水时避免水温、水质等剧烈变化对鱼造成伤害。它们对氧气有一定需求，可通过使用氧气泵来增加水中溶氧量。金鱼是杂食性动物，可喂食鱼饲料、水蚤、蚯蚓等食物，但要注意适量投喂，避免过度喂食导致水质恶化。'
            },
            '锦鲤': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC02.jpg',
                feature: '体型较大，身体呈纺锤形，体表有色彩鲜艳的斑纹，常见的颜色有红、白、黄、黑、蓝等，斑纹分布均匀，图案丰富多样，如大正三色锦鲤具有红、白、黑三种颜色的斑纹；昭和三色锦鲤的黑色斑纹较多且浓重。',
                character: '性格活泼，生性温和，喜欢在水中游动，对环境的适应能力较强，能与其他温和的鱼类混养。它们比较贪吃，对食物有较强的索食欲望。',
                lifespan: '寿命较长，一般可达 20 - 30 年，在适宜的环境下，一些锦鲤可以活到 50 年甚至更久，有 “水中活宝石” 之称。',
                difficulty: '中等。由于锦鲤体型较大，需要较大的饲养空间，如大型鱼缸或池塘。它们对水质要求较高，需要保持水质清澈、溶氧量充足。锦鲤是杂食性鱼类，可喂食专用饲料、蔬菜、水果、水生昆虫等，注意合理搭配饮食，以保证其营养均衡。'
            },
            '鹦鹉鱼': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC03.jpg',
                feature: '身体呈椭圆形，侧扁，颜色鲜艳，通常为红色或粉红色，有些品种的鹦鹉鱼还带有黄色或白色的斑纹。它们的嘴巴形状像鹦鹉的喙，这也是其名称的由来。鹦鹉鱼的眼睛大而明亮，鳞片光滑。',
                character: '性格比较活泼好动，具有较强的领地意识，可能会攻击其他体型较小或性格温和的鱼类。它们对水质和水温的变化较为敏感，喜欢群游，在群体中会表现得更加活跃。',
                lifespan: '一般在 4 - 5 年，在良好的饲养条件下，部分鹦鹉鱼可以活到 6 - 8 年。',
                difficulty: '中等。饲养鹦鹉鱼需要将水温控制在 25 - 28℃左右，保持水质稳定，定期换水并监测水质参数。它们是杂食性鱼类，可喂食专用饲料、虾肉、小鱼等，注意饲料的营养成分要满足其生长需求。由于鹦鹉鱼有领地意识，混养时要注意选择合适的鱼类品种，避免发生争斗。'
            },
            '孔雀鱼': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC04.jpg',
                feature: '体型较小，身体呈长椭圆形，雄鱼和雌鱼在外形上有明显差异。雄鱼身体较为修长，色彩鲜艳，尾巴宽大且形状多样，如扇形、剑形等，上面有各种美丽的花纹和斑点；雌鱼体型相对较大，颜色不如雄鱼鲜艳，通常为银灰色或淡褐色，尾巴较小。',
                character: '性格温和，活泼好动，适应能力较强，能在多种水质环境中生存。它们喜欢在水体的中上层活动，繁殖能力较强，有 “百万鱼” 之称。',
                lifespan: '一般在 1 - 2 年，虽然寿命较短，但繁殖速度快，能不断繁衍出新的个体。',
                difficulty: '较低。孔雀鱼对水质要求不高，适宜水温在 22 - 24℃左右。它们是杂食性鱼类，可喂食鱼饲料、丰年虾、水蚤等。饲养时可选择较小的鱼缸，但要注意饲养密度不要过大，避免水质恶化和缺氧。由于孔雀鱼繁殖频繁，需要注意为雌鱼提供繁殖场所和保护措施，防止幼鱼被成鱼吞食。'
            },
            '龙鱼': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC05.jpg',
                feature: '体型较大，呈流线型，鳞片大而厚重，泛着金属光泽，常见颜色有红、金、银等。头部尖长，口大，有须，背鳍和臀鳍向后延伸至尾部，与尾鳍相连，形成优美的弧线。',
                character: '性格凶猛，具有较强的攻击性和领地意识，通常单独饲养。它们对水质和环境变化敏感，喜欢弱酸性软水，需要较大的活动空间。',
                lifespan: '在人工饲养条件下，龙鱼寿命可达 10 - 15 年，野生个体甚至能活到 20 年以上。',
                difficulty: '较高。需要大型鱼缸（建议 1.5 米以上），严格控制水温（28 - 30℃）和水质，定期换水并使用专业过滤设备。食物以小鱼、虾、昆虫等活体饵料为主，需注意补钙和维生素。'
            },
            '神仙鱼': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC06.jpg',
                feature: '体型侧扁，呈菱形，背鳍和臀鳍长而舒展，游动时如仙子飘逸。体色多为银白或黄色，带有黑色横纹或斑点，尾鳍透明或有花纹。',
                character: '性格温和，喜欢安静的环境，适合与其他小型热带鱼混养。它们对水质要求较高，但适应能力较强，繁殖期会表现出较强的护卵行为。',
                lifespan: '一般为 5 - 8 年，在优质饲养条件下可延长至 10 年。',
                difficulty: '中等。需要 60 厘米以上的鱼缸，水温保持在 24 - 28℃，pH 值 6.5 - 7.0。食物包括鱼饲料、水蚤、丰年虾等，注意避免过度喂食导致腹水病。'
            },
            '红绿灯鱼': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC07.jpg',
                feature: '体型娇小，约 3 - 4 厘米，体侧有一条蓝绿色带纹，从头部延伸至尾部，下方有一条红色带纹，色彩对比鲜明。',
                character: '性格温顺，喜欢群游，对水质敏感但适应力强。它们活泼好动，适合作为草缸的点缀鱼。',
                lifespan: '约 2 - 3 年，繁殖难度较高。',
                difficulty: '较低。建议群养在 30 厘米以上的鱼缸中，水温 22 - 26℃，弱酸性软水。食物以细小颗粒饲料、丰年虾幼体为主，需注意避免强光刺激。'
            },
            '地图鱼': {
                imgSrc: 'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC08.jpg',
                feature: '体型较大，呈椭圆形，体色基调为黑褐色，体表布满不规则的橙红色或黄色斑块，形似地图。头部较大，口裂宽，尾鳍扇形。',
                character: '性格凶猛，领地意识强，会攻击其他鱼类，适合单独饲养。它们对水质要求不高，但食量较大，生长迅速。',
                lifespan: '在人工饲养下可活 10 年以上。',
                difficulty: '中等。需要 80 厘米以上的鱼缸，水温 24 - 28℃，中性至弱酸性水质。食物以小鱼、虾、泥鳅等为主，需定期清理残饵防止水质恶化。'
            }
        }
    };
    return allAnimalData[animalType] || {};
}

//获取对应动物类型的图片和文字数据
function getAnimalImageAndTextData(animalType) {
    const allImageAndTextData = {
        cat: {
            originalImages: [
                '../images/images3/狸花猫.jpg',
                '../images/images3/三花.jpg',
                '../images/images3/奶牛猫.jpg',
                '../images/images3/布偶猫.jpg'

            ],
            originalTexts: ["狸花猫", "三花猫", "奶牛猫", "布偶猫"],
            originalPetData: ["狸花猫", "三花猫", "奶牛猫", "布偶猫"],
            newImages: [
                '../images/images3/波斯猫.jpg',
                '../images/images3/暹罗猫.jpg',
                '../images/images3/英短猫.jpg',
                '../images/images3/美短猫.jpg'
            ],
            newTexts: ["波斯猫", "暹罗猫", "英短猫", "美短猫"],
            newPetData: ["波斯猫", "暹罗猫", "英短猫", "美短猫"]
        },
        dog: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog01.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog02.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog03.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog04.jpg',
            ],
            originalTexts: ["金毛", "拉布拉多", "边牧", "中华田园犬"],
            originalPetData: ["金毛", "拉布拉多", "边牧", "中华田园犬"],
            newImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog05.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog06.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog07.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/dog08.jpg',
            ],
            newTexts: ["哈士奇", "泰迪", "柯基", "博美"],
            newPetData: ["哈士奇", "泰迪", "柯基", "博美"]
        },
        hamster: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A001.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A002.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A003.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A004.jpg'
            ],
            originalTexts: ["金丝熊", "冬白仓鼠", "布丁仓鼠", "银狐仓鼠"],
            originalPetData: ["金丝熊", "冬白仓鼠", "布丁仓鼠", "银狐仓鼠"],
            newImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A005.png',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A006.png',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A007.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E4%BB%93%E9%BC%A008.jpg'
            ],
            newTexts: ["金狐仓鼠", "奶茶仓鼠", "紫仓仓鼠", "公婆仓鼠"],
            newPetData: ["金狐仓鼠", "奶茶仓鼠", "紫仓仓鼠", "公婆仓鼠"]
        },
        chinchilla: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB01.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB02.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB02.png',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%99%E7%8C%AB03.jpg',
            ],
            originalTexts: ["标灰龙猫", "丝绒黑龙猫", "粉白龙猫", "米色龙猫"],
            originalPetData: ["标灰龙猫", "丝绒黑龙猫", "粉白龙猫", "米色龙猫"],
        },
        guineapig: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A001.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A002.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A003.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A004.jpg',
            ],
            originalTexts: ["英国种豚鼠", "美国种豚鼠", "秘鲁种豚鼠", "安哥拉种豚鼠"],
            originalPetData: ["英国种豚鼠", "美国种豚鼠", "秘鲁种豚鼠", "安哥拉种豚鼠"],
            newImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A005.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A006.png',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A007.png',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%B1%9A%E9%BC%A008.png',
            ],
            newTexts: ["泰迪种豚鼠", "喜乐蒂种豚鼠", "冠毛种豚鼠", "喜马拉雅种豚鼠"],
            newPetData: ["泰迪种豚鼠", "喜乐蒂种豚鼠", "冠毛种豚鼠", "喜马拉雅种豚鼠"]
        },
        turtle: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F01.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F02.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F03.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F04.jpg',
            ],
            originalTexts: ["巴西红耳龟", "中华草龟", "中华花龟", "金钱龟"],
            originalPetData: ["巴西红耳龟", "中华草龟", "中华花龟", "金钱龟"],
            newImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F05.png',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F06.png',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F07.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%BE%9F08.jpg',
            ],
            newTexts: ["麝香龟", "地图龟", "火焰龟", "黄缘闭壳龟"],
            newPetData: ["麝香龟", "地图龟", "火焰龟", "黄缘闭壳龟"]
        },
        lizard: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B401.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B402.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B403.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9C%A5%E8%9C%B404.jpg',
            ],
            originalTexts: ["绿鬣蜥", "鬃狮蜥", "豹纹守宫", "蓝舌石龙子"],
            originalPetData: ["绿鬣蜥", "鬃狮蜥", "豹纹守宫", "蓝舌石龙子"],
        },
        snake: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8701.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8702.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8703.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E8%9B%8704.jpg'
            ],
            originalTexts: ["玉米蛇", "王蛇", "奶蛇", "球蟒"],
            originalPetData: ["玉米蛇", "王蛇", "奶蛇", "球蟒"],
        },
        fish: {
            originalImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC01.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC02.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC03.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC04.jpg'
            ],
            originalTexts: ["金鱼", "锦鲤", "鹦鹉鱼", "孔雀鱼"],
            originalPetData: ["金鱼", "锦鲤", "鹦鹉鱼", "孔雀鱼"],
            newImages: [
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC05.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC06.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC07.jpg',
                'https://petwebsite.oss-cn-guangzhou.aliyuncs.com/images3/%E9%B1%BC08.jpg'
            ],
            newTexts: ["龙鱼", "神仙鱼", "红绿灯鱼", "地图鱼"],
            newPetData: ["龙鱼", "神仙鱼", "红绿灯鱼", "地图鱼"]
        }
    };
    const data = allImageAndTextData[animalType];
    return data ? [
        data.originalImages, data.originalTexts, data.originalPetData,
        data.newImages, data.newTexts, data.newPetData
    ] : [[], [], [], [], [], []];
}

// 在页面加载完成后初始化所有 graph 盒子
window.addEventListener('load', initAllGraphBoxes);

function setupAnimalBoxNavigation(animalBox) {
    const animalType = animalBox.dataset.animalType;

    // 右侧导航
    const list = animalBox.querySelector('.list');
    if (list) {
        list.addEventListener('click', function (e) {
            if (e.target.tagName === 'LI') {
                const old = list.querySelector('.active');
                if (old) old.classList.remove('active');
                e.target.classList.add('active');

                const targetSection = animalBox.querySelector(`.${animalType}-${e.target.dataset.name}`);
                if (targetSection) {
                    const top = targetSection.offsetTop + 850;
                    document.documentElement.scrollTop = top;
                }
            }

            const backtop = list.querySelector('#backTop');
            if (backtop) {
                backtop.addEventListener('click', function () {
                    document.documentElement.scrollTop = 0;
                    const old = list.querySelector('.active');
                    if (old) old.classList.remove('active');
                });
            }
        });
    }

    // 正文盒子
    const basic = animalBox.querySelector(`.${animalType}-basic`);
    const diet = animalBox.querySelector(`.${animalType}-diet`);
    const care = animalBox.querySelector(`.${animalType}-care`);
    const behavior = animalBox.querySelector(`.${animalType}-behavior`);
    const health = animalBox.querySelector(`.${animalType}-health`);
    const training = animalBox.querySelector(`.${animalType}-training`);
    const navItems = animalBox.querySelectorAll('[data-name]');

    window.addEventListener('scroll', function () {
        const n = document.documentElement.scrollTop - 550;
        const t = document.documentElement.scrollTop;
        if (list) {
            list.style.opacity = t > 200 ? 1 : 0;
        }

        navItems.forEach(item => {
            item.classList.remove('active');
        });

        // 根据滚动位置添加 active 类
        if (basic && diet && n >= basic.offsetTop && n < diet.offsetTop) {
            animalBox.querySelector('[data-name=basic]').classList.add('active');
        } else if (diet && care && n >= diet.offsetTop && n < care.offsetTop) {
            animalBox.querySelector('[data-name=diet]').classList.add('active');
        } else if (care && behavior && n >= care.offsetTop && n < behavior.offsetTop) {
            animalBox.querySelector('[data-name=care]').classList.add('active');
        } else if (behavior && health && n >= behavior.offsetTop && n < health.offsetTop) {
            animalBox.querySelector('[data-name=behavior]').classList.add('active');
        } else if (health && training && n >= health.offsetTop && n < training.offsetTop) {
            animalBox.querySelector('[data-name=health]').classList.add('active');
        } else if (training && n >= training.offsetTop) {
            animalBox.querySelector('[data-name=training]').classList.add('active');
        }
    });
}

// 使用示例
const animalBoxes = document.querySelectorAll('[data-animal-type]');
animalBoxes.forEach(setupAnimalBoxNavigation);

const elf = document.querySelector('.chat img')
const choose = document.querySelector('.choose')
let isVisible = false;

elf.addEventListener('click', function () {
    isVisible = !isVisible;
    choose.style.opacity = isVisible ? 1 : 0;
});

elf.addEventListener('mouseenter', function () {
    if (!isVisible) {
        choose.style.opacity = 1;
    }
});

elf.addEventListener('mouseleave', function () {
    if (!isVisible) {
        choose.style.opacity = 0;
    }
});

// 获取小精灵元素
const userInput2 = document.querySelector('#userInput')
const sendButton2 = document.getElementById('sendButton')
const presetQuestions2 = document.querySelectorAll('.chat .choose ul li');

// 获取页面元素
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const presetQuestions = document.querySelectorAll('.preset-question');

// 初始化对话，添加欢迎消息
addMessage("您好！我是小精灵，您有什么问题需要帮助吗？", 'ai');

// 拖拽功能
let isDragging = false;
let startX, startY;
const chatContainer = document.querySelector('.chat-container');
const chatHeader = document.querySelector('.chat-header');
chatContainer.style.display = 'none'

chatHeader.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX - chatContainer.offsetLeft;
    startY = e.clientY - chatContainer.offsetTop;
});

document.addEventListener('mousemove', (e) => {
    if (isDragging) {
        const newX = e.clientX - startX;
        const newY = e.clientY - startY;
        chatContainer.style.left = newX + 'px';
        chatContainer.style.top = newY + 'px';
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

function showChatContainer() {
    chatContainer.style.display = 'block';
}
sendButton2.addEventListener('click', function () {
    showChatContainer()
})
// 发送消息
function sendMessage(inputElement) {
    const messageText = inputElement.value.trim();
    if (!messageText) return;

    showChatContainer()
    addMessage(messageText, 'user');
    inputElement.value = '';
    getAIResponse(messageText);
}

// 预设问题
presetQuestions.forEach(question => {
    question.addEventListener('click', function () {

        const messageText = this.dataset.question;
        addMessage(messageText, 'user');
        getAIResponse(messageText);
    });
});
presetQuestions2.forEach(question => {
    question.addEventListener('click', function () {
        const messageText = this.dataset.question;
        showChatContainer()
        addMessage(messageText, 'user');
        getAIResponse(messageText);
    });
});

// AI 回复函数
function getAIResponse(message) {
    let aiResponse;
    if (message === '猫咪换季感冒怎么办') {
        aiResponse = '猫咪换季感冒时，首先要给它提供温暖舒适的环境，避免再次着凉。可以适当增加它的饮水量，饮食上保证营养均衡。如果症状较轻，可以先观察几天；若症状严重，如持续高烧、咳嗽剧烈等，应及时带它去宠物医院就诊。';
    } else if (message === '第一次养猫需要注意些什么') {
        aiResponse = '第一次养猫，要提前准备好猫砂、猫粮、猫碗、猫窝等必需品。选择合适的猫粮很重要，要根据猫咪的年龄和身体状况来挑选。还要注意给猫咪提供干净的饮用水。另外，要定期带猫咪去宠物医院做体检和打疫苗，保证它的健康。同时，要给猫咪足够的陪伴和关爱，让它尽快适应新环境。';
    } else {
        aiResponse = '很抱歉，我暂时无法回答这个问题。您可以换个问题再次提问。';
    }

    setTimeout(() => {
        addMessage(aiResponse, 'ai');
    }, 1000);
}

// 添加消息到聊天窗口
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 为两个发送按钮绑定不同输入框
sendButton.addEventListener('click', () => sendMessage(userInput));
sendButton2.addEventListener('click', () => sendMessage(userInput2));

// 两个输入框的回车键
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage(userInput);
});
userInput2.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage(userInput2);
});
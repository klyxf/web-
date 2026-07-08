<template>
  <div class="home-page">
    <!-- Banner 横幅区 -->
    <section class="banner-section"></section>
     <div class="banner-content">
        <h1 class="banner-title">AI 赋能非遗扎染数字化协同平台</h1>
        <p class="banner-subtitle">草图绘制・AI 纹样生成・多人在线创作</p>
      </div>

    <!-- 核心功能入口区 -->
    <section class="function-section">
      <div class="function-cards">
        <div class="function-card" @click="$router.push('/works-square')">
          <div class="card-bg" :style="{ backgroundImage: `url(${squareImg})` }"></div>
          <div class="card-overlay">
            <h3 class="card-title">作品广场</h3>
            <div class="card-btn">
              去浏览 <el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </div>

        <div class="function-card" @click="$router.push('/knowledge-base')">
          <div class="card-bg" :style="{ backgroundImage: `url(${knowledgeImg})` }"></div>
          <div class="card-overlay">
            <h3 class="card-title">工艺知识库</h3>
            <div class="card-btn">
              去浏览 <el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </div>

        <div class="function-card" @click="$router.push('/sketch-create')">
          <div class="card-bg" :style="{ backgroundImage: `url(${createImg})` }"></div>
          <div class="card-overlay">
            <h3 class="card-title">AI 协同创作</h3>
            <div class="card-btn">
              去浏览 <el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门作品轮播区 -->
    <section class="works-section" :style="{ backgroundImage: `url(${workBgImg})` }" >
      <div class="section-header">
        <img class="decoration-line" :src="decorationImg" alt="装饰线" />
        <h2 class="section-title">热门作品</h2>
        <img class="decoration-line" :src="decorationImg" alt="装饰线" />
      </div>

      <div class="carousel-wrapper">
        <el-carousel 
          :interval="3000" 
          arrow="always" 
          height="520px"
          indicator-position="outside"
        >
          <el-carousel-item v-for="(group, index) in workGroups" :key="index">
            <div class="works-grid">
              <div 
                v-for="work in group" 
                :key="work.id" 
                class="work-item"
              >
                <img :src="work.image" :alt="work.title" />
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </section>

    <!-- 扎染文化介绍区 -->
    <section class="culture-section">
      <div class="culture-grid">
        <div class="culture-card">
          <img class="decoration-line" :src="decorationImg" alt="装饰线" />
          <h3 class="culture-title">扎染的定义与历史</h3>
          <p class="culture-text">
            扎染，又称扎缬、绞缬，是中国民间传统的染色工艺。它通过将织物部分结扎，使其在染色过程中无法着色，从而形成独特的图案。扎染的历史可以追溯到东晋时期，已有上千年的传承，尤其在云南大理、四川自贡等地发展出独特的风格和技艺。
          </p>
          <img class="culture-img" :src="culture1Img" alt="扎染文化" />
          <div class="more-link">查看更多 →</div>
        </div>

        <div class="culture-card reverse">
          <img class="decoration-line" :src="decorationImg" alt="装饰线" />
          <h3 class="culture-title">扎染的工艺流程</h3>
          <p class="culture-text">
            扎染工艺主要包括设计图案、织物扎结、浸染着色、拆线漂洗等步骤。不同的扎结手法可以创造出千变万化的纹样效果，如点扎、缝扎、夹扎等。传统扎染多使用天然植物染料，如板蓝根、栀子、茜草等，色彩自然古朴，具有独特的艺术魅力。
          </p>
          <img class="culture-img" :src="culture2Img" alt="扎染工艺" />
          <div class="more-link">查看更多 →</div>
        </div>
      </div>
    </section>

    <!-- 入驻扎染传承人展示区 -->
    <section class="inheritor-section">
      <div class="inheritor-wrapper">
        <div class="inheritor-title-area">
          <h2 class="vertical-title">入驻扎染传承人</h2>
        </div>

        <div class="accordion-area">
          <div 
            v-for="(person, index) in inheritors" 
            :key="person.id"
            class="accordion-item"
            :class="{ 
              active: activeInheritor === index,
              collapsed: activeInheritor !== index
            }"
            :style="{ 
              backgroundColor: person.color,
              width: activeInheritor === index ? 'auto' : '80px',
              flex: activeInheritor === index ? '1' : '0 0 80px'
            }"
            @click="activeInheritor = index"
          >
            <!-- 收缩态：竖排姓名 -->
            <div v-if="activeInheritor !== index" class="collapsed-name">
              {{ person.name }}
            </div>

            <!-- 展开态：完整信息 -->
            <div v-else class="expanded-content">
              <img class="person-avatar" :src="person.avatar" :alt="person.name" />
              <div class="person-info">
                <img class="decoration-line" :src="decorationImg" alt="装饰线" />
                <h3 class="person-name">{{ person.name }}</h3>
                <p class="person-bio">{{ person.bio }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 底部页脚 -->
    <footer class="page-footer">
      <img src="@/assets/footer-bg.png" alt="" class="footer-bg" />
      <div class="footer-links">
        <span>更多产品</span>
        <span>|</span>
        <span>关于我们</span>
        <span>|</span>
        <span>联系我们</span>
        <span>|</span>
        <span>其他</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowRight } from '@element-plus/icons-vue'

// 素材引入
const bannerBgImg = new URL('@/assets/images/banner-bg.png', import.meta.url).href
const squareImg = new URL('@/assets/images/square.png', import.meta.url).href
const knowledgeImg = new URL('@/assets/images/knowledge.png', import.meta.url).href
const createImg = new URL('@/assets/images/create.png', import.meta.url).href
const decorationImg = new URL('@/assets/images/decoration.png', import.meta.url).href
const workBgImg = new URL('@/assets/images/work-bg.png', import.meta.url).href
const culture1Img = new URL('@/assets/images/culture1.png', import.meta.url).href
const culture2Img = new URL('@/assets/images/culture2.png', import.meta.url).href
const person1Img = new URL('@/assets/images/person1.png', import.meta.url).href

// 热门作品数据：每组4张图，支持轮播
const workGroups = ref([
  [
    { id: 1, title: '作品1', image: new URL('@/assets/images/work1.png', import.meta.url).href },
    { id: 2, title: '作品2', image: new URL('@/assets/images/work2.png', import.meta.url).href },
    { id: 3, title: '作品3', image: new URL('@/assets/images/work3.png', import.meta.url).href },
    { id: 4, title: '作品4', image: new URL('@/assets/images/work4.png', import.meta.url).href }
  ],
  [
    { id: 5, title: '作品5', image: new URL('@/assets/images/work1.png', import.meta.url).href },
    { id: 6, title: '作品6', image: new URL('@/assets/images/work2.png', import.meta.url).href },
    { id: 7, title: '作品7', image: new URL('@/assets/images/work3.png', import.meta.url).href },
    { id: 8, title: '作品8', image: new URL('@/assets/images/work4.png', import.meta.url).href }
  ]
])

// 传承人数据
const inheritors = ref([
  {
    id: 1,
    name: '段银开',
    color: '#E0E9F2',
    avatar: person1Img,
    bio: '段银开，1975年生，白族。段银开出生于白族扎染世家，从小就潜心研究染布技艺，17岁便专业从事扎染制作工艺，能熟练掌握印花、扎花、染布、漂洗等全过程，并独创了染制各种花色的技巧，增加了扎染产品的种类，除传统的扎染产品外，她新创的产品主要有花色衣、裙、裤、头巾等，图案色彩新颖，花样品种丰富，在扎染行业中具有一定的影响力。'
  },
  {
    id: 2,
    name: '张晓平',
    color: '#6E3D3D',
    avatar: person1Img,
    bio: '张晓平，资深扎染工艺师，从事扎染技艺研究三十余年，擅长传统图案的现代化改良，作品多次在国内外展览中获奖。'
  },
  {
    id: 3,
    name: '张仕绅',
    color: '#F2DDC7',
    avatar: person1Img,
    bio: '张仕绅，国家级非物质文化遗产传承人，致力于扎染技艺的保护与传承，在扎染教育领域做出突出贡献。'
  },
  {
    id: 4,
    name: '段树坤',
    color: '#284237',
    avatar: person1Img,
    bio: '段树坤，白族扎染大师，精通各类扎染技法，作品风格古朴典雅，深受国内外收藏家喜爱。'
  },
  {
    id: 5,
    name: '李娟',
    color: '#2E344F',
    avatar: person1Img,
    bio: '李娟，新生代扎染艺术家，将现代设计理念融入传统扎染工艺，开创了扎染艺术的新风格。'
  },
  {
    id: 6,
    name: '查看更多',
    color: '#D8C2C8',
    avatar: '',
    bio: '更多传承人信息敬请期待...'
  }
])

// 当前展开的传承人（默认展开第一位）
const activeInheritor = ref(0)
</script>

<style scoped>
.home-page {
  width: 100%;
  background: #F5F8FC;
}

/* Banner 横幅区 */
.banner-section {
  width: 100%;
  height: 500px;
  background-image: url('@/assets/images/banner-bg.png');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.banner-content {
  margin-top:50px;
  text-align: center;
  color: #456495;
  z-index: 2;
}

.banner-content p{
  color:#E57E9A;
}

.banner-title {
  font-size: 48px;
  font-weight: 700;
  margin: 0 0 20px 0;
  letter-spacing: 2px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.banner-subtitle {
  font-size: 24px;
  font-weight: 400;
  margin: 0;
  letter-spacing: 4px;
  opacity: 0.95;
}

/* 核心功能入口区 */
.function-section {
  max-width: 100%;
  margin: 60px auto;
  padding: 0 40px;
}

.function-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.function-card {
  position: relative;
  height: 320px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.function-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.card-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform 0.3s ease;
}

.function-card:hover .card-bg {
  transform: scale(1.05);
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(2px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.card-title {
  font-size: 28px;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.card-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 24px;
  background: #52A4E5;
  color: #fff;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s;
}

.function-card:hover .card-btn {
  background: #4090CC;
  transform: translateX(4px);
}

/* 热门作品轮播区 */
.works-section {
  max-width: 100%;
  height:900px;
  margin: 80px auto;
  padding: 0 40px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.works-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(5px);
  z-index: 0;                 /* 放在最底层 */
}

.section-header,
.carousel-wrapper {
  position: relative;
  z-index: 1;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  margin-bottom: 40px;
}



.section-title {
  font-size: 32px;
  font-weight: 600;
  color: #333;
  margin: 50px;
}

.carousel-wrapper {
  background: transparent;
  padding: 30px 40px;
  border-radius: 8px;
  margin-top: 80px;
}

.carousel-wrapper::before {
  display: none;
}

.carousel-wrapper :deep(.el-carousel) {
  position: relative;
  z-index: 2;
}

.works-grid {
  display: grid;
  grid-template-columns: repeat(4, 272px);
  gap: 20px;
  justify-content: center;
}

.work-item {
  width: 272px;
  height: 420px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.work-item:hover {
  transform: scale(1.03);
}

.work-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

:deep(.el-carousel__arrow) {
  width: 40px;
  height: 40px;
}

:deep(.el-carousel__arrow:hover) {
  background: #456495;
}

:deep(.el-carousel__indicator.is-active button) {
  background: #456495;
}

/* 扎染文化介绍区 */
.culture-section {
  max-width: 1400px;
  margin: 80px auto;
  padding: 0 40px;
}

.culture-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
}

.culture-card {
  height:800px;
  background: #E0E9F2;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.decoration-line {
  width: 600px;
  height: 20px;
  object-fit: contain;
}

.culture-title {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 600;
  color: #456495;
  margin: 0;
}

.culture-text {
  font-size: 15px;
  line-height: 1.8;
  color: #456495;
  margin: 20px;
  text-align: justify;
}

.culture-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
  margin-top: 8px;
}

.more-link {
  margin-top: 10px;
  align-self: flex-end;
  padding: 8px;
  color: #fff;
  background-color: #F2A1B7;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: color 0.3s;
  transition: transform 0.3s ease;
}

.more-link:hover {
  transform: scale(1.03);
}

/* 入驻扎染传承人展示区 */
.inheritor-section {
  max-width: 1400px;
  margin: 80px auto 60px;
  padding: 0 40px;
}

.inheritor-wrapper {
  display: flex;
  gap: 20px;
  height: 700px;
}

.inheritor-title-area {
  width: 150px;
  background: linear-gradient(135deg, #7399C2 0%, #94B8D9 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.vertical-title {
  writing-mode: vertical-rl;
  text-orientation: upright;
  font-size: 24px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 8px;
  margin: 0;
}

.accordion-area {
  flex: 1;
  display: flex;
  gap: 0;
  border-radius: 8px;
  overflow: hidden;
}

.accordion-item {
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.accordion-item:hover {
  filter: brightness(1.05);
}

/* 收缩态：竖排姓名 */
.collapsed-name {
  writing-mode: vertical-rl;
  text-orientation: upright;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 6px;
  height: 100%;
  width:100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

/* 展开态：完整信息 */
.expanded-content {
  padding: 40px;
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
  height: 100%;
  animation: fadeIn 0.3s ease;
  overflow-y: auto;
}



@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.person-avatar {
  width: 200px;
  height: 280px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
}

.person-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
}

.decoration-line {
  display: block;       
  width: 200px;         /* 控制长度，可以换成 100% 或具体像素 */
  height: 40px;          /* 控制线条粗细，根据需要调整 */
  margin-top: 16px;     
  object-fit: contain;  
}
.person-name {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.person-bio {
  font-size: 15px;
  line-height: 1.8;
  color: #fff;
  margin: 20px;
  text-align: justify;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

/* ==================== 底部页脚 ==================== */
.page-footer {
  position: relative;
  width: 100%;
  margin-top: 300px;
  overflow: hidden;
}

.footer-bg {
  width: 100%;
  height: 100%;
  display: block;
}

.footer-links {
  position: absolute;
  bottom: 150px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 16px;
  color: #606266;
  z-index: 1;
}

.footer-links span {
  cursor: pointer;
  transition: color 0.3s;
}

.footer-links span:not(:nth-child(2n)):hover {
  color: #52a4e5;
}

.divider {
  opacity: 0.6;
  cursor: default !important;
}
</style>
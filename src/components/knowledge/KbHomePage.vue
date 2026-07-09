<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="kb-home">
    <!-- 1. 头部 Banner -->
    <section class="kb-banner">
      <div class="banner-mask"></div>
      <h1 class="banner-title">知识库</h1>
    </section>

    <!-- 2. 主内容区 -->
    <section class="kb-main">
      <div class="kb-layout">
        <!-- 左列:分类菜单 -->
        <aside class="kb-sidebar">
          <div
            v-for="cat in categories"
            :key="cat.id"
            class="cat-item"
            :class="{ active: selectedCategory === cat.id }"
            @click="handleCategoryClick(cat)"
          >
            {{ cat.name }}
          </div>
          <!-- 角色专属入口 -->
          <div class="cat-item role-entry" @click="handleRoleEntryClick">
            {{ roleEntryText }}
          </div>
        </aside>

        <!-- 中列:Tab + 卡片 -->
        <div class="kb-content" v-loading="cardLoading">
          <div class="kb-tabs">
            <div
              v-for="tab in tabs"
              :key="tab.id"
              class="tab-item"
              :class="{ active: selectedTab === tab.id }"
              @click="handleTabClick(tab)"
            >
              {{ tab.name }}
            </div>
          </div>

          <div class="kb-cards">
            <template v-if="cardList.length">
              <div
                v-for="card in cardList"
                :key="card.id"
                class="kb-card"
                @click="handleCardClick(card)"
              >
                <div class="card-cover">
                  <img :src="card.cover" :alt="card.title" />
                </div>
                <div class="card-info">
                  <span class="card-title" :title="card.title">{{ card.title }}</span>
                  <div class="card-actions">
                    <button class="card-btn" @click.stop="handleCardClick(card)">查看详情</button>
                    <button
                      class="card-btn"
                      :class="{ 'is-fav': isFavorite(card.id) }"
                      @click.stop="toggleFavorite(card.id)"
                    >
                      {{ isFavorite(card.id) ? '已收藏' : '收藏' }}
                    </button>
                  </div>
                </div>
              </div>
            </template>
            <el-empty v-else description="暂无相关知识条目" />
          </div>
        </div>

        <!-- 右列:投稿入口 + 侧边面板 -->
        <aside class="kb-right">
          <!-- 投稿入口 -->
          <div class="contribute-box">
            <button class="contribute-btn" @click="handleContribute">{{ contributeBtnText }}</button>
            <p class="contribute-tip">{{ contributeTipText }}</p>
            <!-- 仅 visitor/designer 显示"我的申请与投稿"链接 -->
            <a v-if="userRole !== 'inheritor'" class="my-apps-link" @click="handleEnterApplications">我的申请与投稿</a>
          </div>

          <!-- 侧边面板 -->
          <div class="side-panel" v-loading="sidebarLoading">
            <h3 class="side-title">{{ sidebarTitle }}</h3>
            <div class="side-list">
              <div
                v-for="item in sidebarList"
                :key="item.id"
                class="side-item"
                @click="handleSideItemClick(item)"
              >
                <div class="side-cover">
                  <img :src="item.cover" :alt="item.name" />
                </div>
                <div class="side-status">
                  <!-- 已驳回态:红色单标签 -->
                  <div v-if="item.status && item.status.rejected" class="status-rejected">
                    <span class="dot rejected-dot"></span>
                    <span class="label rejected-label">已驳回</span>
                  </div>
                  <!-- 正常态:三步流程 -->
                  <template v-else>
                    <template v-for="(step, idx) in statusSteps" :key="step.key">
                      <div
                        class="status-step"
                        :class="{ active: getCurrentStep(item.status) >= idx }"
                      >
                        <span class="dot"></span>
                        <span class="label">{{ step.label }}</span>
                      </div>
                      <span
                        v-if="idx < statusSteps.length - 1"
                        class="status-line"
                        :class="{ active: getCurrentStep(item.status) > idx }"
                      ></span>
                    </template>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- 3. 底部页脚 -->
    <footer class="kb-footer">
      <p class="footer-text">© 2025 扎染设计平台 - 知识库</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import {
  fetchKbCategories,
  fetchKbTabs,
  fetchKbCardList,
  fetchMyContributions,
  fetchPendingReviews
} from './kb-mock-data'

const props = defineProps({
  userRole: { type: String, default: 'visitor' },
  homeRefreshKey: { type: Number, default: 0 }
})

const emit = defineEmits(['enter-detail', 'enter-contribute', 'enter-workbench', 'enter-applications', 'enter-role-apply'])

const categories = ref([])
const tabs = ref([])
const cardList = ref([])
const sidebarList = ref([])
const selectedCategory = ref('all')
const selectedTab = ref('latest')
const cardLoading = ref(false)
const sidebarLoading = ref(false)
const favoriteMap = ref({})

const statusSteps = [
  { key: 'pending', label: '待审核' },
  { key: 'firstPassed', label: '已初审' },
  { key: 'finalPassed', label: '已终审' }
]

const sidebarTitle = computed(() =>
  props.userRole === 'inheritor' ? '待审核的知识条目' : '我提交的知识贡献'
)

const isFavorite = (id) => !!favoriteMap.value[id]

const toggleFavorite = (id) => {
  favoriteMap.value = { ...favoriteMap.value, [id]: !favoriteMap.value[id] }
}

const getCurrentStep = (status) => {
  if (!status) return 0
  if (status.finalPassed) return 2
  if (status.firstPassed) return 1
  return 0
}

const loadCards = async (category) => {
  cardLoading.value = true
  try {
    cardList.value = await fetchKbCardList(category)
  } finally {
    cardLoading.value = false
  }
}

const loadSidebar = async () => {
  sidebarLoading.value = true
  try {
    sidebarList.value =
      props.userRole === 'inheritor'
        ? await fetchPendingReviews()
        : await fetchMyContributions()
  } finally {
    sidebarLoading.value = false
  }
}

const handleCategoryClick = (cat) => {
  if (selectedCategory.value === cat.id) return
  selectedCategory.value = cat.id
  loadCards(cat.id)
}

const handleTabClick = (tab) => {
  selectedTab.value = tab.id
}

const handleCardClick = (card) => {
  emit('enter-detail', card.id, 'browse')
}

const handleSideItemClick = (item) => {
  const mode = props.userRole === 'inheritor' ? 'review' : 'browse'
  emit('enter-detail', item.id, mode)
}

const handleContribute = () => {
  emit('enter-contribute')
}

const roleEntryText = computed(() => {
  if (props.userRole === 'visitor') return '申请成为设计师'
  if (props.userRole === 'designer') return '设计师实名认证'
  return '审核工作台'
})

const contributeBtnText = computed(() => props.userRole === 'inheritor' ? '新增工艺知识' : '提交知识贡献')
const contributeTipText = computed(() => props.userRole === 'inheritor' ? '我要上传' : '我要投稿')

const handleRoleEntryClick = () => {
  if (props.userRole === 'visitor') {
    emit('enter-role-apply', 'visitor-to-designer')
  } else if (props.userRole === 'designer') {
    emit('enter-role-apply', 'designer-to-inheritor')
  } else {
    emit('enter-workbench')
  }
}

const handleEnterApplications = () => {
  emit('enter-applications')
}

watch(
  () => props.userRole,
  () => loadSidebar()
)

watch(
  () => props.homeRefreshKey,
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      loadSidebar()
    }
  }
)

onMounted(() => {
  Promise.all([fetchKbCategories(), fetchKbTabs(), fetchKbCardList()]).then(
    ([cats, ts, cards]) => {
      categories.value = cats
      tabs.value = ts
      cardList.value = cards
    }
  )
  loadSidebar()
})
</script>

<style scoped>
.kb-home {
  width: 100%;
  box-sizing: border-box;
  font-family: 'Microsoft YaHei', sans-serif;
}

/* ============ Banner ============ */
.kb-banner {
  position: relative;
  width: 100%;
  height: 393px;
  border-radius: 8px;
  overflow: hidden;
  background: linear-gradient(135deg, #4a7bab, #7399c2);
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-mask {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 40%,
    rgba(0, 0, 0, 0.25) 100%
  );
  pointer-events: none;
}

.banner-title {
  position: relative;
  z-index: 1;
  font-size: 40px;
  color: #fff;
  font-weight: 700;
  letter-spacing: 8px;
  margin: 0;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
}

/* ============ 主内容区 ============ */
.kb-main {
  max-width: 1164px;
  margin: 30px auto 0;
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-sizing: border-box;
}

.kb-layout {
  display: flex;
  align-items: flex-start;
  gap: 0;
}

/* ============ 左列 ============ */
.kb-sidebar {
  width: 182px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cat-item {
  width: 182px;
  height: 49px;
  line-height: 49px;
  text-align: center;
  border-radius: 8px;
  background: #f9f9f9;
  border: 1px solid #ededed;
  color: #333;
  font-size: 15px;
  cursor: pointer;
  box-sizing: border-box;
  transition: all 0.2s;
  user-select: none;
}

.cat-item:hover {
  background: #f0f0f0;
}

.cat-item.active {
  background: #456495;
  color: #fff;
  border-color: #456495;
}

/* ============ 中列 ============ */
.kb-content {
  flex: 1;
  min-width: 0;
  padding: 0 20px;
}

.kb-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.tab-item {
  width: 93px;
  height: 41px;
  line-height: 41px;
  text-align: center;
  border-radius: 8px;
  background: #f9f9f9;
  border: 1px solid #ededed;
  color: #333;
  font-size: 15px;
  cursor: pointer;
  box-sizing: border-box;
  transition: all 0.2s;
  user-select: none;
}

.tab-item:hover {
  background: #f0f0f0;
}

.tab-item.active {
  background: #456495;
  color: #fff;
  border-color: #456495;
}

.kb-cards {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.kb-card {
  width: 100%;
  border-radius: 8px;
  border: 1px solid #ededed;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
  transition: box-shadow 0.25s, transform 0.25s;
}

.kb-card:hover {
  box-shadow: 0 6px 18px rgba(69, 100, 149, 0.15);
  transform: translateY(-2px);
}

.card-cover {
  width: 100%;
  height: 335px;
  overflow: hidden;
}

.card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-info {
  height: 60px;
  padding: 0 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
}

.card-title {
  font-size: 20px;
  color: #333;
  font-family: 'Microsoft YaHei', sans-serif;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
  margin-right: 12px;
}

.card-actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.card-btn {
  width: 81px;
  height: 30px;
  border-radius: 4px;
  border: 1px solid #1b71b6;
  background: #fff;
  color: #1b71b6;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  padding: 0;
  transition: all 0.2s;
}

.card-btn:hover {
  background: #1b71b6;
  color: #fff;
}

.card-btn.is-fav {
  background: #1b71b6;
  color: #fff;
}

/* ============ 右列 ============ */
.kb-right {
  width: 279px;
  flex-shrink: 0;
}

.contribute-box {
  width: 279px;
  height: 207px;
  border-radius: 8px;
  border: 1px solid #ededed;
  background: rgba(255, 255, 255, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  box-sizing: border-box;
}

.contribute-btn {
  width: 160px;
  height: 48px;
  border: none;
  border-radius: 8px;
  background: #1b71b6;
  color: #fff;
  font-size: 18px;
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 2px;
  transition: opacity 0.2s;
}

.contribute-btn:hover {
  opacity: 0.9;
}

.contribute-tip {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.side-panel {
  width: 279px;
  margin-top: 24px;
  border-radius: 8px;
  background: rgba(173, 216, 255, 0.2);
  padding: 14px 0 18px;
  box-sizing: border-box;
  min-height: 703px;
}

.side-title {
  margin: 0 0 14px;
  padding: 0 10px;
  font-size: 16px;
  font-weight: 700;
  color: #1b71b6;
  text-align: center;
}

.side-list {
  display: flex;
  flex-direction: column;
}

.side-item {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: background 0.2s;
}

.side-item:hover {
  background: rgba(69, 100, 149, 0.08);
}

.status-rejected {
  display: flex;
  align-items: center;
  gap: 3px;
}

.rejected-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #b94d4d;
}

.rejected-label {
  font-size: 10px;
  color: #b94d4d;
  white-space: nowrap;
}

.side-cover {
  width: 279px;
  height: 140px;
  overflow: hidden;
}

.side-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.side-status {
  width: 279px;
  height: 24px;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 0 10px;
  box-sizing: border-box;
}

.status-step {
  display: flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}

.status-step .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #999;
  transition: background 0.2s;
}

.status-step .label {
  font-size: 10px;
  color: #999;
  white-space: nowrap;
}

.status-step.active .dot {
  background: #456495;
}

.status-step.active .label {
  color: #456495;
}

.status-line {
  flex: 1;
  height: 1px;
  background: #ddd;
  margin: 0 4px;
  transition: background 0.2s;
}

.status-line.active {
  background: #456495;
}

/* ============ 页脚 ============ */
.kb-footer {
  width: 100%;
  height: 273px;
  margin-top: 30px;
  background: #fffdfa;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.footer-text {
  margin: 0;
  font-size: 14px;
  color: #999;
  letter-spacing: 1px;
}

.my-apps-link {
  margin-top: 8px;
  font-size: 13px;
  color: #1b71b6;
  cursor: pointer;
  text-decoration: underline;
}

.my-apps-link:hover {
  opacity: 0.8;
}

.role-entry {
  margin-top: 10px;
}
</style>

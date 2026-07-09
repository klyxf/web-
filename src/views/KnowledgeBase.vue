<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="knowledge-page">
    <KbHomePage
      v-if="currentView === 'home'"
      :user-role="userRole"
      :home-refresh-key="homeRefreshKey"
      @enter-detail="handleEnterDetail"
      @enter-contribute="handleEnterContribute"
      @enter-workbench="handleEnterWorkbench"
      @enter-applications="handleEnterApplications"
      @enter-role-apply="handleEnterRoleApply"
    />
    <KbDetailPage
      v-else-if="currentView === 'detail'"
      :detail-id="currentDetailId"
      :mode="detailMode"
      @back="handleBack"
      @approve="handleApprove"
      @reject="handleReject"
    />
    <KbContributePage
      v-else-if="currentView === 'contribute'"
      @back="handleBack"
      @submit="handleSubmit"
      @cancel="handleBack"
    />
    <KbReviewWorkbench
      v-else-if="currentView === 'workbench'"
      @back="handleBack"
      @enter-detail="handleEnterDetail"
    />
    <KbMyApplications
      v-else-if="currentView === 'applications'"
      @back="handleBack"
    />
    <KbRoleApplyPage
      v-else-if="currentView === 'role-apply'"
      :apply-mode="applyMode"
      @back="handleBack"
      @cancel="handleBack"
      @submit="handleRoleApplySubmit"
    />
    <!-- 开发期临时切换按钮,后端接口就绪后删除 KbDevSwitcher 组件及此引用 -->
    <KbDevSwitcher
      :current-view="currentView"
      :user-role="userRole"
      @jump="handleJump"
      @switch-role="handleSwitchRole"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import KbHomePage from '../components/knowledge/KbHomePage.vue'
import KbDetailPage from '../components/knowledge/KbDetailPage.vue'
import KbContributePage from '../components/knowledge/KbContributePage.vue'
import KbReviewWorkbench from '../components/knowledge/KbReviewWorkbench.vue'
import KbMyApplications from '../components/knowledge/KbMyApplications.vue'
import KbRoleApplyPage from '../components/knowledge/KbRoleApplyPage.vue'
import KbDevSwitcher from '../components/knowledge/KbDevSwitcher.vue'

// 知识库容器状态:管理子视图切换(不新增路由,内部状态控制)
const currentView = ref('home') // 'home' | 'detail' | 'contribute' | 'workbench' | 'applications' | 'role-apply'
const currentDetailId = ref('') // 当前详情页对应的知识条目 ID
const detailMode = ref('browse') // 'browse' | 'review' 详情页模式
const userRole = ref('visitor') // 'visitor' | 'designer' | 'inheritor' 三角色
const applyMode = ref('visitor-to-designer') // 'visitor-to-designer' | 'designer-to-inheritor' 角色升级申请模式
const homeRefreshKey = ref(0) // 主页列表刷新触发器,审核/投稿/申请完成后递增

function scrollToTop() {
  window.scrollTo(0, 0)
}

// 主页 → 详情页
// mode 由进入路径决定:中列卡片 = 'browse';传承人右侧栏待审核条目 = 'review';工作台查看详情 = 'review'
function handleEnterDetail(id, mode = 'browse') {
  currentDetailId.value = id
  detailMode.value = mode
  currentView.value = 'detail'
  scrollToTop()
}

// 主页 → 投稿页
function handleEnterContribute() {
  currentView.value = 'contribute'
  scrollToTop()
}

// 主页 → 审核工作台(传承人)
function handleEnterWorkbench() {
  currentView.value = 'workbench'
  scrollToTop()
}

// 主页 → 我的申请与投稿(游客/设计师)
function handleEnterApplications() {
  currentView.value = 'applications'
  scrollToTop()
}

// 主页 → 角色升级申请页
function handleEnterRoleApply(mode) {
  applyMode.value = mode
  currentView.value = 'role-apply'
  scrollToTop()
}

// 返回主页
function handleBack() {
  currentView.value = 'home'
  scrollToTop()
}

// 详情页审核通过后(详情页已调用接口,这里递增 refreshKey 触发主页列表刷新,再返回主页)
function handleApprove() {
  homeRefreshKey.value++
  currentView.value = 'home'
  scrollToTop()
}

// 详情页审核驳回后(详情页已调用接口,这里递增 refreshKey 触发主页列表刷新,再返回主页)
function handleReject() {
  homeRefreshKey.value++
  currentView.value = 'home'
  scrollToTop()
}

// 投稿页提交成功后(投稿页已调用接口,这里递增 refreshKey 触发主页列表刷新,再返回主页)
function handleSubmit() {
  homeRefreshKey.value++
  currentView.value = 'home'
  scrollToTop()
}

// 角色升级申请页提交成功后(申请页已调用接口,这里递增 refreshKey 触发主页列表刷新,再返回主页)
function handleRoleApplySubmit() {
  homeRefreshKey.value++
  currentView.value = 'home'
  scrollToTop()
}

// 开发期切换按钮:跳转视图
function handleJump(view) {
  currentView.value = view
  scrollToTop()
}

// 开发期切换按钮:切换角色
function handleSwitchRole(role) {
  userRole.value = role
  // 切换角色时若当前不在主页,则回到主页
  if (currentView.value !== 'home') {
    currentView.value = 'home'
    scrollToTop()
  }
}
</script>

<style scoped>
.knowledge-page {
  width: 100%;
}
</style>

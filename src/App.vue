<template>
  <div class="app-container">
    <!-- 顶部导航栏：完全匹配交互稿结构 -->
    <header class="top-header">
      <div class="header-logo">扎染设计平台</div>
      <el-input
        class="search-input"
        placeholder="搜索框，可以搜索知识条目和作品"
        :prefix-icon="Search"
        clearable
      ></el-input>
      <el-menu
        class="nav-menu"
        mode="horizontal"
        v-model="activeNav"
        :router="true"
        text-color="#ffffff"
        active-text-color="#e6f0ff"
      >
        <el-menu-item index="/home">首页</el-menu-item>
        <el-menu-item index="/works-square">作品广场</el-menu-item>
        <el-menu-item index="/knowledge-base">知识库</el-menu-item>
        <el-menu-item index="/sketch-create">草图创作</el-menu-item>
      </el-menu>
      <!-- 右侧用户区域 -->
      <div class="user-area">
        <!-- 未登录状态 -->
        <el-button 
          v-if="userRole === 'notLogin'" 
          type="primary" 
          class="login-btn"
          @click="$router.push('/login')"
        >
          登录 / 注册
        </el-button>
        <!-- 已登录状态：头像 + 快捷框 -->
        <div 
          v-else 
          class="avatar-wrapper"
          @mouseenter="showQuickMenu = true"
          @mouseleave="handleMouseLeave"
        >
          <el-avatar 
            class="avatar" 
            :size="40" 
            :src="userInfo.avatar || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
          ></el-avatar>
          <!-- 头像右侧角色标签 -->
          <div class="role-tag" v-if="userRole === 'designer-pending'">审核中</div>
          <div class="role-tag verified" v-if="userRole === 'designer-verified'">已实名</div>
          <div class="role-tag inheritor" v-if="userRole === 'inheritor'">设计传承人</div>
          <!-- 个人信息快捷框 -->
          <transition name="fade">
            <div 
              v-show="showQuickMenu" 
              class="quick-menu"
              @mouseenter="clearHideTimer"
              @mouseleave="handleMouseLeave"
            >
              <!-- 头部信息 -->
              <div class="menu-header">
                <el-avatar 
                  :size="50" 
                  :src="userInfo.avatar || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
                ></el-avatar>
                <div class="user-info">
                  <div class="username">{{ userInfo.name }}</div>
                  <div class="phone">{{ userInfo.phone }}</div>
                  <div class="role-tag verified" v-if="userRole === 'designer-verified'">已实名</div>
                  <div class="role-tag inheritor" v-if="userRole === 'inheritor'">设计传承人</div>
                </div>
              </div>
              <!-- 菜单项 -->
              <div class="menu-list">
                <div class="menu-item" @click="navigate('/personal-info?activeMenu=modify-info')">
                  <el-icon><Setting /></el-icon>
                  <span>设置</span>
                </div>
                <!-- 普通游客：申请设计师 -->
                <div 
                  v-if="userRole === 'visitor'" 
                  class="menu-item" 
                  @click="navigate('/personal-info?activeMenu=apply')"
                >
                  <el-icon><Edit /></el-icon>
                  <span>申请设计师</span>
                </div>
                <!-- 未实名设计师：去实名认证 -->
                <div 
                  v-if="userRole === 'designer-pending'" 
                  class="menu-item" 
                  @click="navigate('/personal-info?activeMenu=verify')"
                >
                  <el-icon><DocumentChecked /></el-icon>
                  <span>去实名认证</span>
                </div>
                <!-- 已实名设计师：作品管理 -->
                <div 
                  v-if="userRole === 'designer-verified'" 
                  class="menu-item" 
                  @click="navigate('/personal-info?activeMenu=works-manage')"
                >
                  <el-icon><Document /></el-icon>
                  <span>作品管理</span>
                </div>
                <!-- 传承人：传承人管理 -->
                <div 
                  v-if="userRole === 'inheritor'" 
                  class="menu-item" 
                  @click="navigate('/personal-info?activeMenu=inheritor-manage')"
                >
                  <el-icon><User /></el-icon>
                  <span>传承人管理</span>
                </div>
                <div class="menu-item" @click="navigate('/personal-info?activeMenu=notification')">
                  <el-icon><Bell /></el-icon>
                  <span>消息通知</span>
                </div>
                <div class="menu-item" @click="navigate('/personal-info?activeMenu=my-works')">
                  <el-icon><PictureFilled /></el-icon>
                  <span>我的作品</span>
                </div>
                <!-- 传承人：审核管理 -->
                <div 
                  v-if="userRole === 'inheritor'" 
                  class="menu-item" 
                  @click="navigate('/personal-info?activeMenu=audit-manage')"
                >
                  <el-icon><CircleCheck /></el-icon>
                  <span>审核管理</span>
                </div>
                <!-- 非传承人：AI生成历史 -->
                <div 
                  v-if="userRole !== 'inheritor'" 
                  class="menu-item" 
                  @click="navigate('/personal-info?activeMenu=ai-history')"
                >
                  <el-icon><MagicStick /></el-icon>
                  <span>AI生成历史</span>
                </div>
                <div class="menu-item" @click="navigate('/personal-info?activeMenu=message')">
                  <el-icon><ChatDotRound /></el-icon>
                  <span>消息</span>
                </div>
                <div class="menu-item logout" @click="handleLogout">
                  <el-icon><SwitchButton /></el-icon>
                  <span>退出</span>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </header>
    <!-- 页面内容出口 -->
    <main class="page-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  Search, Setting, Edit, DocumentChecked, Document, User, 
  Bell, PictureFilled, CircleCheck, MagicStick, ChatDotRound, SwitchButton 
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
const route = useRoute()
const router = useRouter()
const activeNav = ref('/home')
const showQuickMenu = ref(false)
// 用户角色：notLogin / visitor / designer-pending / designer-verified / inheritor
const userRole = ref('notLogin')
const userInfo = ref({
  name: '用户名',
  phone: '138****8888',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
})
let hideTimer = null
// 从 localStorage 加载用户状态
const loadUserState = () => {
  const storedRole = localStorage.getItem('userRole')
  const storedUserInfo = localStorage.getItem('userInfo')
  
  if (storedRole) {
    userRole.value = storedRole
  } else {
    userRole.value = 'notLogin'
  }
  
  if (storedUserInfo) {
    try {
      const parsed = JSON.parse(storedUserInfo)
      userInfo.value = {
        ...userInfo.value,
        ...parsed
      }
    } catch (e) {
      console.error('解析用户信息失败', e)
    }
  }
}
// 初始化
onMounted(() => {
  activeNav.value = route.path
  loadUserState()
  
  // 监听 storage 事件（跨标签页同步）
  window.addEventListener('storage', loadUserState)
})
// 监听路由变化
watch(() => route.path, (newPath) => {
  activeNav.value = newPath
  loadUserState()
})
// 清除隐藏定时器
const clearHideTimer = () => {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
}
// 鼠标移出延迟隐藏快捷框
const handleMouseLeave = () => {
  clearHideTimer()
  hideTimer = setTimeout(() => {
    showQuickMenu.value = false
  }, 300) // 延迟300毫秒隐藏，给用户足够时间移动鼠标
}
// 快捷框菜单项点击跳转
const navigate = (path) => {
  showQuickMenu.value = false
  clearHideTimer()
  router.push(path)
}
// 退出登录
const handleLogout = () => {
  localStorage.removeItem('userRole')
  localStorage.removeItem('userInfo')
  localStorage.removeItem('token')
  ElMessage.success('已退出登录')
  userRole.value = 'notLogin'
  showQuickMenu.value = false
  clearHideTimer()
  router.push('/home')
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #F5F8FC;
}
.top-header {
  background: linear-gradient(90deg, #7399C2 0%, #94B8D9 100%);
  display: flex;
  align-items: center;
  padding: 0 40px;
  gap: 30px;
  height: 64px;
  box-shadow: 0 2px 8px rgba(74, 123, 171, 0.15);
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-logo {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 2px;
  min-width: 140px;
}
.search-input {
  width: 35%;
}
.nav-menu {
  flex: 1;
  border: none;
  background: transparent;
  display: flex;
  justify-content: center;
  gap: 10px;
}
:deep(.el-menu--horizontal > .el-menu-item) {
  border-bottom: none;
  height: 64px;
  line-height: 64px;
  font-size: 15px;
  background: transparent;
}
:deep(.el-menu--horizontal > .el-menu-item:hover) {
  background: rgba(255, 255, 255, 0.1);
}
:deep(.el-menu--horizontal > .el-menu-item.is-active) {
  border-bottom: 3px solid #fff;
  color: #fff;
  font-weight: 500;
  background: transparent;
}
.user-area {
  display: flex;
  align-items: center;
  position: relative;
}
.login-btn {
  background: #52A4E5;
  border: none;
  font-size: 14px;
  padding: 10px 24px;
  border-radius: 8px;
}
.login-btn:hover {
  opacity: 0.9;
}
.avatar-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  position: relative;
}
.avatar {
  border: 2px solid rgba(255, 255, 255, 0.6);
  transition: all 0.3s;
}
.avatar:hover {
  transform: scale(1.05);
  border-color: #fff;
}
.role-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: #FFA726;
  color: #fff;
  white-space: nowrap;
}
.role-tag.verified {
  background: #52A4E5;
}
.role-tag.inheritor {
  background: #E91E63;
}
/* 快捷框样式 */
.quick-menu {
  position: absolute;
  top: 55px;
  right: 0;
  width: 240px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 200;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.menu-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  background: linear-gradient(135deg, #7399C2 0%, #94B8D9 100%);
  color: #fff;
}
.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.username {
  font-size: 16px;
  font-weight: 600;
}
.phone {
  font-size: 12px;
  opacity: 0.9;
}
.menu-header .role-tag {
  margin-top: 4px;
  align-self: flex-start;
}
.menu-list {
  padding: 8px 0;
}
.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  cursor: pointer;
  transition: background 0.2s;
  font-size: 14px;
  color: #333;
}
.menu-item:hover {
  background: #F5F8FC;
}
.menu-item.logout {
  color: #F56C6C;
  border-top: 1px solid #eee;
  margin-top: 4px;
}
.menu-item.logout:hover {
  background: #FEF0F0;
}
.menu-item .el-icon {
  font-size: 18px;
}
.page-content {
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
}
</style>
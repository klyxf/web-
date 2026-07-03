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
      <el-avatar 
        class="avatar" 
        :size="40" 
        src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
        @click="$router.push('/personal-info')"
      ></el-avatar>
    </header>

    <!-- 页面内容出口 -->
    <main class="page-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeNav = ref('/home')

// 路由切换时自动高亮对应导航
onMounted(() => {
  activeNav.value = route.path
})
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
}
:deep(.el-menu--horizontal > .el-menu-item.is-active) {
  border-bottom: 3px solid #fff;
  color: #fff;
  font-weight: 500;
}
.avatar {
  cursor: pointer;
  border: 2px solid rgba(255,255,255,0.6);
  transition: all 0.3s;
}
.avatar:hover {
  transform: scale(1.05);
}
.page-content {
  flex: 1;
  padding: 24px 40px;
  box-sizing: border-box;
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
}
</style>
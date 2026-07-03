<template>
  <div class="app-container">
    <!-- 顶部导航栏（完全匹配图2结构：搜索框 + 导航菜单 + 头像） -->
    <header class="top-header">
      <el-input
        class="search-input"
        placeholder="搜索框，可以搜索知识条目和作品"
        prefix-icon="Search"
      ></el-input>
      <el-menu
        class="nav-menu"
        mode="horizontal"
        v-model="activeNav"
        :router="true"
      >
        <el-menu-item index="/home">首页</el-menu-item>
        <el-menu-item index="/works-square">作品广场</el-menu-item>
        <el-menu-item index="/knowledge-base">知识库</el-menu-item>
        <el-menu-item index="/sketch-create">草图创作</el-menu-item>
      </el-menu>
      <!-- 头像跳个人信息页 -->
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
import { ref } from 'vue'
// 绑定当前激活的导航项
const activeNav = ref('/home')
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.top-header {
  background: #94b8d9; /* 扎染主题浅蓝色调 */
  display: flex;
  align-items: center;
  padding: 0 40px;
  gap: 30px;
  height: 60px;
}
.search-input {
  width: 45%;
}
.nav-menu {
  flex: 1;
  border: none;
  background: transparent;
}
.avatar {
  cursor: pointer;
}
.page-content {
  flex: 1;
  padding: 20px 40px;
}
</style>
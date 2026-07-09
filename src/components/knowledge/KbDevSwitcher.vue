<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<!-- TODO: 后端接口就绪后删除此文件 -->
<template>
  <div class="kb-dev-switcher">
    <div class="dev-title">开发切换(临时)</div>
    <button class="dev-btn" :class="{ active: currentView === 'home' }" @click="jumpView('home')">主页</button>
    <button class="dev-btn" :class="{ active: currentView === 'detail' }" @click="jumpView('detail')">详情</button>
    <button class="dev-btn" :class="{ active: currentView === 'contribute' }" @click="jumpView('contribute')">投稿</button>
    <div class="dev-separator"></div>
    <button class="dev-btn" :class="{ active: userRole === 'visitor' }" @click="switchRole('visitor')">游客</button>
    <button class="dev-btn" :class="{ active: userRole === 'designer' }" @click="switchRole('designer')">设计师</button>
    <button class="dev-btn" :class="{ active: userRole === 'inheritor' }" @click="switchRole('inheritor')">设计传承人</button>
  </div>
</template>

<script setup>
// 开发期临时组件:用于模拟角色/场景切换,后端接口就绪后删除
defineProps({
  currentView: { type: String, default: 'home' },
  userRole: { type: String, default: 'visitor' }
})

const emit = defineEmits(['jump', 'switch-role'])

function jumpView(view) {
  emit('jump', view)
}

function switchRole(role) {
  emit('switch-role', role)
}
</script>

<style scoped>
.kb-dev-switcher {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  background: rgba(0, 0, 0, 0.75);
  border-radius: 8px;
  font-size: 12px;
  color: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
.dev-title {
  font-size: 11px;
  opacity: 0.7;
  margin-bottom: 4px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 4px;
}
.dev-btn {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  white-space: nowrap;
  transition: background 0.2s;
}
.dev-btn:hover {
  background: rgba(255, 255, 255, 0.35);
}
.dev-btn.active {
  background: #1b71b6;
  border-color: #1b71b6;
}
.dev-separator {
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
  margin: 4px 0;
}
</style>

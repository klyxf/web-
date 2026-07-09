import { createRouter, createWebHistory } from 'vue-router'
// 引入6个板块页面
import Login from '../views/Login.vue'
import Home from '../views/Home.vue'
import PersonalInfo from '../views/PersonalInfo.vue'
import WorksSquare from '../views/WorksSquare.vue'
import WorksDetail from '../views/WorksDetail.vue'
import KnowledgeBase from '../views/KnowledgeBase.vue'
import SketchCreate from '../views/SketchCreate.vue'

const routes = [
  { path: '/', redirect: '/home' },
  { path: '/login', component: Login, meta: { title: '登录' } },
  { path: '/home', component: Home, meta: { title: '首页' } },
  { path: '/personal-info', component: PersonalInfo, meta: { title: '个人信息' } },
  { path: '/works-square', component: WorksSquare, meta: { title: '作品广场' } },
  { path: '/works-detail/:id', component: WorksDetail, meta: { title: '作品详情' } },
  { path: '/knowledge-base', component: KnowledgeBase, meta: { title: '知识库' } },
  { path: '/sketch-create', component: SketchCreate, meta: { title: '草图创作' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 简单路由守卫：未登录强制跳登录（后续可让组员细化登录态逻辑）
router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('tieDyeLogin')
  if (to.path !== '/login' && !isLogin) next('/login')
  else next()
})

export default router

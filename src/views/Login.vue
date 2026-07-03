<template>
  <div class="login-page">
    <div class="login-wrapper">
      <!-- 左侧品牌视觉区 -->
      <div class="login-left">
        <div class="brand-title">扎染图案生成与协同设计系统</div>
        <div class="brand-subtitle">传统工艺 · 数字创新 · 协同创作</div>
        <div class="pattern-decor"></div>
      </div>

      <!-- 右侧登录表单区 -->
      <div class="login-right">
        <h3 class="form-title">账号登录</h3>
        <!-- 以下为表单占位，由负责组员完善校验与接口逻辑 -->
        <el-form class="login-form" label-width="0">
          <el-form-item>
            <el-input placeholder="请输入手机号/邮箱" size="large" />
          </el-form-item>
          <el-form-item>
            <el-input placeholder="请输入密码" type="password" size="large" show-password />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="large" class="login-btn" @click="handleLogin">登 录</el-button>
          </el-form-item>
          <div class="form-footer">
            <span>忘记密码？</span>
            <span>注册新账号</span>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

// 模拟登录，后续替换为真实接口
const handleLogin = () => {
  localStorage.setItem('tieDyeLogin', 'true')
  router.push('/home')
}
</script>

<style scoped>
.login-page {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #e8f0f8 0%, #c9dcef 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 0;
  left: 0;
}
.login-wrapper {
  width: 900px;
  height: 500px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(74, 123, 171, 0.15);
  display: flex;
  overflow: hidden;
}
.login-left {
  width: 50%;
  background: linear-gradient(135deg, #4A7BAB 0%, #7399C2 100%);
  padding: 60px 40px;
  box-sizing: border-box;
  color: #fff;
  position: relative;
}
.brand-title {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 16px;
}
.brand-subtitle {
  font-size: 14px;
  opacity: 0.85;
  letter-spacing: 1px;
}
.pattern-decor {
  position: absolute;
  bottom: 40px;
  left: 40px;
  right: 40px;
  height: 120px;
  background: url('https://picsum.photos/id/1040/400/120') center/cover no-repeat;
  opacity: 0.3;
  border-radius: 8px;
}
.login-right {
  width: 50%;
  padding: 60px 50px;
  box-sizing: border-box;
}
.form-title {
  font-size: 22px;
  color: #333;
  margin-bottom: 30px;
  text-align: center;
  font-weight: 500;
}
.login-form {
  width: 100%;
}
.login-btn {
  width: 100%;
  background: #4A7BAB;
  border: none;
  margin-top: 10px;
}
.form-footer {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #666;
  margin-top: 10px;
}
.form-footer span {
  cursor: pointer;
}
.form-footer span:hover {
  color: #4A7BAB;
}
</style>
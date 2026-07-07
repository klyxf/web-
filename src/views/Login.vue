<template>
  <div class="login-page">
    <div class="login-container">
      <!-- 左侧品牌区 -->
      <div class="login-left">
        <img src="@/assets/login-bg.png" alt="品牌背景" class="brand-bg" />
      </div>

      <!-- 右侧表单区 -->
      <div class="login-right">
        <!-- Logo占位区 -->
        <div class="logo-placeholder">
          <div class="logo-box">LOGO</div>
        </div>

        <h2 class="login-title">欢迎登录</h2>

        <!-- 登录表单 -->
        <el-form ref="loginFormRef" :model="loginForm" :rules="rules" class="login-form">
          <!-- 手机号输入框 -->
          <el-form-item prop="phone">
            <el-input
              v-model="loginForm.phone"
              placeholder="请输入手机号"
              size="large"
              maxlength="11"
              clearable
            >
              <template #prefix>
                <el-icon><Phone /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <!-- 验证码输入框 -->
          <el-form-item prop="code">
            <el-input
              v-model="loginForm.code"
              placeholder="请输入验证码"
              size="large"
              maxlength="6"
              clearable
            >
              <template #prefix>
                <el-icon><Key /></el-icon>
              </template>
              <template #suffix>
                <el-button
                  :disabled="countdown > 0"
                  type="text"
                  class="code-btn"
                  @click="getCode"
                >
                  {{ countdown > 0 ? `${countdown}秒` : '获取验证码' }}
                </el-button>
              </template>
            </el-input>
          </el-form-item>

          <!-- 用户协议勾选 -->
          <el-form-item prop="agree">
            <el-checkbox v-model="loginForm.agree">
              阅读并同意<a href="javascript:;" class="agreement-link">《版权声明及用户隐私政策》</a>
            </el-checkbox>
          </el-form-item>

          <!-- 登录按钮 -->
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              class="login-btn"
              :loading="loading"
              @click="handleLogin"
            >
              登录
            </el-button>
          </el-form-item>
        </el-form>

        <!-- 第三方登录 -->
        <div class="other-login">
          <div class="other-login-title">其他登录方式</div>
          <div class="other-login-icons">
            <div class="icon-item">
              <img :src="wechatIcon" class="other-icon" alt="微信" />
              <span>微信</span>
            </div>
            <div class="icon-item">
              <img :src="qqIcon" class="other-icon" alt="QQ" />
              <span>QQ</span>
            </div>
            <div class="icon-item">
              <el-icon :size="24"><Message /></el-icon>
              <span>邮箱</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Phone, Key, ChatDotRound, ChatLineRound, Message } from '@element-plus/icons-vue'
import wechatIcon from '@/assets/wechat.svg'
import qqIcon from '@/assets/qq.svg'

const router = useRouter()
const loginFormRef = ref(null)
const loading = ref(false)
const countdown = ref(0)
let timer = null

// 表单数据
const loginForm = reactive({
  phone: '',
  code: '',
  agree: false
})

// 手机号验证规则
const validatePhone = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请输入手机号'))
  } else if (!/^1[3-9]\d{9}$/.test(value)) {
    callback(new Error('请输入正确的手机号'))
  } else {
    callback()
  }
}

// 验证码验证规则
const validateCode = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请输入验证码'))
  } else {
    callback()
  }
}

// 协议验证规则
const validateAgree = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请阅读并同意用户协议'))
  } else {
    callback()
  }
}

// 表单验证规则
const rules = {
  phone: [{ validator: validatePhone, trigger: 'blur' }],
  code: [{ validator: validateCode, trigger: 'blur' }],
  agree: [{ validator: validateAgree, trigger: 'change' }]
}

// 获取验证码
const getCode = async () => {
  // 先验证手机号
  try {
    await loginFormRef.value.validateField('phone')
  } catch (error) {
    return
  }

  // 模拟发送验证码请求，后续替换为真实接口
  // const response = await fetch('/api/sendCode', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ phone: loginForm.phone })
  // })

  ElMessage.success('验证码已发送')
  
  // 开始倒计时
  countdown.value = 60
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

// 登录处理
const handleLogin = async () => {
  // 表单验证
  try {
    await loginFormRef.value.validate()
  } catch (error) {
    return
  }

  loading.value = true

  try {
    // 模拟登录请求，后续替换为真实接口
    // const response = await fetch('/api/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     phone: loginForm.phone,
    //     code: loginForm.code
    //   })
    // })
    // const data = await response.json()
    // if (data.success) {
    //   localStorage.setItem('token', data.token)
    //   router.push('/home')
    // }

    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 存储登录状态，字段名可根据实际需求修改
    localStorage.setItem('tieDyeLogin', 'true')
    localStorage.setItem('token', 'mock_token_' + Date.now())
    localStorage.setItem('userPhone', loginForm.phone)
    
    ElMessage.success('登录成功')
    
    // 跳转首页，路由路径根据实际项目调整
    router.push('/home')
  } catch (error) {
    ElMessage.error('登录失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  width: 100%;
  height: 100%;
  margin:80px 0 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.login-container {
  width: 1000px;
  height: 600px;
  background: #DDEAF9;
  border-radius: 8px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.12);
  display: flex;
  overflow: hidden;
}

/* 左侧品牌区 */
.login-left {
  width: 50%;
  position: relative;
  overflow: hidden;
}

.brand-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 右侧表单区 */
.login-right {
  width: 50%;
  padding: 50px 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Logo占位区 */
.logo-placeholder {
  text-align: center;
  margin-bottom: 30px;
  margin-top: 50px;
}

.logo-box {
  width: 140px;
  height: 50px;
  margin: 0 auto;
  border: 2px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  background-color:#fff;
  font-size: 14px;
  letter-spacing: 2px;
}

.login-title {
  font-size: 26px;
  font-weight: 600;
  color: #303133;
  text-align: center;
  margin-bottom: 40px;
}

/* 表单样式 */
.login-form {
  width: 100%;
}

.login-form :deep(.el-input__wrapper) {
  height: 60px;
  border-radius: 8px;
  padding: 0 20px;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
}

.login-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #c0c4cc inset;
}

.login-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #1b71b6 inset;
}

.login-form :deep(.el-input__inner) {
  font-size: 15px;
}

.login-form :deep(.el-input__prefix) {
  font-size: 18px;
  color: #909399;
}

/* 验证码按钮 */
.code-btn {
  padding: 0 12px;
  font-size: 14px;
  color: #1b71b6;
  white-space: nowrap;
}

.code-btn:hover:not(:disabled) {
  color: #409eff;
}

.code-btn:disabled {
  color: #c0c4cc;
}

/* 协议勾选 */
.login-form :deep(.el-checkbox__label) {
  font-size: 13px;
  color: #606266;
}

.agreement-link {
  color: #1b71b6;
  text-decoration: none;
}

.agreement-link:hover {
  text-decoration: underline;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 60px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  background: #1b71b6;
  border:none;
  letter-spacing: 1px;
  transition: all 0.3s;
}
.login-btn:hover {
  background: #1b71b6;
  color: #ffffff;
}
.login-btn:active {
  background: #155a94;
}
/* 第三方登录 */
.other-login {
  margin-top: 40px;
  transform: translateY(-40px);
}
.other-icon {
  width: 30px;          /* 与缩小后的图标大小一致 */
  height: 24px;
  object-fit: contain;
  transition: transform 0.3s;
}

.icon-item:hover .other-icon {
  transform: scale(1.1);
}

.other-login-title {
  font-size: 14px;
  color: #909399;
  text-align: center;
  margin-bottom: 20px;
}
.other-login-icons {
  display: flex;
  justify-content: center;
  gap: 40px;
}
.icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s;
}
.icon-item:hover {
  transform: translateY(-2px);
}

.icon-item span {
  font-size: 12px;
  color: #909399;
}
.icon-item:hover span {
  color: #1b71b6;
}
</style>
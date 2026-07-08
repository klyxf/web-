<template>
  <div class="personal-info-page">
    <!-- 主体内容区 -->
    <div class="main-container">
      <!-- 左侧导航栏 -->
      <aside class="sidebar">
        <!-- 个人设置分组 -->
        <div class="menu-group">
          <div class="group-title">个人设置</div>
          <div
            class="menu-item"
            :class="{ active: activeMenu === 'profile' }"
            @click="activeMenu = 'profile'"
          >
            修改资料
          </div>
          <div
            class="menu-item"
            :class="{ active: activeMenu === 'password' }"
            @click="activeMenu = 'password'"
          >
            修改密码
          </div>
          <div
            class="menu-item"
            :class="{ active: activeMenu === 'notification' }"
            @click="activeMenu = 'notification'"
          >
            消息通知
          </div>
        </div>

        <!-- 创作管理分组 -->
        <div class="menu-group">
          <div class="group-title">创作管理</div>
          <div
            class="menu-item"
            :class="{ active: activeMenu === 'drafts' }"
            @click="activeMenu = 'drafts'"
          >
            我的草图草稿
          </div>
          <div
            class="menu-item"
            :class="{ active: activeMenu === 'works' }"
            @click="activeMenu = 'works'"
          >
            我的公开作品
          </div>
          <div
            class="menu-item"
            :class="{ active: activeMenu === 'history' }"
            @click="activeMenu = 'history'"
          >
            AI 生成历史
          </div>
        </div>

        <!-- 申请与投稿分组 -->
        <div class="menu-group">
          <div class="group-title">申请与投稿</div>
          <div
            class="menu-item"
            :class="{ active: activeMenu === 'apply' }"
            @click="activeMenu = 'apply'"
          >
            申请与投稿
          </div>
        </div>
      </aside>

      <!-- 右侧内容区 -->
      <main class="content-area">
        <!-- 修改资料 -->
        <div v-if="activeMenu === 'profile'" class="content-card">
          <div class="card-header">
            <h2 class="card-title">个人信息</h2>
            <div class="header-right">
              <el-tag v-if="userInfo.role === 'visitor'" type="info">普通游客</el-tag>
              <el-tag v-else-if="userInfo.role === 'designer'" type="primary">设计师</el-tag>
              <el-tag v-else-if="userInfo.role === 'inheritor'" type="success">扎染传承人</el-tag>

              <!-- 申请入口按钮 -->
              <el-button
                v-if="userInfo.role === 'visitor'"
                type="primary"
                size="default"
                @click="showApplyDesignerDialog = true"
              >
                申请成为设计师
              </el-button>
              <el-button
                v-else-if="userInfo.role === 'designer' && !userInfo.authStatus"
                type="primary"
                size="default"
                @click="showAuthDialog = true"
              >
                去实名认证
              </el-button>
              <el-tag
                v-else-if="userInfo.role === 'designer' && userInfo.authStatus === 'pending'"
                type="warning"
              >
                审核中
              </el-tag>
              <el-tag
                v-else-if="userInfo.role === 'designer' && userInfo.authStatus === 'approved'"
                type="success"
              >
                已实名认证
              </el-tag>
            </div>
          </div>

          <div class="form-container">
            <el-form :model="profileForm" :rules="profileRules" ref="profileFormRef" label-width="120px">
              <!-- 用户头像 -->
              <el-form-item label="用户头像" prop="avatar">
                <el-upload
                  class="avatar-uploader"
                  :show-file-list="false"
                  :before-upload="beforeAvatarUpload"
                  :http-request="handleAvatarUpload"
                  accept="image/jpeg,image/png"
                >
                  <img v-if="profileForm.avatar" :src="profileForm.avatar" class="avatar" />
                  <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                </el-upload>
                <div class="upload-tip">支持 JPG/PNG 格式，文件大小不超过 2MB</div>
              </el-form-item>

              <!-- 名称 -->
              <el-form-item label="名称" prop="nickname">
                <el-input
                  v-model="profileForm.nickname"
                  placeholder="请输入昵称"
                  maxlength="20"
                  show-word-limit
                />
              </el-form-item>

              <!-- 手机号 -->
              <el-form-item label="手机号" prop="phone">
                <el-input v-model="profileForm.phone" placeholder="请输入手机号" maxlength="11" />
              </el-form-item>

              <!-- 电子邮箱 -->
              <el-form-item label="电子邮箱" prop="email">
                <el-input v-model="profileForm.email" placeholder="请输入邮箱地址" />
              </el-form-item>

              <!-- 个人简介 -->
              <el-form-item label="个人简介" prop="bio">
                <el-input
                  v-model="profileForm.bio"
                  type="textarea"
                  :rows="6"
                  placeholder="介绍一下自己吧"
                  maxlength="100"
                  show-word-limit
                />
              </el-form-item>

              <!-- 操作按钮 -->
              <el-form-item>
                <el-button type="primary" :loading="profileLoading" @click="handleSaveProfile">
                  保存
                </el-button>
                <el-button @click="handleResetProfile">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </div>

        <!-- 修改密码 -->
        <div v-else-if="activeMenu === 'password'" class="content-card">
          <div class="card-header">
            <h2 class="card-title">修改密码</h2>
          </div>

          <div class="form-container">
            <el-form :model="passwordForm" :rules="passwordRules" ref="passwordFormRef" label-width="120px">
              <!-- 原密码 -->
              <el-form-item label="原密码" prop="oldPassword">
                <el-input
                  v-model="passwordForm.oldPassword"
                  type="password"
                  placeholder="请输入原密码"
                  show-password
                  @keyup.enter="handleChangePassword"
                />
              </el-form-item>

              <!-- 新密码 -->
              <el-form-item label="新密码" prop="newPassword">
                <el-input
                  v-model="passwordForm.newPassword"
                  type="password"
                  placeholder="请输入新密码"
                  show-password
                  @keyup.enter="handleChangePassword"
                />
              </el-form-item>

              <!-- 确认新密码 -->
              <el-form-item label="确认新密码" prop="confirmPassword">
                <el-input
                  v-model="passwordForm.confirmPassword"
                  type="password"
                  placeholder="请再次输入新密码"
                  show-password
                  @keyup.enter="handleChangePassword"
                />
              </el-form-item>

              <!-- 操作按钮 -->
              <el-form-item>
                <el-button type="primary" :loading="passwordLoading" @click="handleChangePassword">
                  确认修改
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </div>

        <!-- 消息通知（占位） -->
        <div v-else-if="activeMenu === 'notification'" class="content-card">
          <div class="card-header">
            <h2 class="card-title">消息通知</h2>
          </div>
          <div class="placeholder-content">
            <el-empty description="暂无消息通知" />
          </div>
        </div>

        <!-- 我的草图草稿（占位） -->
        <div v-else-if="activeMenu === 'drafts'" class="content-card">
                  <div class="card-header">
            <h2 class="card-title">我的草图草稿</h2>
          </div>
          <div class="placeholder-content">
            <el-empty description="暂无草图草稿" />
          </div>
        </div>
        <!-- 我的公开作品（占位） -->
        <div v-else-if="activeMenu === 'works'" class="content-card">
          <div class="card-header">
            <h2 class="card-title">我的公开作品</h2>
          </div>
          <div class="placeholder-content">
            <el-empty description="暂无公开作品" />
          </div>
        </div>
        <!-- AI 生成历史（占位） -->
        <div v-else-if="activeMenu === 'history'" class="content-card">
          <div class="card-header">
            <h2 class="card-title">AI 生成历史</h2>
          </div>
          <div class="placeholder-content">
            <el-empty description="暂无生成历史" />
          </div>
        </div>
        <!-- 申请与投稿 -->
        <div v-else-if="activeMenu === 'apply'" class="content-card">
          <div class="card-header">
            <h2 class="card-title">申请与投稿</h2>
          </div>
          <!-- Tab 标签切换 -->
          <el-tabs v-model="activeApplyTab" @tab-change="handleApplyTabChange">
            <el-tab-pane label="知识条目" name="knowledge">
              <!-- 知识条目列表 -->
              <el-table :data="currentKnowledgeList" style="width: 100%" border>
                <el-table-column type="index" label="序号" width="80" :index="getTableIndex" />
                <el-table-column prop="title" label="标题" min-width="200" />
                <el-table-column prop="category" label="分类" width="150" />
                <el-table-column prop="submitTime" label="提交时间" width="180" />
                <el-table-column prop="status" label="状态" width="120">
                  <template #default="{ row }">
                    <span :class="['status-text', row.status === '待审核' ? 'pending' : 'approved']">
                      {{ row.status }}
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="rejectReason" label="驳回原因" min-width="180" />
                <el-table-column label="操作" width="120" fixed="right">
                  <template #default="{ row }">
                    <el-button type="danger" text @click="handleWithdraw(row, 'knowledge')">
                      撤回提交
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
              <!-- 分页 -->
              <div class="pagination-container">
                <el-pagination
                  v-model:current-page="knowledgePagination.current"
                  :page-size="knowledgePagination.pageSize"
                  :total="knowledgeList.length"
                  layout="prev, pager, next"
                  @current-change="handleKnowledgePageChange"
                />
              </div>
            </el-tab-pane>
            <el-tab-pane label="资质申请" name="qualification">
              <!-- 资质申请列表 -->
              <el-table :data="currentQualificationList" style="width: 100%" border>
                <el-table-column type="index" label="序号" width="80" :index="getTableIndex" />
                <el-table-column prop="title" label="标题" min-width="200" />
                <el-table-column prop="category" label="分类" width="150" />
                <el-table-column prop="submitTime" label="提交时间" width="180" />
                <el-table-column prop="status" label="状态" width="120">
                  <template #default="{ row }">
                    <span :class="['status-text', row.status === '待审核' ? 'pending' : 'approved']">
                      {{ row.status }}
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="rejectReason" label="驳回原因" min-width="180" />
                <el-table-column label="操作" width="120" fixed="right">
                  <template #default="{ row }">
                    <el-button type="danger" text @click="handleWithdraw(row, 'qualification')">
                      撤回提交
                    </el-button>
                  </template>
                </el-table-column>
              </el-table>
              <!-- 分页 -->
              <div class="pagination-container">
                <el-pagination
                  v-model:current-page="qualificationPagination.current"
                  :page-size="qualificationPagination.pageSize"
                  :total="qualificationList.length"
                  layout="prev, pager, next"
                  @current-change="handleQualificationPageChange"
                />
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </main>
    </div>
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
    <!-- 申请成为设计师弹窗 -->
    <el-dialog
      v-model="showApplyDesignerDialog"
      title="申请成为设计师"
      width="600px"
      :close-on-click-modal="false"
    >
      <div class="dialog-description">
        提交相关材料后，由扎染传承人完成审核，审核通过即可体验创作权限！
      </div>
      <el-form
        :model="applyDesignerForm"
        :rules="applyDesignerRules"
        ref="applyDesignerFormRef"
        label-width="140px"
      >
        <el-form-item label="从业年限" prop="applyWorkYears">
          <el-input v-model="applyDesignerForm.applyWorkYears" placeholder="说点什么吧..." />
        </el-form-item>
        <el-form-item label="个人简介" prop="applyBio">
          <el-input
            v-model="applyDesignerForm.applyBio"
            type="textarea"
            :rows="4"
            placeholder="说点什么吧..."
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="上传相关作品" prop="applyWorks">
          <el-upload
            class="works-uploader"
            :file-list="applyDesignerForm.applyWorks"
            :before-upload="beforeWorksUpload"
            :http-request="(file) => handleWorksUpload(file, 'designer')"
            :on-remove="(file) => handleWorksRemove(file, 'designer')"
            list-type="picture-card"
            accept="image/jpeg,image/png"
            :limit="3"
          >
            <el-icon class="uploader-icon"><Plus /></el-icon>
          </el-upload>
          <div class="upload-tip">支持 JPG/PNG 格式，单文件不超过 5MB，最多上传 3 张</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showApplyDesignerDialog = false">取消</el-button>
        <el-button type="primary" :loading="applyDesignerLoading" @click="handleApplyDesigner">
          确定
        </el-button>
      </template>
    </el-dialog>
    <!-- 设计师实名认证弹窗 -->
    <el-dialog
      v-model="showAuthDialog"
      title="设计师实名认证"
      width="600px"
      :close-on-click-modal="false"
    >
      <div class="dialog-description">
        提交相关材料后，由扎染传承人完成审核，审核通过即可体验作品发布及协同创作权限！
      </div>
      <el-form :model="authForm" :rules="authRules" ref="authFormRef" label-width="140px">
        <el-form-item label="真实姓名" prop="realName">
          <el-input v-model="authForm.realName" placeholder="说点什么吧..." />
        </el-form-item>
        <el-form-item label="个人简介" prop="authBio">
          <el-input
            v-model="authForm.authBio"
            type="textarea"
            :rows="4"
            placeholder="说点什么吧..."
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="上传从业证明" prop="authCertificates">
          <el-upload
            class="works-uploader"
            :file-list="authForm.authCertificates"
            :before-upload="beforeWorksUpload"
            :http-request="(file) => handleWorksUpload(file, 'auth')"
            :on-remove="(file) => handleWorksRemove(file, 'auth')"
            list-type="picture-card"
            accept="image/jpeg,image/png,application/pdf"
            :limit="3"
          >
            <el-icon class="uploader-icon"><Plus /></el-icon>
          </el-upload>
          <div class="upload-tip">支持 JPG/PNG/PDF 格式，单文件不超过 5MB，最多上传 3 个文件</div>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="showAuthDialog = false">取消</el-button>
        <el-button type="primary" :loading="authLoading" @click="handleAuth">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 当前选中的菜单项
const activeMenu = ref('profile')

// 用户信息（从 localStorage 读取）
const userInfo = ref({
  nickname: '',
  phone: '',
  email: '',
  avatar: '',
  bio: '',
  role: 'visitor', // visitor / designer / inheritor
  authStatus: '', // 实名认证状态：'' / 'pending' / 'approved'
})

// 原始用户信息（用于重置）
const originalUserInfo = ref({})

// ==================== 个人信息表单 ====================
const profileFormRef = ref(null)
const profileLoading = ref(false)
const profileForm = reactive({
  nickname: '',
  phone: '',
  email: '',
  avatar: '',
  bio: '',
})

// 个人信息表单校验规则
const profileRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称不能超过 20 个字符', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    {
      pattern: /^1\d{10}$/,
      message: '请输入正确的手机号码',
      trigger: 'blur',
    },
  ],
  email: [
    {
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: '请输入正确的邮箱格式',
      trigger: 'blur',
    },
  ],
}

// 头像上传前校验
const beforeAvatarUpload = (file) => {
  const isJPGOrPNG = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJPGOrPNG) {
    ElMessage.error('仅支持 JPG/PNG 格式')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('文件大小不能超过 2MB')
    return false
  }
  return false // 阻止自动上传
}

// 头像上传处理（转 base64）
const handleAvatarUpload = (options) => {
  const file = options.file
  const reader = new FileReader()
  reader.onload = (e) => {
    profileForm.avatar = e.target.result
  }
  reader.readAsDataURL(file)
}

// 保存个人信息
const handleSaveProfile = async () => {
  try {
    await profileFormRef.value.validate()
    profileLoading.value = true

    // 模拟请求延迟
    await new Promise((resolve) => setTimeout(resolve, 800))

    // 更新用户信息
    userInfo.value = {
      ...userInfo.value,
      nickname: profileForm.nickname,
      phone: profileForm.phone,
      email: profileForm.email,
      avatar: profileForm.avatar,
      bio: profileForm.bio,
    }

    // 存储到 localStorage
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
    originalUserInfo.value = JSON.parse(JSON.stringify(userInfo.value))

    ElMessage.success('保存成功')
    profileLoading.value = false
  } catch (error) {
    profileLoading.value = false
  }
}

// 重置个人信息
const handleResetProfile = () => {
  Object.assign(profileForm, {
    nickname: originalUserInfo.value.nickname,
    phone: originalUserInfo.value.phone,
    email: originalUserInfo.value.email,
    avatar: originalUserInfo.value.avatar,
    bio: originalUserInfo.value.bio,
  })
  profileFormRef.value?.clearValidate()
}

// ==================== 修改密码表单 ====================
const passwordFormRef = ref(null)
const passwordLoading = ref(false)
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

// 密码表单校验规则
const passwordRules = {
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为 6-20 位', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
  ],
}

// 修改密码
const handleChangePassword = async () => {
  try {
    await passwordFormRef.value.validate()

    // 获取本地存储的密码（默认 123456）
    const storedPassword = localStorage.getItem('mockPassword') || '123456'

    // 校验原密码
    if (passwordForm.oldPassword !== storedPassword) {
      ElMessage.error('原密码不正确')
      return
    }

    // 校验新密码不能与原密码相同
    if (passwordForm.newPassword === passwordForm.oldPassword) {
      ElMessage.error('新密码不能与原密码一致')
      return
    }

    // 校验两次新密码一致
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      ElMessage.error('两次输入的新密码不一致')
      return
    }

    // 二次确认弹窗
    await ElMessageBox.confirm('修改密码后需要重新登录，是否确认修改？', '确认修改密码', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    })

    passwordLoading.value = true

    // 模拟请求延迟
    await new Promise((resolve) => setTimeout(resolve, 800))

    // 保存新密码到 localStorage
    localStorage.setItem('mockPassword', passwordForm.newPassword)

    ElMessage.success('密码修改成功，请重新登录')

    // 1.5 秒后跳转登录页
    setTimeout(() => {
      passwordLoading.value = false
      // 清除用户登录态，但保留密码
      localStorage.removeItem('token')
      router.push('/login')
    }, 1500)
  } catch (error) {
    if (error !== 'cancel') {
      passwordLoading.value = false
    }
  }
}

// ==================== 申请成为设计师 ====================
const showApplyDesignerDialog = ref(false)
const applyDesignerFormRef = ref(null)
const applyDesignerLoading = ref(false)
const applyDesignerForm = reactive({
  applyWorkYears: '',
  applyBio: '',
  applyWorks: [],
})

// 申请设计师表单校验规则
const applyDesignerRules = {
  applyWorkYears: [
    { required: true, message: '请输入从业年限', trigger: 'blur' },
    {
      pattern: /^[1-9]\d*$/,
      message: '请输入正确的年限数字',
      trigger: 'blur',
    },
  ],
  applyBio: [
    { required: true, message: '请输入个人简介', trigger: 'blur' },
    { max: 200, message: '简介不能超过 200 字', trigger: 'blur' },
  ],
}

// 作品上传前校验
const beforeWorksUpload = (file) => {
  const isValid =
    file.type === 'image/jpeg' ||
    file.type === 'image/png' ||
    file.type === 'application/pdf'
  const isLt5M = file.size / 1024 / 1024 < 5

  if (!isValid) {
    ElMessage.error('仅支持 JPG/PNG/PDF 格式')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('文件大小不能超过 5MB')
    return false
  }
  return false // 阻止自动上传
}

// 作品上传处理（转 base64）
const handleWorksUpload = (options, type) => {
  const file = options.file
  const reader = new FileReader()
  reader.onload = (e) => {
    const fileData = {
      name: file.name,
      url: e.target.result,
      uid: Date.now() + Math.random(),
    }
    if (type === 'designer') {
      applyDesignerForm.applyWorks.push(fileData)
    } else if (type === 'auth') {
      authForm.authCertificates.push(fileData)
    }
  }
  reader.readAsDataURL(file)
}

// 作品移除处理
const handleWorksRemove = (file, type) => {
  if (type === 'designer') {
    const index = applyDesignerForm.applyWorks.findIndex((item) => item.uid === file.uid)
    if (index > -1) {
      applyDesignerForm.applyWorks.splice(index, 1)
    }
  } else if (type === 'auth') {
    const index = authForm.authCertificates.findIndex((item) => item.uid === file.uid)
    if (index > -1) {
      authForm.authCertificates.splice(index, 1)
    }
  }
}

// 提交申请成为设计师
const handleApplyDesigner = async () => {
  try {
    await applyDesignerFormRef.value.validate()
    applyDesignerLoading.value = true
    
    // 模拟请求延迟
    await new Promise((resolve) => setTimeout(resolve, 800))

    // 保存申请数据到 localStorage
    const applyData = {
      ...applyDesignerForm,
      status: 'pending',
      submitTime: new Date().toISOString(),
    }
    localStorage.setItem('designerApply', JSON.stringify(applyData))

    ElMessage.success('申请已提交，等待审核')

    // 更新用户角色为设计师（待审核状态）
    userInfo.value.role = 'designer'
    userInfo.value.authStatus = '' // 未实名
    
    // 同步更新 localStorage 中的 userRole 和 userInfo
    localStorage.setItem('userRole', 'designer-pending')
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))

    applyDesignerLoading.value = false
    showApplyDesignerDialog.value = false

    // 重置表单
    applyDesignerFormRef.value?.resetFields()
    applyDesignerForm.applyWorks = []
  } catch (error) {
    applyDesignerLoading.value = false
  }
}

// ==================== 设计师实名认证 ====================
const showAuthDialog = ref(false)
const authFormRef = ref(null)
const authLoading = ref(false)
const authForm = reactive({
  realName: '',
  authBio: '',
  authCertificates: [],
})

// 实名认证表单校验规则
const authRules = {
  realName: [
    { required: true, message: '请输入真实姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '姓名长度为 2-10 个字符', trigger: 'blur' },
  ],
  authBio: [
    { required: true, message: '请输入个人简介', trigger: 'blur' },
    { max: 200, message: '简介不能超过 200 字', trigger: 'blur' },
  ],
}

// 提交实名认证
const handleAuth = async () => {
  try {
    await authFormRef.value.validate()
    authLoading.value = true

    // 模拟请求延迟
    await new Promise((resolve) => setTimeout(resolve, 800))

    // 保存认证数据到 localStorage
    const authData = {
      ...authForm,
      status: 'pending',
      submitTime: new Date().toISOString(),
    }
    localStorage.setItem('designerAuth', JSON.stringify(authData))

    ElMessage.success('认证申请已提交，等待审核')

    // 更新认证状态为已实名
    userInfo.value.authStatus = 'approved'
    
    // 同步更新 localStorage 中的 userRole 和 userInfo
    localStorage.setItem('userRole', 'designer-verified')
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))

    authLoading.value = false
    showAuthDialog.value = false

    // 重置表单
    authFormRef.value?.resetFields()
    authForm.authCertificates = []
  } catch (error) {
    authLoading.value = false
  }
}

// ==================== 申请与投稿模块 ====================
const activeApplyTab = ref('knowledge')

// 知识条目列表（模拟数据 32 条）
const knowledgeList = ref([])

// 资质申请列表（模拟数据 32 条）
const qualificationList = ref([])

// 知识条目分页
const knowledgePagination = reactive({
  current: 1,
  pageSize: 8,
})

// 资质申请分页
const qualificationPagination = reactive({
  current: 1,
  pageSize: 8,
})

// 当前页知识条目列表
const currentKnowledgeList = computed(() => {
  const start = (knowledgePagination.current - 1) * knowledgePagination.pageSize
  const end = start + knowledgePagination.pageSize
  return knowledgeList.value.slice(start, end)
})

// 当前页资质申请列表
const currentQualificationList = computed(() => {
  const start = (qualificationPagination.current - 1) * qualificationPagination.pageSize
  const end = start + qualificationPagination.pageSize
  return qualificationList.value.slice(start, end)
})

// 表格序号计算
const getTableIndex = (index) => {
  if (activeApplyTab.value === 'knowledge') {
    return (knowledgePagination.current - 1) * knowledgePagination.pageSize + index + 1
  } else {
    return (qualificationPagination.current - 1) * qualificationPagination.pageSize + index + 1
  }
}

// 知识条目页码改变
const handleKnowledgePageChange = (page) => {
  knowledgePagination.current = page
}

// 资质申请页码改变
const handleQualificationPageChange = (page) => {
  qualificationPagination.current = page
}

// Tab 切换
const handleApplyTabChange = () => {
  if (activeApplyTab.value === 'knowledge') {
    knowledgePagination.current = 1
  } else {
    qualificationPagination.current = 1
  }
}

// 撤回提交
const handleWithdraw = async (row, type) => {
  try {
    await ElMessageBox.confirm('确定要撤回这条申请吗？撤回后将无法恢复。', '提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    })

    if (type === 'knowledge') {
      const index = knowledgeList.value.findIndex((item) => item.id === row.id)
      if (index > -1) {
        knowledgeList.value.splice(index, 1)
        localStorage.setItem('knowledgeList', JSON.stringify(knowledgeList.value))
      }
    } else {
      const index = qualificationList.value.findIndex((item) => item.id === row.id)
      if (index > -1) {
        qualificationList.value.splice(index, 1)
        localStorage.setItem('qualificationList', JSON.stringify(qualificationList.value))
      }
    }

    ElMessage.success('撤回成功')
  } catch (error) {
    // 取消操作
  }
}

// 生成模拟数据
const generateMockData = (type, count = 32) => {
  const list = []
  const statuses = ['待审核', '已审核']
  const categories = type === 'knowledge' ? ['扎染知识', '扎染技艺', '扎染文化'] : ['设计师认证', '传承人认证', '机构认证']

  for (let i = 1; i <= count; i++) {
    const status = statuses[i % 2]
    list.push({
      id: i,
      title: `这里是标题 ${i}`,
      category: categories[i % categories.length],
      submitTime: `2026/0${(i % 9) + 1}/24 19:28`,
      status: status,
      rejectReason: status === '已审核' ? '这里是驳回原因' : '-',
    })
  }
  return list
}

// URL 参数与菜单映射
const menuMapping = {
  'modify-info': 'profile',
  'apply': 'apply',
  'verify': 'profile', // 实名认证入口也在个人资料页
  'works-manage': 'works',
  'inheritor-manage': 'profile',
  'notification': 'notification',
  'my-works': 'works',
  'audit-manage': 'apply',
  'ai-history': 'history',
  'message': 'notification',
}

// 从 URL 读取 activeMenu 参数
const loadActiveMenuFromURL = () => {
  const queryActiveMenu = route.query.activeMenu
  console.log('URL activeMenu 参数:', queryActiveMenu)
  
  if (queryActiveMenu) {
    // 映射到实际菜单值
    const mappedMenu = menuMapping[queryActiveMenu] || queryActiveMenu
    activeMenu.value = mappedMenu
    console.log('映射后的菜单:', mappedMenu)
    
    // 特殊处理：如果是申请设计师或实名认证，直接打开对应弹窗
    if (queryActiveMenu === 'apply' && userInfo.value.role === 'visitor') {
      showApplyDesignerDialog.value = true
    } else if (queryActiveMenu === 'verify' && userInfo.value.role === 'designer' && !userInfo.value.authStatus) {
      showAuthDialog.value = true
    }
  }
}

// 初始化数据
const initData = () => {
  // 从 localStorage 读取用户信息
  const storedUserInfo = localStorage.getItem('userInfo')
  const storedUserRole = localStorage.getItem('userRole')
  
  if (storedUserInfo) {
    const parsed = JSON.parse(storedUserInfo)
    
    // 映射 userRole 到内部 role 和 authStatus
    if (storedUserRole === 'visitor') {
      parsed.role = 'visitor'
      parsed.authStatus = ''
    } else if (storedUserRole === 'designer-pending') {
      parsed.role = 'designer'
      parsed.authStatus = ''
    } else if (storedUserRole === 'designer-verified') {
      parsed.role = 'designer'
      parsed.authStatus = 'approved'
    } else if (storedUserRole === 'inheritor') {
      parsed.role = 'inheritor'
      parsed.authStatus = 'approved'
    }
    
    userInfo.value = parsed
    originalUserInfo.value = JSON.parse(JSON.stringify(parsed))

    // 填充表单
    Object.assign(profileForm, {
      nickname: parsed.nickname || parsed.name || '用户昵称',
      phone: parsed.phone || '13800138000',
      email: parsed.email || '',
      avatar: parsed.avatar || '',
      bio: parsed.bio || '',
    })
  } else {
    // 默认数据
    userInfo.value = {
      nickname: '用户昵称',
      phone: '13800138000',
      email: 'user@example.com',
      avatar: '',
      bio: '',
      role: 'visitor',
      authStatus: '',
    }
    originalUserInfo.value = JSON.parse(JSON.stringify(userInfo.value))
    Object.assign(profileForm, userInfo.value)
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }

  // 初始化申请与投稿列表
  const storedKnowledgeList = localStorage.getItem('knowledgeList')
  if (storedKnowledgeList) {
    knowledgeList.value = JSON.parse(storedKnowledgeList)
  } else {
    knowledgeList.value = generateMockData('knowledge')
    localStorage.setItem('knowledgeList', JSON.stringify(knowledgeList.value))
  }
  const storedQualificationList = localStorage.getItem('qualificationList')
  if (storedQualificationList) {
    qualificationList.value = JSON.parse(storedQualificationList)
  } else {
    qualificationList.value = generateMockData('qualification')
    localStorage.setItem('qualificationList', JSON.stringify(qualificationList.value))
  }
  
  // 加载 URL 参数
  loadActiveMenuFromURL()
}
// 页面加载时初始化
onMounted(() => {
  initData()
})
</script>

<style scoped>
/* ==================== 页面整体布局 ==================== */
.personal-info-page {
  min-height: 100vh;
  background-color: #E0E9F2;
  display: flex;
  flex-direction: column;
}

.main-container {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 40px auto;
  display: flex;
  gap: 24px;
  padding: 0 20px;
}



/* ==================== 左侧导航栏 ==================== */
.sidebar {
  width: 240px;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 24px 0;
  height: fit-content;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.menu-group {
  margin-bottom: 32px;
}

.menu-group:last-child {
  margin-bottom: 0;
}

.group-title {
  font-size: 13px;
  color: #909399;
  padding: 0 24px;
  margin-bottom: 12px;
  font-weight: 500;
}

.menu-item {
  padding: 12px 24px;
  font-size: 15px;
  color: #606266;
  cursor: pointer;
  transition: all 0.3s;
}

.menu-item:hover {
  background-color: #f5f7fa;
  color: #409eff;
}

.menu-item.active {
  background-color: #1B71B6;
  color: #ffffff;
  font-weight: 500;
}

/* ==================== 右侧内容区 ==================== */
.content-area {
  flex: 1;
  min-width: 0;
}

.content-card {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 32px;  
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e4e7ed;
}

.card-title {
  font-size: 22px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.form-container {
  max-width: 600px;
}

/* ==================== 表单样式 ==================== */
:deep(.el-form-item) {
  margin-bottom: 24px;
}

:deep(.el-input__wrapper) {
  height: 48px;
  border-radius: 8px;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #c0c4cc inset;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #52a4e5 inset !important;
}

:deep(.el-textarea__inner) {
  height: 181px;
  border-radius: 8px;
  padding: 12px;
  font-family: inherit;
  resize: none;
}

:deep(.el-textarea__inner:focus) {
  border-color: #52a4e5;
}

:deep(.el-button) {
  height: 40px;
  padding: 0 24px;
  border-radius: 8px;
  font-size: 14px;
}

:deep(.el-button--primary) {
  background-color: #52a4e5;
  border-color: #52a4e5;
}

:deep(.el-button--primary:hover) {
  opacity: 0.9;
  background-color: #1B71B6;
  border-color: #52a4e5;
}

/* ==================== 头像上传 ==================== */
.avatar-uploader {
  display: inline-block;
}

:deep(.avatar-uploader .el-upload) {
  width: 120px;
  height: 120px;
  border: 2px dashed #dcdfe6;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.avatar-uploader .el-upload:hover) {
  border-color: #52a4e5;
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-uploader-icon {
  font-size: 32px;
  color: #8c939d;
}

.upload-tip {
  font-size: 13px;
  color: #909399;
  margin-top: 8px;
  line-height: 1.5;
  margin-left:20px;
}

/* ==================== 作品上传 ==================== */
.works-uploader {
  width: 100%;
}

:deep(.works-uploader .el-upload-list--picture-card .el-upload-list__item) {
  width: 120px;
  height: 120px;
  border-radius: 8px;
}

:deep(.works-uploader .el-upload--picture-card) {
  width: 120px;
  height: 120px;
  border-radius: 8px;
  border: 2px dashed #dcdfe6;
  transition: all 0.3s;
}

:deep(.works-uploader .el-upload--picture-card:hover) {
  border-color: #52a4e5;
}

.uploader-icon {
  font-size: 32px;
  color: #8c939d;
}

/* ==================== 占位内容 ==================== */
.placeholder-content {
  padding: 80px 0;
  text-align: center;
}

/* ==================== 申请与投稿模块 ==================== */
:deep(.el-tabs__header) {
  margin-bottom: 24px;
}

:deep(.el-tabs__nav-wrap::after) {
  height: 1px;
  background-color: #e4e7ed;
}

:deep(.el-tabs__item) {
  font-size: 15px;
  color: #606266;
  padding: 0 24px;
  height: 48px;
  line-height: 48px;
}

:deep(.el-tabs__item.is-active) {
  color: #1B71B6;
  font-weight: 500;
}

:deep(.el-tabs__active-bar) {
  background-color: #1B71B6;
  height: 3px;
}

/* ==================== 表格样式 ==================== */
:deep(.el-table) {
  font-size: 14px;
  border-radius: 8px;
  overflow: hidden;
}

:deep(.el-table th.el-table__cell) {
  background-color: #F4F8FA;
  color: #606266;
  font-weight: 600;
  height: 56px;
}

:deep(.el-table td.el-table__cell) {
  height: 64px;
}

:deep(.el-table .el-table__cell) {
  padding: 12px 0;
}

.status-text {
  font-size: 14px;
  font-weight: 500;
}

.status-text.pending {
  color: #e6a23c;
}

.status-text.approved {
  color: #67c23a;
}

:deep(.el-button.is-text) {
  height: auto;
  padding: 0;
}

:deep(.el-button--danger.is-text) {
  color: #f8a5b8;
}

:deep(.el-button--danger.is-text:hover) {
  color: #f78ca0;
}

/* ==================== 分页样式 ==================== */
.pagination-container {
  margin-top: 24px;
  display: flex;
  justify-content: flex-start;
}

:deep(.el-pagination) {
  font-weight: normal;
}

:deep(.el-pagination .el-pager li) {
  min-width: 36px;
  height: 36px;
  line-height: 36px;
  border-radius: 6px;
  margin: 0 4px;
  font-size: 14px;
}

:deep(.el-pagination .el-pager li.is-active) {
  background-color: #1B71B6;
  color: #ffffff;
}

:deep(.el-pagination button) {
  min-width: 36px;
  height: 36px;
  line-height: 36px;
  border-radius: 6px;
  margin: 0 4px;
}

/* ==================== 弹窗样式 ==================== */
:deep(.el-dialog) {
  border-radius: 12px;
  padding: 8px;
}

:deep(.el-dialog__header) {
  padding: 24px 24px 16px;
  border-bottom: 1px solid #e4e7ed;
}

:deep(.el-dialog__title) {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

:deep(.el-dialog__body) {
  padding: 24px;
}

:deep(.el-dialog__footer) {
  padding: 16px 24px 24px;
  border-top: 1px solid #e4e7ed;
}

.dialog-description {
  font-size: 14px;
  color: #606266;
  line-height: 1.8;
  margin-bottom: 24px;
  padding: 12px;
  background-color: #f5f7fa;
  border-radius: 6px;
  border-left: 3px solid #1B71B6;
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
</style>
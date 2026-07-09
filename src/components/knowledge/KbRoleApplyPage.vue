<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="kb-role-apply">
    <div class="kb-apply-inner">
      <!-- 1. 顶部返回按钮 -->
      <div class="kb-back-row">
        <el-button text class="kb-back-btn" @click="handleBack">← 返回知识库</el-button>
      </div>

      <!-- 2. 主标题 -->
      <h1 class="kb-main-title">{{ pageTitle }}</h1>
      <p class="kb-subtitle">{{ pageSubtitle }}</p>

      <!-- 3. 表单卡片 -->
      <div class="kb-form-card">
        <!-- 区块1:基本信息 -->
        <div class="kb-section">
          <h2 class="kb-section-title">1.基本信息</h2>

          <div v-if="applyMode === 'designer-to-inheritor'" class="kb-form-row">
            <label class="kb-label">真实姓名</label>
            <el-input v-model="form.name" class="kb-input" placeholder="请输入真实姓名" size="large" />
          </div>

          <div v-if="applyMode === 'visitor-to-designer'" class="kb-form-row">
            <label class="kb-label">从业年限</label>
            <el-input-number v-model="form.years" class="kb-input-number" :min="0" :max="50" size="large" />
            <span class="kb-unit">年</span>
          </div>

          <div class="kb-form-row">
            <label class="kb-label">个人简介</label>
            <el-input
              v-model="form.intro"
              type="textarea"
              class="kb-textarea"
              placeholder="请简要介绍个人背景、从业经历等"
              :rows="6"
              resize="none"
            />
          </div>
        </div>

        <!-- 区块2:材料上传 -->
        <div class="kb-section">
          <h2 class="kb-section-title">2.材料上传</h2>

          <div class="kb-form-row">
            <label class="kb-label">相关作品</label>
            <el-upload
              class="kb-upload"
              list-type="picture"
              :limit="5"
              :auto-upload="false"
              :on-change="handleWorksChange"
              :on-remove="handleWorksRemove"
              :file-list="worksFileList"
            >
              <el-button type="primary" plain>选择作品文件</el-button>
              <template #tip>
                <div class="kb-upload-tip">{{ worksUploadTip }}</div>
              </template>
            </el-upload>
          </div>
        </div>

        <!-- 底部按钮区 -->
        <div class="kb-action-row">
          <el-button class="kb-btn kb-btn-cancel" @click="handleCancel">取消</el-button>
          <el-button class="kb-btn kb-btn-submit" @click="handleSubmit">提交</el-button>
        </div>
      </div>
    </div>

    <!-- 底部页脚 -->
    <footer class="kb-footer">
      <span class="kb-footer-text">© 2025 扎染设计平台 - 知识库</span>
    </footer>
  </div>

  <!-- 确认弹窗 -->
  <el-dialog
    v-model="confirmDialogVisible"
    title="确认申请信息"
    width="612px"
    :close-on-click-modal="false"
    :show-close="false"
    class="kb-confirm-dialog"
  >
    <div class="kb-confirm-content">
      <div class="kb-confirm-row">
        <span class="kb-confirm-label">申请人：</span>
        <span class="kb-confirm-value">{{ confirmForm.name || '未填写' }}</span>
      </div>
      <div class="kb-confirm-row">
        <span class="kb-confirm-label">从业年限：</span>
        <span class="kb-confirm-value">{{ confirmForm.years > 0 ? confirmForm.years + '年' : '未填写' }}</span>
      </div>
      <div class="kb-confirm-row">
        <span class="kb-confirm-label">个人简介：</span>
        <span class="kb-confirm-value">{{ confirmForm.intro || '未填写' }}</span>
      </div>
      <div class="kb-confirm-row">
        <span class="kb-confirm-label">提交时间：</span>
        <span class="kb-confirm-value">{{ confirmForm.submitTime }}</span>
      </div>
      <div class="kb-confirm-row">
        <span class="kb-confirm-label">分类：</span>
        <span class="kb-confirm-value">{{ confirmForm.category }}</span>
      </div>
      <div class="kb-confirm-row">
        <span class="kb-confirm-label">相关材料：</span>
        <div class="kb-confirm-files">
          <div v-if="confirmForm.works.length === 0" class="kb-confirm-no-file">未上传</div>
          <div v-for="(file, idx) in confirmForm.works" :key="idx" class="kb-confirm-file-item">
            {{ typeof file === 'string' ? file : (file.name || '文件' + (idx + 1)) }}
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <div class="kb-confirm-footer">
        <el-button class="kb-confirm-btn kb-confirm-btn-cancel" @click="handleConfirmCancel">取消</el-button>
        <el-button class="kb-confirm-btn kb-confirm-btn-approve" @click="handleConfirmApprove">通过</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { submitRoleApplication } from './kb-mock-data'

const props = defineProps({
  applyMode: { type: String, required: true }
})

const emit = defineEmits(['back', 'cancel', 'submit'])

const form = ref({
  name: '',
  years: 0,
  intro: '',
  works: [],
  qualification: []
})

const worksFileList = ref([])
const qualificationFileList = ref([])

const confirmDialogVisible = ref(false)
const confirmForm = ref({
  name: '',
  years: 0,
  intro: '',
  submitTime: '',
  category: '',
  works: []
})

const pageTitle = computed(() => {
  return props.applyMode === 'visitor-to-designer' ? '申请成为设计师' : '设计师实名认证'
})

const pageSubtitle = computed(() => {
  return props.applyMode === 'visitor-to-designer'
    ? '提交相关材料后,由扎染传承人完成审核,审核通过即可体验创作权限!'
    : '提交相关材料后,由扎染传承人完成审核,审核通过即可体验作品发布及协同创作权限!'
})

const worksUploadTip = computed(() => {
  return props.applyMode === 'visitor-to-designer' ? '如作品集' : '如从业证明'
})

const handleWorksChange = (file) => {
  form.value.works.push(file.raw || file.url || file.name)
  worksFileList.value.push(file)
}
const handleWorksRemove = (file) => {
  const idx = worksFileList.value.indexOf(file)
  if (idx !== -1) {
    worksFileList.value.splice(idx, 1)
    form.value.works.splice(idx, 1)
  }
}

const handleQualificationChange = (file) => {
  form.value.qualification.push(file.raw || file.url || file.name)
  qualificationFileList.value.push(file)
}
const handleQualificationRemove = (file) => {
  const idx = qualificationFileList.value.indexOf(file)
  if (idx !== -1) {
    qualificationFileList.value.splice(idx, 1)
    form.value.qualification.splice(idx, 1)
  }
}

const handleSubmit = () => {
  if (props.applyMode === 'designer-to-inheritor' && (!form.value.name || !form.value.name.trim())) {
    ElMessage.error('请输入真实姓名')
    return
  }
  if (!form.value.intro || !form.value.intro.trim()) {
    ElMessage.error('请输入个人简介')
    return
  }
  const now = new Date()
  const timeStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  
  confirmForm.value = {
    name: form.value.name || '',
    years: form.value.years || 0,
    intro: form.value.intro,
    submitTime: timeStr,
    category: props.applyMode === 'visitor-to-designer' ? '游客转为设计师' : '设计师实名认证',
    works: [...form.value.works]
  }
  
  confirmDialogVisible.value = true
}

const handleConfirmCancel = () => {
  confirmDialogVisible.value = false
}

const handleConfirmApprove = async () => {
  try {
    const payload = {
      applyMode: props.applyMode,
      name: form.value.name || '',
      years: form.value.years || 0,
      intro: form.value.intro,
      works: form.value.works,
      qualification: form.value.qualification
    }
    const res = await submitRoleApplication(payload)
    if (res && res.success) {
      confirmDialogVisible.value = false
      ElMessage.success('申请已提交,请等待审核')
      emit('submit', payload)
      emit('back')
    } else {
      ElMessage.error('提交失败,请重试')
    }
  } catch (e) {
    ElMessage.error('提交失败,请重试')
  }
}

const handleCancel = () => {
  emit('cancel')
}

const handleBack = () => {
  emit('back')
}
</script>

<style scoped>
.kb-role-apply {
  width: 100%;
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  font-family: 'Microsoft YaHei', sans-serif;
}

.kb-apply-inner {
  flex: 1;
  width: 100%;
  max-width: 1164px;
  margin: 0 auto;
  box-sizing: border-box;
  padding: 0 20px;
}

/* 返回按钮 */
.kb-back-row {
  width: 100%;
  text-align: left;
  padding-top: 20px;
}
.kb-back-btn {
  font-size: 14px;
  color: #666;
  padding: 0;
}
.kb-back-btn:hover {
  color: #666;
}

/* 主标题 */
.kb-main-title {
  margin: 20px 0 8px;
  font-size: 32px;
  font-weight: bold;
  color: #333;
  font-family: 'Microsoft YaHei', sans-serif;
  text-align: center;
}

/* 副标题 */
.kb-subtitle {
  margin: 0 0 20px;
  font-size: 14px;
  color: #666;
  text-align: center;
  font-family: 'Microsoft YaHei', sans-serif;
}

/* 表单卡片 */
.kb-form-card {
  max-width: 1164px;
  margin: 20px auto 0;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 40px;
  box-sizing: border-box;
}

/* 区块 */
.kb-section + .kb-section {
  margin-top: 40px;
}
.kb-section-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin: 0 0 20px;
  font-family: 'Microsoft YaHei', sans-serif;
  text-align: left;
}

/* 表单行 */
.kb-form-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24px;
}
.kb-label {
  display: inline-block;
  width: 100px;
  text-align: left;
  font-size: 20px;
  color: #333;
  flex-shrink: 0;
  font-family: 'Microsoft YaHei', sans-serif;
  line-height: 48px;
}
.kb-input {
  width: 751px;
}
.kb-input :deep(.el-input__wrapper) {
  height: 48px;
}
.kb-input-number {
  width: 200px;
}
.kb-input-number :deep(.el-input__wrapper) {
  height: 48px;
}
.kb-unit {
  margin-left: 8px;
  font-size: 16px;
  color: #666;
  line-height: 48px;
}
.kb-textarea {
  width: 751px;
}
.kb-textarea :deep(.el-textarea__inner) {
  min-height: 120px !important;
  resize: none;
}

/* 上传 */
.kb-upload {
  width: 751px;
}
.kb-upload-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

/* 底部按钮区 */
.kb-action-row {
  margin-top: 40px;
  display: flex;
  justify-content: center;
  gap: 24px;
}
.kb-btn {
  width: 133px;
  height: 60px;
  border-radius: 8px;
  font-size: 18px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border: none;
  margin: 0;
}
.kb-btn-cancel {
  background: #f0f0f0;
  color: #333;
}
.kb-btn-cancel:hover {
  background: #e6e6e6;
  color: #333;
}
.kb-btn-submit {
  background: #1b71b6;
  color: #fff;
}
.kb-btn-submit:hover {
  background: #18639d;
  color: #fff;
}

/* 页脚 */
.kb-footer {
  width: 100%;
  height: 273px;
  background: #fffdfa;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 60px;
  box-sizing: border-box;
}
.kb-footer-text {
  font-size: 14px;
  color: #999;
  font-family: 'Microsoft YaHei', sans-serif;
}

/* 确认弹窗 */
.kb-confirm-dialog :deep(.el-dialog__header) {
  padding: 20px 20px 0;
}
.kb-confirm-dialog :deep(.el-dialog__title) {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  font-family: 'Microsoft YaHei', sans-serif;
}
.kb-confirm-dialog :deep(.el-dialog__body) {
  padding: 20px;
}
.kb-confirm-dialog :deep(.el-dialog__footer) {
  padding: 0 20px 20px;
  margin-top: 0;
}
.kb-confirm-content {
  width: 100%;
}
.kb-confirm-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 16px;
  font-family: 'Microsoft YaHei', sans-serif;
}
.kb-confirm-label {
  font-size: 16px;
  color: #333;
  flex-shrink: 0;
  min-width: 95px;
}
.kb-confirm-value {
  font-size: 16px;
  color: #333;
  flex: 1;
  word-break: break-all;
}
.kb-confirm-files {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.kb-confirm-no-file {
  font-size: 16px;
  color: #999;
}
.kb-confirm-file-item {
  font-size: 14px;
  color: #333;
  padding: 4px 12px;
  background: #f5f5f5;
  border-radius: 4px;
}
.kb-confirm-footer {
  display: flex;
  justify-content: center;
  gap: 64px;
}
.kb-confirm-btn {
  width: 104px;
  height: 47px;
  border-radius: 8px;
  font-size: 16px;
  border: none;
  font-family: 'Microsoft YaHei', sans-serif;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
}
.kb-confirm-btn-cancel {
  background: #f0f0f0;
  color: #333;
}
.kb-confirm-btn-cancel:hover {
  background: #e6e6e6;
  color: #333;
}
.kb-confirm-btn-approve {
  background: #1b71b6;
  color: #fff;
}
.kb-confirm-btn-approve:hover {
  background: #18639d;
  color: #fff;
}
</style>

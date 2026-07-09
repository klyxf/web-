<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="kb-contribute-page">
    <div class="kb-contribute-inner">
      <!-- 顶部返回按钮 -->
      <div class="kb-back-row">
        <el-button text class="kb-back-btn" @click="handleBack">← 返回知识库</el-button>
      </div>

      <!-- 主标题 -->
      <h1 class="kb-main-title">工艺知识投稿</h1>

      <!-- 表单卡片 -->
      <div class="kb-form-card">
        <!-- 区块1 基础信息 -->
        <div class="kb-section">
          <h2 class="kb-section-title">1.基础信息</h2>

          <div class="kb-form-row">
            <label class="kb-label">知识标题</label>
            <el-input
              v-model="form.title"
              class="kb-input"
              placeholder="请输入知识标题"
              size="large"
            />
          </div>

          <div class="kb-form-row">
            <label class="kb-label">所属分类</label>
            <el-select
              v-model="form.category"
              class="kb-input"
              placeholder="请选择所属分类"
              size="large"
            >
              <el-option label="基础知识" value="基础知识" />
              <el-option label="扎染技法" value="扎染技法" />
              <el-option label="历史溯源" value="历史溯源" />
              <el-option label="作品鉴赏" value="作品鉴赏" />
            </el-select>
          </div>

          <div class="kb-form-row">
            <label class="kb-label">封面图</label>
            <el-upload
              class="kb-cover-upload"
              list-type="picture"
              :limit="1"
              :auto-upload="false"
              :on-change="handleCoverChange"
              :on-remove="handleCoverRemove"
              :file-list="coverFileList"
            >
              <div class="kb-cover-trigger">
                <span class="kb-cover-plus">+</span>
              </div>
            </el-upload>
          </div>
        </div>

        <!-- 区块2 工艺知识正文内容 -->
        <div class="kb-section">
          <h2 class="kb-section-title">2.工艺知识正文内容</h2>
          <KbRichEditor v-model="form.content" />
        </div>

        <!-- 区块3 备注 -->
        <div class="kb-section">
          <h2 class="kb-section-title">3.备注</h2>
          <el-input
            v-model="form.remark"
            type="textarea"
            class="kb-remark"
            placeholder="请输入备注信息(可选)"
            :rows="8"
            resize="none"
          />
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
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { submitKnowledge } from './kb-mock-data'
import KbRichEditor from './KbRichEditor.vue'

const emit = defineEmits(['back', 'submit', 'cancel'])

const form = ref({
  title: '',
  category: '',
  cover: null,
  content: '',
  remark: ''
})

const coverFileList = ref([])

const handleCoverChange = (file) => {
  form.value.cover = file.raw || file.url || null
  coverFileList.value = [file]
}

const handleCoverRemove = () => {
  form.value.cover = null
  coverFileList.value = []
}

const stripHtml = (html) => {
  if (!html) return ''
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, '').trim()
}

const handleSubmit = async () => {
  if (!form.value.title || !form.value.title.trim()) {
    ElMessage.error('请输入知识标题')
    return
  }
  if (!form.value.content || !stripHtml(form.value.content)) {
    ElMessage.error('请输入正文内容')
    return
  }
  try {
    const res = await submitKnowledge(form.value)
    if (res && res.success) {
      ElMessage.success('投稿成功')
      emit('submit', form.value)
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
.kb-contribute-page {
  width: 100%;
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
}

.kb-contribute-inner {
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
  margin: 20px 0 0 0;
  font-size: 32px;
  font-weight: bold;
  color: #333;
  font-family: 'Microsoft YaHei', sans-serif;
  text-align: center;
}

/* 表单卡片 */
.kb-form-card {
  max-width: 1164px;
  margin: 30px auto 0 auto;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 40px;
  box-sizing: border-box;
}

/* 区块 */
.kb-section {
  margin-bottom: 0;
}
.kb-section + .kb-section {
  margin-top: 40px;
}

.kb-section-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin: 0 0 20px 0;
  font-family: 'Microsoft YaHei', sans-serif;
  text-align: left;
}

/* 表单行 */
.kb-form-row {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
}

.kb-label {
  display: inline-block;
  width: 80px;
  text-align: left;
  font-size: 20px;
  color: #333;
  flex-shrink: 0;
  font-family: 'Microsoft YaHei', sans-serif;
}

.kb-input {
  width: 751px;
}
.kb-input :deep(.el-input__wrapper) {
  height: 48px;
}
.kb-input :deep(.el-select__wrapper) {
  height: 48px;
}

/* 封面上传 */
.kb-cover-upload {
  display: inline-block;
}
.kb-cover-upload :deep(.el-upload-list) {
  display: inline-flex;
  align-items: center;
}
.kb-cover-trigger {
  width: 78px;
  height: 54px;
  border: 1px dashed #c0c4cc;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  overflow: hidden;
}
.kb-cover-plus {
  font-size: 28px;
  color: #c0c4cc;
  line-height: 1;
}

/* 备注 */
.kb-remark {
  width: 554px;
}
.kb-remark :deep(.el-textarea__inner) {
  height: 200px;
  resize: none;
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
</style>

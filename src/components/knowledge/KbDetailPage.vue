<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="kb-detail-page">
    <!-- 1. 顶部返回按钮 -->
    <div class="back-bar">
      <button class="back-btn" @click="handleBack">← 返回知识库</button>
    </div>

    <!-- 2. 标题区 -->
    <h1 class="detail-title">{{ detail.title }}</h1>

    <!-- 3. 作者时间行 -->
    <div class="author-line">
      <span>{{ detail.author }}</span>
      <span class="author-gap"></span>
      <span>{{ detail.publishTime }}</span>
    </div>

    <!-- 4. 正文容器 -->
    <div class="content-container">
      <template v-for="(item, idx) in detail.content" :key="idx">
        <p v-if="item.type === 'paragraph'" class="paragraph">{{ item.text }}</p>

        <div v-else-if="item.type === 'image'" class="image-block">
          <img :src="item.src" class="main-image" />
          <p class="caption">{{ item.caption }}</p>
        </div>

        <div v-else-if="item.type === 'section'" class="section-block">
          <h3 class="section-title">{{ item.title }}</h3>
          <p class="paragraph">{{ item.text }}</p>
          <img :src="item.image" class="section-image" />
          <p class="caption">{{ item.imageCaption }}</p>
        </div>
      </template>

      <!-- 5a. 浏览模式:操作按钮组 -->
      <div v-if="mode === 'browse'" class="action-group">
        <el-button class="action-btn" @click="handleFavorite">
          <el-icon class="action-icon"><Star /></el-icon>
          <span>收藏</span>
        </el-button>
        <el-button class="action-btn" @click="handleLike">
          <el-icon class="action-icon"><StarFilled /></el-icon>
          <span>点赞</span>
        </el-button>
      </div>
    </div>

    <!-- 5b. 浏览模式:相关扎染作品 -->
    <div v-if="mode === 'browse'" class="related-section">
      <h2 class="related-title">相关扎染作品</h2>
      <div class="related-underline"></div>
      <div class="related-works">
        <div v-for="work in relatedWorks" :key="work.id" class="work-item">
          <img :src="work.cover" class="work-cover" />
          <p class="work-title">{{ work.title }}</p>
        </div>
      </div>
    </div>

    <!-- 6. 审核模式:底部按钮 -->
    <div v-if="mode === 'review'" class="review-actions">
      <!-- 未处理:显示双按钮 -->
      <template v-if="!reviewHandled">
        <button class="review-btn reject-btn" @click="handleRejectClick">驳回</button>
        <button class="review-btn approve-btn" @click="handleApproveClick">通过</button>
      </template>
      <!-- 已通过:灰色禁用按钮 -->
      <button v-else-if="reviewHandled === 'approved'" class="review-btn handled-btn approved-btn" disabled>✓ 已通过</button>
      <!-- 已驳回:红色禁用按钮 -->
      <button v-else-if="reviewHandled === 'rejected'" class="review-btn handled-btn rejected-handled-btn" disabled>✗ 已驳回</button>
    </div>

    <!-- 7. 页脚 -->
    <div class="kb-footer">© 2025 扎染设计平台 - 知识库</div>

    <!-- 驳回弹窗 -->
    <KbRejectDialog
      v-model="rejectDialogVisible"
      :batch="false"
      :item-info="rejectItemInfo"
      @confirm="handleRejectConfirm"
      @cancel="handleRejectCancel"
    />
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Star, StarFilled } from '@element-plus/icons-vue'
import {
  fetchKbDetail,
  fetchRelatedWorks,
  approveKnowledge,
  rejectKnowledge
} from './kb-mock-data'
import KbRejectDialog from './KbRejectDialog.vue'

const props = defineProps({
  detailId: { type: String, default: '' },
  mode: { type: String, default: 'browse' }
})

const emit = defineEmits(['back', 'approve', 'reject'])

const detail = reactive({
  id: '',
  title: '',
  author: '',
  publishTime: '',
  category: '',
  content: []
})

const relatedWorks = ref([])
const rejectDialogVisible = ref(false)
const rejectItemInfo = ref({ name: '', submitter: '', submitTime: '', category: '' })
const reviewHandled = ref(null) // null | 'approved' | 'rejected'

const loadDetail = async (id) => {
  if (!id) return
  const data = await fetchKbDetail(id)
  detail.id = data.id
  detail.title = data.title
  detail.author = data.author
  detail.publishTime = data.publishTime
  detail.category = data.category
  detail.content = data.content || []
}

const loadRelated = async (id) => {
  if (!id) return
  const list = await fetchRelatedWorks(id)
  relatedWorks.value = list || []
}

const loadAll = (id) => {
  loadDetail(id)
  if (props.mode === 'browse') {
    loadRelated(id)
  }
}

onMounted(() => {
  loadAll(props.detailId)
})

watch(
  () => props.detailId,
  (newId) => {
    reviewHandled.value = null
    if (newId) loadAll(newId)
  }
)

const handleBack = () => {
  emit('back')
}

const handleFavorite = () => {
  ElMessage.success('已收藏')
}

const handleLike = () => {
  ElMessage.success('已点赞')
}

const handleRejectClick = () => {
  rejectItemInfo.value = {
    name: detail.title,
    submitter: detail.author,
    submitTime: detail.publishTime,
    category: detail.category
  }
  rejectDialogVisible.value = true
}

const handleApproveClick = async () => {
  await approveKnowledge(detail.id)
  reviewHandled.value = 'approved'
  emit('approve', detail.id)
  ElMessage.success('审核通过')
}

const handleRejectConfirm = async (reason) => {
  await rejectKnowledge(detail.id, reason)
  reviewHandled.value = 'rejected'
  emit('reject', reason)
  ElMessage.success('已驳回')
}

const handleRejectCancel = () => {
  rejectDialogVisible.value = false
}
</script>

<style scoped>
.kb-detail-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Microsoft YaHei', sans-serif;
}

/* 1. 返回按钮 */
.back-bar {
  width: 899px;
  margin-top: 0;
}

.back-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  font-family: 'Microsoft YaHei', sans-serif;
  padding: 0;
}

.back-btn:hover {
  opacity: 0.8;
}

/* 2. 标题 */
.detail-title {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  font-family: 'Microsoft YaHei', sans-serif;
  text-align: center;
  margin: 0;
  line-height: 1.4;
}

/* 3. 作者时间行 */
.author-line {
  margin-top: 16px;
  font-size: 20px;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
}

.author-gap {
  display: inline-block;
}

/* 4. 正文容器 */
.content-container {
  width: 899px;
  background: #fff;
  border-radius: 8px;
  padding: 40px;
  margin-top: 30px;
  box-sizing: border-box;
}

.paragraph {
  font-size: 16px;
  color: #333;
  line-height: 1.8;
  margin-bottom: 16px;
}

.image-block {
  margin-bottom: 16px;
}

.main-image {
  display: block;
  max-width: 678px;
  margin: 0 auto;
  border-radius: 8px;
}

.section-block {
  margin-bottom: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-top: 24px;
  margin-bottom: 12px;
  font-family: 'Microsoft YaHei', sans-serif;
}

.section-image {
  display: block;
  max-width: 432px;
  margin: 12px auto 0;
  border-radius: 8px;
}

.caption {
  font-size: 14px;
  color: #666;
  text-align: center;
  margin-top: 8px;
  margin-bottom: 0;
}

/* 5a. 操作按钮组 */
.action-group {
  display: flex;
  justify-content: center;
  margin-top: 32px;
  gap: 12px;
}

.action-btn {
  width: 88px;
  height: 44px;
}

.action-icon {
  margin-right: 4px;
}

/* 5b. 相关扎染作品 */
.related-section {
  width: 899px;
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.related-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin: 0;
  font-family: 'Microsoft YaHei', sans-serif;
}

.related-underline {
  width: 60px;
  height: 3px;
  background: #1b71b6;
  margin: 8px auto 20px;
}

.related-works {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.work-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.work-cover {
  width: 269px;
  height: 269px;
  border-radius: 8px;
  object-fit: cover;
}

.work-title {
  font-size: 14px;
  color: #666;
  text-align: center;
  margin-top: 8px;
  margin-bottom: 0;
}

/* 6. 审核模式按钮 */
.review-actions {
  width: 899px;
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 32px;
  box-sizing: border-box;
}

.review-btn {
  width: 122px;
  height: 60px;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-weight: bold;
  font-size: 18px;
  cursor: pointer;
  font-family: 'Microsoft YaHei', sans-serif;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.review-btn:hover {
  opacity: 0.9;
}

.reject-btn {
  background: #b94d4d;
}

.approve-btn {
  background: #7acd73;
}

.handled-btn {
  width: 122px;
  height: 60px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  cursor: not-allowed;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.approved-btn {
  background: #ccc;
}

.rejected-handled-btn {
  background: #b94d4d;
}

/* 7. 页脚 */
.kb-footer {
  width: 100%;
  height: 273px;
  background: #fffdfa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #666;
  margin-top: 40px;
  font-family: 'Microsoft YaHei', sans-serif;
}
</style>

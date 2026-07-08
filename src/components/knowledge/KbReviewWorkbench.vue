<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="kb-workbench">
    <!-- 1. 顶部返回按钮 -->
    <div class="back-bar">
      <button class="back-btn" @click="handleBack">← 返回知识库</button>
    </div>

    <!-- 2. Banner -->
    <section class="workbench-banner">
      <div class="banner-mask"></div>
      <h1 class="banner-title">审核工作台</h1>
    </section>

    <!-- 3. Tab + 表格区 -->
    <section class="workbench-main">
      <div class="tabs">
        <div class="tab-item" :class="{ active: activeTab === 'knowledge' }" @click="switchTab('knowledge')">知识条目审核</div>
        <div class="tab-item" :class="{ active: activeTab === 'qualification' }" @click="switchTab('qualification')">资质申请审核</div>
      </div>

      <!-- 知识条目审核表格 -->
      <div v-if="activeTab === 'knowledge'" class="table-wrap" v-loading="loading">
        <el-table :data="knowledgeList" stripe style="width: 100%">
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column prop="title" label="标题" min-width="200" />
          <el-table-column prop="submitter" label="投稿人" width="120" />
          <el-table-column prop="category" label="分类" width="120" />
          <el-table-column prop="submitTime" label="提交时间" width="180" />
          <el-table-column label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === '已审核' ? 'success' : 'info'">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button type="success" size="small" @click="handleApproveKnowledge(row)">通过</el-button>
              <el-button type="primary" link size="small" @click="handleViewDetail(row)">查看详情</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 资质申请审核表格 -->
      <div v-else-if="activeTab === 'qualification'" class="table-wrap" v-loading="loading">
        <el-table :data="qualificationList" stripe style="width: 100%">
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column label="头像" width="80" align="center">
            <template #default="{ row }">
              <img :src="row.avatar" alt="头像" class="avatar-img" />
            </template>
          </el-table-column>
          <el-table-column prop="applicantName" label="申请人昵称" width="160" />
          <el-table-column prop="category" label="分类" width="180" />
          <el-table-column prop="submitTime" label="提交时间" width="180" />
          <el-table-column label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === '已审核' ? 'success' : 'info'">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button type="success" size="small" @click="handleApproveQualification(row)">通过</el-button>
              <el-button type="danger" size="small" @click="handleRejectQualification(row)">驳回</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </section>

    <!-- 4. 页脚 -->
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
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import {
  fetchReviewWorkbenchList,
  fetchQualificationReviewList,
  approveKnowledge,
  approveQualification,
  rejectQualification
} from './kb-mock-data'
import KbRejectDialog from './KbRejectDialog.vue'

const emit = defineEmits(['back', 'enter-detail'])

const activeTab = ref('knowledge')
const loading = ref(false)
const knowledgeList = ref([])
const qualificationList = ref([])
const rejectDialogVisible = ref(false)
const rejectItemInfo = ref({ name: '', submitter: '', submitTime: '', category: '' })
const currentRejectId = ref('')

const loadKnowledgeList = async () => {
  loading.value = true
  try {
    knowledgeList.value = await fetchReviewWorkbenchList()
  } finally {
    loading.value = false
  }
}

const loadQualificationList = async () => {
  loading.value = true
  try {
    qualificationList.value = await fetchQualificationReviewList()
  } finally {
    loading.value = false
  }
}

const switchTab = (tab) => {
  activeTab.value = tab
  if (tab === 'knowledge' && knowledgeList.value.length === 0) loadKnowledgeList()
  if (tab === 'qualification' && qualificationList.value.length === 0) loadQualificationList()
}

const handleBack = () => {
  emit('back')
}

const handleApproveKnowledge = async (row) => {
  await approveKnowledge(row.id)
  ElMessage.success('审核通过')
  loadKnowledgeList()
}

const handleViewDetail = (row) => {
  emit('enter-detail', row.id, 'review')
}

const handleApproveQualification = async (row) => {
  await approveQualification(row.id)
  ElMessage.success('资质审核通过')
  loadQualificationList()
}

const handleRejectQualification = (row) => {
  currentRejectId.value = row.id
  rejectItemInfo.value = {
    name: row.applicantName,
    submitter: row.applicantName,
    submitTime: row.submitTime,
    category: row.category
  }
  rejectDialogVisible.value = true
}

const handleRejectConfirm = async (reason) => {
  await rejectQualification(currentRejectId.value, reason)
  ElMessage.success('已驳回')
  rejectDialogVisible.value = false
  loadQualificationList()
}

const handleRejectCancel = () => {
  rejectDialogVisible.value = false
}

onMounted(() => {
  loadKnowledgeList()
})
</script>

<style scoped>
.kb-workbench {
  width: 100%;
  font-family: 'Microsoft YaHei', sans-serif;
}

/* 返回按钮 */
.back-bar {
  width: 1164px;
  margin: 0 auto;
  padding: 20px 0 0;
  box-sizing: border-box;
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

/* Banner */
.workbench-banner {
  position: relative;
  width: 100%;
  height: 393px;
  border-radius: 8px;
  overflow: hidden;
  background: linear-gradient(135deg, #4a7bab, #7399c2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
}
.banner-mask {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.25) 100%);
  pointer-events: none;
}
.banner-title {
  position: relative;
  z-index: 1;
  font-size: 40px;
  color: #fff;
  font-weight: 700;
  letter-spacing: 8px;
  margin: 0;
  text-shadow: 0 2px 12px rgba(0,0,0,0.2);
}

/* 主内容区 */
.workbench-main {
  max-width: 1164px;
  margin: 30px auto 0;
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-sizing: border-box;
}

/* Tab */
.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.tab-item {
  width: 160px;
  height: 41px;
  line-height: 41px;
  text-align: center;
  border-radius: 8px;
  background: #f9f9f9;
  border: 1px solid #ededed;
  color: #333;
  font-size: 15px;
  cursor: pointer;
  box-sizing: border-box;
  transition: all 0.2s;
  user-select: none;
}
.tab-item:hover {
  background: #f0f0f0;
}
.tab-item.active {
  background: #456495;
  color: #fff;
  border-color: #456495;
}

/* 表格 */
.table-wrap {
  width: 100%;
}

/* 头像 */
.avatar-img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  display: inline-block;
  vertical-align: middle;
  background: #f0f0f0;
}

/* 页脚 */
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

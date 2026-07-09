<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="kb-applications">
    <!-- 1. 顶部返回按钮 -->
    <div class="back-bar">
      <button class="back-btn" @click="handleBack">← 返回知识库</button>
    </div>

    <!-- 2. 主标题 -->
    <h1 class="page-title">申请与投稿</h1>

    <!-- 3. 表格区 -->
    <section class="apps-main">
      <div class="table-wrap" v-loading="loading">
        <el-table :data="applicationList" stripe style="width: 100%">
          <el-table-column type="index" label="序号" width="70" align="center" />
          <el-table-column prop="title" label="标题" min-width="220" />
          <el-table-column prop="category" label="分类" width="140" />
          <el-table-column prop="submitTime" label="提交时间" width="180" />
          <el-table-column label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="rejectReason" label="驳回原因" min-width="200" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row.rejectReason">{{ row.rejectReason }}</span>
              <span v-else class="empty-text">—</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120" fixed="right">
            <template #default="{ row }">
              <el-button v-if="row.status === '已驳回'" type="warning" link size="small" @click="handleResubmit(row)">重新提交</el-button>
              <el-button v-else type="primary" link size="small" @click="handleView(row)">查看</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </section>

    <!-- 4. 页脚 -->
    <div class="kb-footer">© 2025 扎染设计平台 - 知识库</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchMyApplications } from './kb-mock-data'

const emit = defineEmits(['back'])

const loading = ref(false)
const applicationList = ref([])

const loadList = async () => {
  loading.value = true
  try {
    applicationList.value = await fetchMyApplications()
  } finally {
    loading.value = false
  }
}

const getStatusType = (status) => {
  if (status === '已审核') return 'success'
  if (status === '已驳回') return 'danger'
  return 'info'
}

const handleBack = () => {
  emit('back')
}

const handleResubmit = (row) => {
  ElMessage.info('重新提交功能待后端对接')
}

const handleView = (row) => {
  ElMessage.info('查看详情功能待后端对接')
}

onMounted(() => {
  loadList()
})
</script>

<style scoped>
.kb-applications {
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

/* 主标题 */
.page-title {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  font-family: 'Microsoft YaHei', sans-serif;
  text-align: center;
  margin: 20px 0 0;
  line-height: 1.4;
}

/* 主内容区 */
.apps-main {
  max-width: 1164px;
  margin: 30px auto 0;
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-sizing: border-box;
}

/* 表格 */
.table-wrap {
  width: 100%;
}

/* 空文本 */
.empty-text {
  color: #ccc;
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

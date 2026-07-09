<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <el-dialog
    :model-value="modelValue"
    @update:model-value="handleVisibleChange"
    :show-close="false"
    :close-on-click-modal="false"
    align-center
    append-to-body
    class="kb-reject-dialog"
  >
    <div class="dialog-content" :style="{ height: batch ? '367px' : '475px' }">
      <div v-if="!batch" class="info-section">
        <div class="info-line">名称:{{ itemInfo?.name }}</div>
        <div class="info-line">提交人:{{ itemInfo?.submitter }}</div>
        <div class="info-line">提交时间:{{ itemInfo?.submitTime }}</div>
        <div class="info-line">分类:{{ itemInfo?.category }}</div>
      </div>
      <div class="reason-label">请填写驳回理由:</div>
      <el-input
        v-model="reason"
        type="textarea"
        resize="none"
        class="reason-input"
        :class="{ 'is-error': showError }"
      />
      <div v-if="showError" class="error-tip">请填写驳回理由</div>
      <div class="footer">
        <button class="btn cancel-btn" @click="handleCancel">取消</button>
        <button class="btn confirm-btn" @click="handleConfirm">确认</button>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  batch: { type: Boolean, default: false },
  itemInfo: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const reason = ref('')
const showError = ref(false)

watch(
  () => props.modelValue,
  (val) => {
    if (!val) {
      reason.value = ''
      showError.value = false
    }
  }
)

const handleVisibleChange = (val) => {
  emit('update:modelValue', val)
}

const handleCancel = () => {
  emit('cancel')
  reason.value = ''
  showError.value = false
  emit('update:modelValue', false)
}

const handleConfirm = () => {
  if (!reason.value.trim()) {
    showError.value = true
    return
  }
  emit('confirm', reason.value)
  reason.value = ''
  showError.value = false
  emit('update:modelValue', false)
}
</script>

<style scoped>
.kb-reject-dialog :deep(.el-dialog) {
  width: 612px;
  border-radius: 10px;
  background: #fffefe;
  margin: 0;
  overflow: hidden;
}

.kb-reject-dialog :deep(.el-dialog__header) {
  display: none;
  padding: 0;
  margin: 0;
}

.kb-reject-dialog :deep(.el-dialog__body) {
  padding: 0;
}

.dialog-content {
  box-sizing: border-box;
  padding: 30px 59px;
  display: flex;
  flex-direction: column;
  background: #fffefe;
}

.info-section {
  display: flex;
  flex-direction: column;
}

.info-line {
  font-size: 16px;
  color: #333;
  line-height: 27px;
  height: 27px;
}

.reason-label {
  font-size: 16px;
  color: #333;
  margin-top: 16px;
  line-height: 24px;
}

.reason-input {
  width: 494px;
  margin-top: 8px;
}

.reason-input :deep(.el-textarea__inner) {
  background: #efefef;
  border: 1px solid #dcdcdc;
  border-radius: 8px;
  height: 184px;
  resize: none;
  width: 100%;
  box-sizing: border-box;
  font-family: inherit;
  font-size: 14px;
  color: #333;
  box-shadow: none;
}

.reason-input :deep(.el-textarea__inner:focus) {
  border-color: #dcdcdc;
  box-shadow: none;
}

.reason-input.is-error :deep(.el-textarea__inner) {
  border-color: #f56c6c;
}

.error-tip {
  width: 494px;
  color: #f56c6c;
  font-size: 12px;
  line-height: 18px;
  margin-top: 4px;
}

.footer {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: auto;
  padding-top: 24px;
}

.btn {
  width: 104px;
  height: 47px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-family: inherit;
  padding: 0;
}

.cancel-btn {
  background: #f0f0f0;
  color: #000;
}

.confirm-btn {
  background: #1b71b6;
  color: #fff;
}

.btn:hover {
  opacity: 0.9;
}
</style>

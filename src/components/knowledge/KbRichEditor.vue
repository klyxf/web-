<!-- 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除 -->
<template>
  <div class="kb-rich-editor" :class="{ 'is-fullscreen': isFullscreen }">
    <div class="kb-toolbar">
      <button
        v-for="tool in formatTools"
        :key="tool.cmd"
        class="kb-tool-btn"
        :title="tool.title"
        @mousedown.prevent
        @click="execFormat(tool.cmd)"
        v-html="tool.html"
      ></button>

      <el-select
        v-model="fontValue"
        class="kb-font-select"
        size="small"
        placeholder="字体"
        @change="handleFont"
      >
        <el-option
          v-for="f in fontOptions"
          :key="f.value"
          :label="f.label"
          :value="f.value"
        />
      </el-select>

      <el-select
        v-model="sizeValue"
        class="kb-size-select"
        size="small"
        placeholder="字号"
        @change="handleFontSize"
      >
        <el-option
          v-for="s in sizeOptions"
          :key="s.value"
          :label="s.label"
          :value="s.value"
        />
      </el-select>

      <button
        class="kb-tool-btn"
        :title="isFullscreen ? '退出全屏' : '全屏'"
        @mousedown.prevent
        @click="toggleFullscreen"
        v-html="fullscreenIcon"
      ></button>
    </div>

    <div
      ref="editorRef"
      class="kb-editor-area"
      contenteditable="true"
      data-placeholder="请输入内容..."
      @input="handleInput"
      @keyup="saveSelection"
      @mouseup="saveSelection"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const editorRef = ref(null)
const isFullscreen = ref(false)
const fontValue = ref('')
const sizeValue = ref(null)

let savedRange = null

const fontOptions = [
  { label: '微软雅黑', value: '微软雅黑' },
  { label: '宋体', value: '宋体' },
  { label: '黑体', value: '黑体' },
  { label: '仿宋', value: '仿宋' }
]

const sizeOptions = [14, 16, 18, 20, 24].map((v) => ({
  label: String(v),
  value: v
}))

const svgWrap = (inner) =>
  `<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor">${inner}</svg>`

const formatTools = [
  { cmd: 'bold', title: '加粗', html: '<span style="font-weight:700;font-size:14px;">B</span>' },
  { cmd: 'italic', title: '斜体', html: '<span style="font-style:italic;font-family:serif;font-size:14px;">I</span>' },
  { cmd: 'underline', title: '下划线', html: '<span style="text-decoration:underline;font-size:14px;">U</span>' },
  { cmd: 'insertUnorderedList', title: '无序列表', html: svgWrap('<circle cx="2" cy="4" r="1.1"/><rect x="5" y="3.4" width="9" height="1.2"/><circle cx="2" cy="8" r="1.1"/><rect x="5" y="7.4" width="9" height="1.2"/><circle cx="2" cy="12" r="1.1"/><rect x="5" y="11.4" width="9" height="1.2"/>') },
  { cmd: 'insertOrderedList', title: '有序列表', html: svgWrap('<text x="0" y="5.4" font-size="4.6" font-family="sans-serif">1</text><rect x="5" y="3.4" width="9" height="1.2"/><text x="0" y="9.4" font-size="4.6" font-family="sans-serif">2</text><rect x="5" y="7.4" width="9" height="1.2"/><text x="0" y="13.4" font-size="4.6" font-family="sans-serif">3</text><rect x="5" y="11.4" width="9" height="1.2"/>') },
  { cmd: 'justifyLeft', title: '左对齐', html: svgWrap('<rect x="1" y="3" width="14" height="1.4"/><rect x="1" y="7.3" width="9" height="1.4"/><rect x="1" y="11.6" width="12" height="1.4"/>') },
  { cmd: 'justifyCenter', title: '居中对齐', html: svgWrap('<rect x="1" y="3" width="14" height="1.4"/><rect x="3.5" y="7.3" width="9" height="1.4"/><rect x="2" y="11.6" width="12" height="1.4"/>') },
  { cmd: 'justifyRight', title: '右对齐', html: svgWrap('<rect x="1" y="3" width="14" height="1.4"/><rect x="6" y="7.3" width="9" height="1.4"/><rect x="3" y="11.6" width="12" height="1.4"/>') }
]

const fullscreenIcon = svgWrap('<path d="M2 2 H6 M2 2 V6 M14 2 H10 M14 2 V6 M2 14 H6 M2 14 V10 M14 14 H10 M14 14 V10" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>')

const syncContent = () => {
  if (editorRef.value) {
    emit('update:modelValue', editorRef.value.innerHTML)
  }
}

const execFormat = (cmd) => {
  if (!editorRef.value) return
  editorRef.value.focus()
  document.execCommand(cmd, false, null)
  syncContent()
}

const handleFont = (val) => {
  if (!editorRef.value || !val) return
  restoreSelection()
  editorRef.value.focus()
  document.execCommand('styleWithCSS', false, true)
  document.execCommand('fontName', false, val)
  syncContent()
}

const handleFontSize = (val) => {
  if (!editorRef.value || !val) return
  restoreSelection()
  editorRef.value.focus()
  // execCommand fontSize 仅支持 1-7，先创建 font[size=7] 再改写为精确像素
  document.execCommand('styleWithCSS', false, false)
  document.execCommand('fontSize', false, '7')
  document.execCommand('styleWithCSS', false, true)
  const fonts = editorRef.value.querySelectorAll('font[size="7"]')
  fonts.forEach((el) => {
    el.removeAttribute('size')
    el.style.fontSize = val + 'px'
  })
  syncContent()
}

const handleInput = () => {
  syncContent()
}

const saveSelection = () => {
  const sel = window.getSelection()
  if (sel && sel.rangeCount > 0 && editorRef.value && editorRef.value.contains(sel.anchorNode)) {
    savedRange = sel.getRangeAt(0).cloneRange()
  }
}

const restoreSelection = () => {
  if (!editorRef.value) return
  editorRef.value.focus()
  if (savedRange) {
    const sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(savedRange)
  }
}

const toggleFullscreen = () => {
  isFullscreen.value = !isFullscreen.value
}

onMounted(() => {
  // 让字体/字号等以 CSS 方式应用
  document.execCommand('styleWithCSS', false, true)
  if (props.modelValue && editorRef.value) {
    editorRef.value.innerHTML = props.modelValue
  }
})
</script>

<style scoped>
.kb-rich-editor {
  width: 879px;
  background: #fff;
  border-radius: 9px;
  border: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
.kb-rich-editor.is-fullscreen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  width: 100%;
  height: 100%;
  border-radius: 0;
  border: none;
}
.kb-toolbar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  background: #f5f5f5;
  border-radius: 9px 9px 0 0;
  flex-wrap: wrap;
}
.kb-rich-editor.is-fullscreen .kb-toolbar {
  border-radius: 0;
}
.kb-tool-btn {
  width: 26px;
  height: 26px;
  background: #fff;
  border: 1px solid #1b71b6;
  border-radius: 3px;
  color: #1b71b6;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  font-size: 13px;
  line-height: 1;
  transition: background-color 0.15s, color 0.15s;
}
.kb-tool-btn:hover {
  background: #1b71b6;
  color: #fff;
}
.kb-font-select {
  width: 110px;
}
.kb-size-select {
  width: 80px;
}
.kb-editor-area {
  min-height: 800px;
  padding: 16px;
  font-size: 16px;
  color: #333;
  outline: none;
  overflow-y: auto;
  line-height: 1.6;
  box-sizing: border-box;
}
.kb-editor-area:empty::before {
  content: attr(data-placeholder);
  color: #bbb;
  pointer-events: none;
}
</style>

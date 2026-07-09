<template>
  <div class="sketch-page">
    <!-- 标题区域 -->
    <div class="title-bar">草图创作</div>

    <!-- 编辑工具栏 -->
    <div class="edit-toolbar">
      <div class="toolbar-menus">
        <span v-for="menu in menus" :key="menu" class="toolbar-menu">{{ menu }}</span>
      </div>
      <div class="toolbar-center">
        <span class="draft-name">蓝链扎染纹样-草稿01</span>
        <el-icon class="edit-icon"><Edit /></el-icon>
      </div>
      <div class="toolbar-right">
        <el-button
          :type="showAIPanel ? 'primary' : ''"
          size="small"
          @click="showAIPanel = !showAIPanel"
        >
          <el-icon><MagicStick /></el-icon> AI 生成
        </el-button>
      </div>
    </div>

    <!-- 画笔属性栏 -->
    <div class="brush-bar">
      <span class="brush-bar-label">笔刷</span>
      <div class="brush-colors">
        <div
          v-for="c in palette"
          :key="c"
          class="color-swatch"
          :style="{ background: c }"
          :class="{ active: penColor === c }"
          @click="penColor = c"
        ></div>
        <input
          type="color"
          :value="penColor"
          @input="penColor = $event.target.value"
          class="color-picker-input"
          title="更多颜色"
        />
      </div>
      <span class="color-hex">{{ penColor }}</span>
      <div class="brush-size-slider">
        <span>粗细</span>
        <el-slider v-model="penSize" :min="1" :max="30" size="small" style="width:100px" />
        <span class="size-val">{{ penSize }}px</span>
      </div>
      <div class="brush-actions">
        <el-button size="small" @click="undo"><el-icon><RefreshLeft /></el-icon></el-button>
        <el-button size="small" @click="redo"><el-icon><RefreshRight /></el-icon></el-button>
        <el-button size="small" @click="clearCanvas"><el-icon><Delete /></el-icon></el-button>
        <el-button size="small" @click="saveToPNG"><el-icon><Download /></el-icon></el-button>
      </div>
    </div>

    <!-- 主体工作区 -->
    <div class="workspace">
      <!-- 左侧工具栏 -->
      <aside class="left-tools">
        <div
          v-for="t in tools"
          :key="t.key"
          class="tool-item"
          :class="{ active: activeTool === t.key }"
          @click="activeTool = t.key"
        >
          <el-icon :size="22" :color="activeTool === t.key ? '#7399C2' : '#8c8c8c'">
            <component :is="t.icon" />
          </el-icon>
          <span class="tool-label">{{ t.label }}</span>
        </div>
      </aside>

      <!-- 中央画布 -->
      <div class="canvas-area" :class="{ 'has-panel': showAIPanel }">
        <div class="canvas-wrapper">
          <canvas
            ref="canvasRef"
            :width="1000"
            :height="650"
            @mousedown="startDraw"
            @mousemove="drawing"
            @mouseup="stopDraw"
            @mouseleave="stopDraw"
            @touchstart.prevent="startDrawTouch"
            @touchmove.prevent="drawingTouch"
            @touchend.prevent="stopDraw"
            class="draw-canvas"
          ></canvas>
          <div v-if="!hasDrawn" class="canvas-placeholder">
            <p class="placeholder-main">开始创作您的扎染草图</p>
            <p class="placeholder-sub">选择左侧工具开始绘制，或点击AI生成自动生成扎染纹样</p>
          </div>
        </div>
      </div>

      <!-- AI 生成侧栏 -->
      <transition name="slide">
        <aside v-if="showAIPanel" class="ai-panel">
          <div class="ai-block">
            <div class="ai-block-title">正向提示词</div>
            <el-input
              v-model="aiParams.positive"
              type="textarea"
              :rows="3"
              placeholder="描述您想要的扎染图案，如：螺旋纹、渐变靛蓝、传统梅纹样、不规则边缘..."
              class="ai-textarea"
            />
          </div>
          <div class="ai-block">
            <div class="ai-block-title">负向提示词</div>
            <el-input
              v-model="aiParams.negative"
              placeholder="不想要的元素，如噪点、鲜艳色彩、硬边缘、现代几何图形"
              size="default"
            />
          </div>
          <div class="ai-block">
            <div class="ai-block-title">工艺参数</div>
            <div class="param-row"><label>浸染道数</label><el-select v-model="aiParams.dyeCount" size="small" style="width:100px"><el-option label="1 道" :value="1" /><el-option label="2 道" :value="2" /><el-option label="3 道" :value="3" /><el-option label="4 道" :value="4" /></el-select></div>
            <div class="param-row"><label>噪声强度</label><div class="slider-row"><span class="slider-marks">0%</span><el-slider v-model="aiParams.noise" :min="0" :max="1" :step="0.01" size="small" style="flex:1;margin:0 8px" /><span class="slider-marks">85%</span></div></div>
            <div class="param-row"><label>分块数</label><el-select v-model="aiParams.patchMode" size="small" style="width:100px"><el-option label="1" :value="1" /><el-option label="2" :value="2" /><el-option label="4" :value="4" /><el-option label="8" :value="8" /></el-select></div>
            <el-checkbox v-model="aiParams.reuseParams" size="small" class="ai-check">使用上一轮参数</el-checkbox>
          </div>
          <div class="ai-block">
            <div class="ai-block-title">风格参考</div>
            <el-checkbox v-model="aiParams.enableStyleRef" size="small" class="ai-check">启用风格参考</el-checkbox>
            <div class="style-refs">
              <div v-for="(ref, idx) in aiParams.styleRefs" :key="idx" class="style-ref-card" @click="uploadStyleRef(idx)">
                <img v-if="ref" :src="ref" alt="ref" /><el-icon v-else :size="20"><Plus /></el-icon>
              </div>
            </div>
          </div>
          <div class="ai-block">
            <div class="ai-block-title">生成基底</div>
            <el-checkbox v-model="aiParams.baseLayer" size="small" class="ai-check">基于当前选中图层</el-checkbox>
            <el-checkbox v-model="aiParams.textOnly" size="small" class="ai-check">仅使用文字提示词</el-checkbox>
          </div>
          <div class="ai-bottom-bar">
            <el-button class="gen-btn disabled" disabled size="default"><el-icon><MagicStick /></el-icon> 开始生成</el-button>
            <el-button :type="aiGenerating ? 'primary' : ''" size="default" @click="stopAI" :disabled="!aiGenerating"><el-icon><VideoPause /></el-icon> 停止任务</el-button>
          </div>
        </aside>
      </transition>
    </div>

    <footer class="page-footer">
      <img src="@/assets/footer-bg.png" alt="" class="footer-bg" />
      <div class="footer-links">
        <span>更多产品</span><span>|</span><span>关于我们</span><span>|</span><span>联系我们</span><span>|</span><span>其他</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Edit, MagicStick, VideoPause, Plus, RefreshLeft, RefreshRight, Delete, Download,
  Pointer, Brush, EditPen, Crop, BrushFilled,
  Aim, Document, Picture, ZoomIn
} from '@element-plus/icons-vue'

const menus = ['文件', '视图', '编辑', '帮助']

const tools = [
  { key: 'select',   label: '选择', icon: Pointer },
  { key: 'brush',    label: '画笔', icon: Brush },
  { key: 'pen',      label: '钢笔', icon: EditPen },
  { key: 'eraser',   label: '橡皮擦', icon: Delete },
  { key: 'shape',    label: '形状', icon: Crop },
  { key: 'fill',     label: '填充', icon: BrushFilled },
  { key: 'eyedrop',  label: '吸管', icon: Aim },
  { key: 'text',     label: '文字', icon: Document },
  { key: 'image',    label: '图片', icon: Picture },
  { key: 'zoom',     label: '缩放', icon: ZoomIn }
]

const activeTool = ref('brush')
const showAIPanel = ref(false)
const aiGenerating = ref(false)
const hasDrawn = ref(false)
const penColor = ref('#2c3e50')
const penSize = ref(3)
const palette = ['#2c3e50', '#e74c3c', '#e67e22', '#f1c40f', '#27ae60', '#3498db', '#9b59b6', '#7399C2', '#ecf0f1', '#000000', '#ffffff']

const aiParams = reactive({
  positive: '', negative: '', dyeCount: 1, noise: 0.3, patchMode: 1,
  reuseParams: false, enableStyleRef: false, styleRefs: [null, null, null],
  baseLayer: false, textOnly: false
})

const canvasRef = ref(null)
let isDrawing = false
const historyStack = []
const redoStack = []

function initCanvas() {
  const c = canvasRef.value
  if (!c) return
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  historyStack.length = 0
  redoStack.length = 0
  saveSnapshot()
}

function saveSnapshot() {
  const c = canvasRef.value
  if (!c) return
  historyStack.push(c.toDataURL())
  if (historyStack.length > 50) historyStack.shift()
  redoStack.length = 0
}

function restoreSnapshot(imgData) {
  const c = canvasRef.value
  const ctx = c.getContext('2d')
  const img = new Image()
  img.src = imgData
  img.onload = () => { ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0) }
}

function undo() {
  if (historyStack.length <= 1) return
  redoStack.push(historyStack.pop())
  restoreSnapshot(historyStack[historyStack.length - 1])
}

function redo() {
  if (redoStack.length === 0) return
  historyStack.push(redoStack.pop())
  restoreSnapshot(historyStack[historyStack.length - 1])
}

function clearCanvas() {
  const c = canvasRef.value
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, c.width, c.height)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, c.width, c.height)
  saveSnapshot()
  hasDrawn.value = false
  ElMessage.success('画布已清空')
}

function saveToPNG() {
  const c = canvasRef.value
  const link = document.createElement('a')
  link.download = `zr_${Date.now()}.png`
  link.href = c.toDataURL('image/png')
  link.click()
  ElMessage.success('已保存')
}

const DRAW_TOOLS = ['brush', 'pen', 'eraser']

function getPos(e) {
  const c = canvasRef.value
  const rect = c.getBoundingClientRect()
  return { x: (e.clientX - rect.left) * (c.width / rect.width), y: (e.clientY - rect.top) * (c.height / rect.height) }
}
function getPosTouch(e) {
  const c = canvasRef.value
  const rect = c.getBoundingClientRect()
  const t = e.touches[0]
  return { x: (t.clientX - rect.left) * (c.width / rect.width), y: (t.clientY - rect.top) * (c.height / rect.height) }
}

function startDraw(e) {
  if (!DRAW_TOOLS.includes(activeTool.value)) return
  const pos = getPos(e)
  isDrawing = true
  const ctx = canvasRef.value.getContext('2d')
  ctx.beginPath(); ctx.moveTo(pos.x, pos.y)
}
function drawing(e) {
  if (!isDrawing) return
  const pos = getPos(e)
  const ctx = canvasRef.value.getContext('2d')
  ctx.strokeStyle = activeTool.value === 'eraser' ? '#ffffff' : penColor.value
  ctx.lineWidth = activeTool.value === 'eraser' ? penSize.value * 3 : penSize.value
  ctx.lineTo(pos.x, pos.y); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(pos.x, pos.y)
  if (!hasDrawn.value) hasDrawn.value = true
}
function stopDraw() { if (isDrawing) { isDrawing = false; saveSnapshot() } }

function startDrawTouch(e) {
  if (!DRAW_TOOLS.includes(activeTool.value)) return
  const pos = getPosTouch(e)
  isDrawing = true
  const ctx = canvasRef.value.getContext('2d')
  ctx.beginPath(); ctx.moveTo(pos.x, pos.y)
}
function drawingTouch(e) {
  if (!isDrawing) return
  const pos = getPosTouch(e)
  const ctx = canvasRef.value.getContext('2d')
  ctx.strokeStyle = activeTool.value === 'eraser' ? '#ffffff' : penColor.value
  ctx.lineWidth = activeTool.value === 'eraser' ? penSize.value * 3 : penSize.value
  ctx.lineTo(pos.x, pos.y); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(pos.x, pos.y)
  if (!hasDrawn.value) hasDrawn.value = true
}

function uploadStyleRef(idx) {
  const input = document.createElement('input')
  input.type = 'file'; input.accept = 'image/*'
  input.onchange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => { aiParams.styleRefs[idx] = ev.target.result }
    reader.readAsDataURL(file)
  }
  input.click()
}

function stopAI() { aiGenerating.value = false }

onMounted(() => nextTick(initCanvas))
</script>

<style scoped>
.sketch-page { display: flex; flex-direction: column; width: 100%; background: #f0f2f5; }

/* 标题 */
.title-bar { height: 90px; background: #fff; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700; color: #1a1a1a; letter-spacing: 4px; flex-shrink: 0; }

/* 编辑工具栏 */
.edit-toolbar { height: 70px; background: #fff; border-bottom: 1px solid #e4e7ed; display: flex; align-items: center; padding: 0 20px; gap: 24px; flex-shrink: 0; }
.toolbar-menus { display: flex; gap: 20px; }
.toolbar-menu { font-size: 14px; color: #555; cursor: pointer; padding: 4px 6px; border-radius: 4px; transition: background 0.15s; }
.toolbar-center { display: flex; align-items: center; gap: 6px; font-size: 14px; color: #333; font-weight: 500; }
.edit-icon { color: #909399; cursor: pointer; }
.toolbar-right { margin-left: auto; }

/* 画笔属性栏 */
.brush-bar { height: 48px; background: #fff; border-bottom: 1px solid #e8eaed; display: flex; align-items: center; padding: 0 16px; gap: 14px; flex-shrink: 0; }
.brush-bar-label { font-size: 13px; font-weight: 600; color: #333; flex-shrink: 0; }
.brush-colors { display: flex; align-items: center; gap: 4px; }
.color-swatch { width: 22px; height: 22px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; transition: transform 0.1s; flex-shrink: 0; }
.color-swatch:hover { transform: scale(1.2); }
.color-swatch.active { border-color: #333; }
.color-picker-input { width: 22px; height: 22px; border: none; border-radius: 50%; padding: 0; cursor: pointer; }
.color-hex { font-size: 11px; color: #999; font-family: monospace; min-width: 54px; }
.brush-size-slider { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #555; }
.size-val { font-size: 12px; color: #999; min-width: 30px; }
.brush-actions { display: flex; align-items: center; gap: 4px; margin-left: auto; }

/* 工作区 */
.workspace { display: flex; flex: 1; min-height: 0; }

/* 左侧工具 */
.left-tools { width: 80px; background: #fff; border-right: 1px solid #e8eaed; display: flex; flex-direction: column; align-items: center; padding: 12px 0; gap: 4px; }
.tool-item { width: 64px; height: 64px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; border-radius: 8px; cursor: pointer; transition: background 0.15s; }
.tool-item:hover { background: #f0f2f5; }
.tool-item.active { background: #e6f0ff; outline: 1px solid #7399C2; }
.tool-label { font-size: 10px; color: #8c8c8c; }

/* 画布 */
.canvas-area { flex: 1; background: #F5F3EF; display: flex; align-items: center; justify-content: center; padding: 24px; }
.canvas-wrapper { position: relative; display: inline-block; }
.draw-canvas { background: #fff; border-radius: 10px; box-shadow: 0 2px 16px rgba(0,0,0,0.08); display: block; max-width: 100%; }
.canvas-placeholder { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; border-radius: 10px; }
.placeholder-main { font-size: 18px; color: #b0b0b0; font-weight: 500; margin: 0; }
.placeholder-sub { font-size: 13px; color: #c8c8c8; margin: 8px 0 0; }

/* AI 侧栏 */
.ai-panel { width: 260px; background: #fff; border-left: 1px solid #e8eaed; display: flex; flex-direction: column; overflow-y: auto; flex-shrink: 0; text-align: left; }
.slide-enter-active, .slide-leave-active { transition: width 0.3s, opacity 0.3s; overflow: hidden; }
.slide-enter-from, .slide-leave-to { width: 0; opacity: 0; }
.ai-block { padding: 14px 14px 0; border-bottom: 1px solid #f0f0f0; text-align: left; }
.ai-block:last-of-type { border-bottom: none; }
.ai-block-title { font-size: 13px; font-weight: 600; color: #333; margin-bottom: 8px; text-align: left; }
.ai-textarea :deep(textarea) { border-color: #7399C2; }
.param-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; font-size: 13px; color: #555; text-align: left; }
.slider-row { display: flex; align-items: center; flex: 1; margin-left: 8px; }
.slider-marks { font-size: 11px; color: #999; }
.ai-check { margin-top: 6px; display: block; font-size: 13px; text-align: left; }
.style-refs { display: flex; gap: 8px; margin-top: 8px; }
.style-ref-card { width: 64px; height: 64px; background: #f5f5f5; border-radius: 6px; border: 1px dashed #d0d0d0; display: flex; align-items: center; justify-content: center; cursor: pointer; overflow: hidden; }
.style-ref-card img { width: 100%; height: 100%; object-fit: cover; }
.ai-bottom-bar { position: sticky; bottom: 0; background: #fff; padding: 12px 14px; border-top: 1px solid #e8eaed; display: flex; gap: 10px; margin-top: auto; }
.gen-btn.disabled { background: #e8e8e8; color: #b0b0b0; cursor: not-allowed; flex: 1; }

/* 页脚 */
.page-footer { position: relative; width: 100%; margin-top: auto; overflow: hidden; }
.footer-bg { width: 100%; display: block; }
.footer-links { position: absolute; bottom: 150px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 16px; font-size: 16px; color: #606266; z-index: 1; }
.footer-links span { cursor: pointer; transition: color 0.3s; }
.footer-links span:not(:nth-child(2n)):hover { color: #52a4e5; }

@media (max-width: 900px) {
  .left-tools { width: 56px; } .tool-item { width: 44px; height: 44px; }
  .edit-toolbar { height: 50px; } .title-bar { height: 60px; font-size: 18px; }
  .brush-bar { height: 40px; gap: 8px; }
}
</style>

<template>
  <div class="detail-page">
    <!-- 返回按钮 -->
    <div class="detail-topbar">
      <el-button @click="$router.push('/works-square')" :icon="ArrowLeft" text size="default">返回作品广场</el-button>
    </div>

    <div v-if="work" class="detail-layout">
      <!-- ======== 左栏：主内容区 ======== -->
      <div class="detail-main">
        <!-- 作者信息行 -->
        <div class="detail-author-row">
          <el-avatar :size="36" :src="work.authorAvatar" />
          <div class="author-info">
            <span class="detail-author-name">{{ work.author }}</span>
            <span class="detail-date">{{ work.date }}</span>
          </div>
        </div>

        <!-- 核心配图 -->
        <div class="detail-hero-img">
          <img :src="work.image" :alt="work.title" />
        </div>

        <!-- 标题 + 描述 -->
        <h2 class="detail-title">{{ work.title }}</h2>
        <p class="detail-desc">{{ work.description }}</p>

        <!-- 标签 -->
        <div class="detail-tags">
          <el-tag v-for="tag in work.tags" :key="tag" size="small" type="info">{{ tag }}</el-tag>
        </div>

        <!-- 交互操作条 -->
        <div class="detail-action-bar">
          <div class="action-item" :class="{ active: work.liked }" @click="work.liked = !work.liked; work.likes += work.liked ? 1 : -1">
            <el-icon><StarFilled /></el-icon><span>{{ work.likes }}</span>
          </div>
          <div class="action-item">
            <el-icon><ChatDotRound /></el-icon><span>{{ work.commentCount }}</span>
          </div>
          <div class="action-item" :class="{ active: work.favorited }" @click="work.favorited = !work.favorited; work.favorites += work.favorited ? 1 : -1">
            <el-icon><FolderOpened /></el-icon><span>{{ work.favorites }}</span>
          </div>
        </div>

        <!-- 评论输入 -->
        <div v-if="!showCommentBox" class="comment-trigger" @click="showCommentBox = true">说点什么...</div>
        <div v-else class="comment-input-area">
          <el-input v-model="newComment" placeholder="写下你的评论..." @keyup.enter="submitComment">
            <template #suffix>
              <el-button type="primary" size="small" @click="submitComment" :disabled="!newComment.trim()">发布</el-button>
            </template>
          </el-input>
        </div>

        <!-- 嵌套评论区 -->
        <div class="comment-list">
          <div v-for="comment in work.comments" :key="comment.id">
            <div class="comment-item">
              <el-avatar :size="36" :src="comment.avatar" class="comment-avatar" />
              <div class="comment-body">
                <div class="comment-header">
                  <span class="comment-username">{{ comment.user }}</span>
                  <span class="comment-role" :style="{ background: comment.roleBg }">{{ comment.roleLabel }}</span>
                </div>
                <p class="comment-text">{{ comment.content }}</p>
                <div class="comment-meta">
                  <span class="comment-time">{{ comment.time }}</span>
                  <span v-if="comment.location" class="comment-location">{{ comment.location }}</span>
                  <div class="comment-actions">
                    <span class="comment-like" @click="comment.likes++"><el-icon><StarFilled /></el-icon> {{ comment.likes || 0 }}</span>
                    <span class="comment-reply-btn" @click="toggleReply(comment)">回复</span>
                  </div>
                </div>
                <div v-if="comment.showReply" class="reply-input-area">
                  <el-input v-model="comment.replyText" placeholder="回复..." size="small" @keyup.enter="submitReply(comment)">
                    <template #suffix>
                      <el-button type="primary" size="small" @click="submitReply(comment)" :disabled="!comment.replyText?.trim()">回复</el-button>
                    </template>
                  </el-input>
                </div>
                <div v-for="reply in comment.replies" :key="reply.id" class="comment-reply">
                  <span class="reply-author">{{ reply.user }}</span>：<span class="reply-content">{{ reply.content }}</span>
                  <span class="reply-time">{{ reply.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ======== 右栏：侧边栏 ======== -->
      <aside class="detail-sidebar">
        <div class="keyfret-line"></div>
        <h3 class="sidebar-title">推荐作品</h3>
        <div class="recommend-list">
          <div v-for="rec in recommended" :key="rec.id" class="recommend-item" @click="$router.push('/works-detail/' + rec.id)">
            <div class="recommend-img"><img :src="rec.image" :alt="rec.title" /></div>
            <span class="recommend-name">{{ rec.title }}</span>
          </div>
        </div>
      </aside>
    </div>

    <!-- 找不到作品 -->
    <el-empty v-else description="作品未找到">
      <el-button type="primary" @click="$router.push('/works-square')">返回作品广场</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, StarFilled, ChatDotRound, FolderOpened } from '@element-plus/icons-vue'
import { getWorkById, getRecommended } from '@/data/works.js'

const route = useRoute()
const work = ref(null)
const showCommentBox = ref(false)
const newComment = ref('')

const recommended = computed(() => work.value ? getRecommended(work.value.id) : [])

function loadWork() {
  const id = route.params.id
  work.value = getWorkById(id) || null
  showCommentBox.value = false
  newComment.value = ''
}

onMounted(loadWork)
watch(() => route.params.id, loadWork)

function submitComment() {
  if (!newComment.value.trim() || !work.value) return
  work.value.comments.unshift({
    id: Date.now(), user: '我', avatar: '', roleLabel: '游客', roleBg: '#e8e8e8',
    content: newComment.value.trim(),
    time: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
    location: '', likes: 0, showReply: false, replyText: '', replies: []
  })
  work.value.commentCount++
  newComment.value = ''
}
function toggleReply(comment) { comment.showReply = !comment.showReply; if (comment.showReply) comment.replyText = '' }
function submitReply(comment) {
  if (!comment.replyText?.trim()) return
  comment.replies.push({
    id: Date.now(), user: '我', content: comment.replyText.trim(),
    time: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
  })
  comment.replyText = ''; comment.showReply = false
}
</script>

<style scoped>
.detail-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.detail-topbar {
  margin-bottom: 16px;
}

/* ========== 响应式布局 ========== */
.detail-layout {
  display: flex;
  gap: 28px;
  align-items: flex-start;
}

/* ---- 左栏 ---- */
.detail-main {
  flex: 1;
  min-width: 0;
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  text-align: left;
}

/* 作者行 */
.detail-author-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.author-info { display: flex; flex-direction: column; }
.detail-author-name { font-weight: 600; font-size: 16px; color: #333; }
.detail-date { font-size: 12px; color: #b0b0b0; margin-top: 2px; }

/* 配图 */
.detail-hero-img {
  width: 100%;
  margin-bottom: 16px;
  border-radius: 8px;
  overflow: hidden;
  background: #f0f2f5;
}
.detail-hero-img img { width: 100%; display: block; border-radius: 8px; }

/* 标题 */
.detail-title { margin: 0 0 10px; font-size: 20px; font-weight: 600; color: #333; }
.detail-desc { margin: 0 0 14px; font-size: 14px; color: #666; line-height: 1.7; }
.detail-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }

/* 操作条 */
.detail-action-bar { display: flex; gap: 28px; padding: 12px 0; border-top: 1px solid #f0f0f0; border-bottom: 1px solid #f0f0f0; margin-bottom: 18px; }
.action-item { display: flex; align-items: center; gap: 5px; font-size: 15px; color: #8c8c8c; cursor: pointer; transition: color 0.2s; }
.action-item:hover { color: #7399C2; }
.action-item.active { color: #e6a23c; }

/* 评论 */
.comment-trigger { width: 100%; height: 42px; line-height: 42px; padding: 0 16px; background: #f2f3f5; border: none; border-radius: 8px; font-size: 14px; color: #b0b0b0; cursor: text; margin-bottom: 20px; box-sizing: border-box; }
.comment-input-area { margin-bottom: 20px; }
.comment-list { display: flex; flex-direction: column; }
.comment-item { display: flex; gap: 10px; padding: 16px 0; border-bottom: 1px solid #f5f5f5; }
.comment-item:last-child { border-bottom: none; }
.comment-avatar { flex-shrink: 0; }
.comment-body { flex: 1; min-width: 0; }
.comment-header { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
.comment-username { font-size: 14px; font-weight: 600; color: #333; }
.comment-role { font-size: 11px; padding: 2px 8px; border-radius: 10px; color: #666; white-space: nowrap; }
.comment-text { margin: 0 0 6px; font-size: 14px; color: #444; line-height: 1.6; word-break: break-word; }
.comment-meta { display: flex; align-items: center; gap: 14px; font-size: 12px; color: #b0b0b0; flex-wrap: wrap; }
.comment-actions { margin-left: auto; display: flex; gap: 14px; }
.comment-like, .comment-reply-btn { cursor: pointer; transition: color 0.15s; }
.comment-like:hover { color: #e6a23c; }
.comment-reply-btn:hover { color: #7399C2; }
.reply-input-area { margin-top: 10px; }
.comment-reply { margin-top: 8px; padding: 8px 0; font-size: 13px; color: #555; line-height: 1.5; border-top: 1px dashed #f0f0f0; padding-left: 4px; }
.reply-author { font-weight: 500; color: #7399C2; }
.reply-content { color: #444; }
.reply-time { display: inline-block; margin-left: 8px; font-size: 11px; color: #c0c0c0; }

/* ---- 右栏 ---- */
.detail-sidebar {
  width: 300px;
  flex-shrink: 0;
  position: sticky;
  top: 84px;
  background: #fff;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}
.keyfret-line {
  height: 4px; margin-bottom: 16px;
  background-image: repeating-linear-gradient(90deg,
    #94B8D9 0px, #94B8D9 10px, transparent 10px, transparent 14px,
    #94B8D9 14px, #94B8D9 16px, transparent 16px, transparent 22px,
    #94B8D9 22px, #94B8D9 28px, transparent 28px, transparent 32px,
    #94B8D9 32px, #94B8D9 42px, transparent 42px, transparent 46px,
    #94B8D9 46px, #94B8D9 56px, transparent 56px, transparent 60px,
    #94B8D9 60px, #94B8D9 66px, transparent 66px, transparent 70px);
  border-radius: 2px;
}
.sidebar-title { text-align: center; font-size: 15px; font-weight: 600; color: #333; margin: 0 0 16px; letter-spacing: 2px; }
.recommend-list { display: flex; flex-direction: column; gap: 14px; }
.recommend-item { cursor: pointer; border-radius: 8px; overflow: hidden; transition: transform 0.2s; }
.recommend-item:hover { transform: scale(1.02); }
.recommend-img { aspect-ratio: 16/9; border-radius: 8px; overflow: hidden; background: #e8ecf2; }
.recommend-img img { width: 100%; height: 100%; object-fit: cover; }
.recommend-name { display: block; margin-top: 6px; font-size: 13px; color: #444; text-align: center; }

/* ========== 响应式断点 ========== */
@media (max-width: 1024px) {
  .detail-layout { flex-direction: column; }
  .detail-sidebar { width: 100%; position: static; }
}
@media (max-width: 640px) {
  .detail-main { padding: 16px; }
  .detail-title { font-size: 17px; }
  .detail-action-bar { gap: 18px; }
}
</style>

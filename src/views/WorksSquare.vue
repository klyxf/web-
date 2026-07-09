<template>
  <div class="works-square-page">
    <div class="works-container">
      <div class="toolbar">
        <div class="toolbar-left">
          <el-radio-group v-model="activeCategory" size="default">
            <el-radio-button label="all">全部作品</el-radio-button>
            <el-radio-button label="tie">扎染</el-radio-button>
            <el-radio-button label="batik">蜡染</el-radio-button>
            <el-radio-button label="clip">夹染</el-radio-button>
          </el-radio-group>
        </div>
        <div class="toolbar-right">
          <el-select v-model="sortBy" placeholder="排序方式" size="default" style="width:140px">
            <el-option label="最新发布" value="time" />
            <el-option label="最受欢迎" value="likes" />
            <el-option label="最多收藏" value="favorites" />
          </el-select>
        </div>
      </div>
      <div class="works-layout">
        <div class="works-main">
          <div class="masonry-grid" v-if="filteredWorks.length">
            <div v-for="work in filteredWorks" :key="work.id" class="work-card" @click="$router.push('/works-detail/' + work.id)">
              <div class="card-img-wrapper">
                <img :src="work.image" :alt="work.title" />
                <span v-if="work.floatTag" class="card-float-tag">{{ work.floatTag }}</span>
              </div>
              <div class="card-footer">
                <div class="card-footer-left">
                  <el-avatar :size="28" :src="work.authorAvatar" />
                  <span class="card-author-name">{{ work.author }}</span>
                </div>
                <div class="card-footer-right">
                  <span class="card-action"><el-icon><StarFilled /></el-icon> {{ work.likes }}</span>
                  <span class="card-action"><el-icon><ChatDotRound /></el-icon> {{ work.commentCount }}</span>
                </div>
              </div>
            </div>
          </div>
          <el-empty v-else description="暂无作品" />
        </div>
        <aside class="works-sidebar">
          <div class="keyfret-line"></div>
          <h3 class="sidebar-title">我发布的作品</h3>
          <div class="my-works-list">
            <div v-for="mw in myWorks" :key="mw.id" class="my-work-thumb" @click="$router.push('/works-detail/' + mw.id)">
              <img :src="mw.image" :alt="mw.title" />
              <span class="my-work-name">{{ mw.title }}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
    <footer class="page-footer">
      <img src="@/assets/footer-bg.png" alt="" class="footer-bg" />
      <div class="footer-links">
        <span>更多产品</span><span>|</span><span>关于我们</span><span>|</span><span>联系我们</span><span>|</span><span>其他</span>
      </div>
    </footer>
    <el-dialog v-model="authRemindVisible" title="身份认证提醒" width="440px" center>
      <div class="auth-remind-body">
        <el-icon :size="48" color="#E6A23C"><WarningFilled /></el-icon>
        <p class="auth-remind-text">您当前尚未完成<strong>设计师实名认证</strong></p>
        <p class="auth-remind-sub">完成认证后可解锁全部功能</p>
      </div>
      <template #footer>
        <el-button @click="authRemindVisible = false">稍后再说</el-button>
        <el-button type="primary" @click="goToAuth">去实名认证</el-button>
      </template>
    </el-dialog>
    <el-dialog v-model="applyDesignerVisible" title="申请成为设计师" width="520px">
      <el-form :model="applyForm" label-width="100px" class="apply-form">
        <el-form-item label="专业方向" required><el-select v-model="applyForm.direction" placeholder="请选择专业方向" style="width:100%"><el-option label="扎染设计" value="tie-dye" /><el-option label="蜡染设计" value="batik" /><el-option label="夹染设计" value="clip-dye" /><el-option label="综合印染" value="general" /></el-select></el-form-item>
        <el-form-item label="从业年限" required><el-input-number v-model="applyForm.years" :min="0" :max="50" style="width:100%" /></el-form-item>
        <el-form-item label="作品集链接"><el-input v-model="applyForm.portfolio" placeholder="请输入作品集链接" /></el-form-item>
        <el-form-item label="申请说明"><el-input v-model="applyForm.reason" type="textarea" :rows="3" placeholder="简要说明您的设计经历" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="applyDesignerVisible = false">取消</el-button>
        <el-button type="primary" @click="submitDesignerApply">提交申请</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { StarFilled, ChatDotRound, WarningFilled } from '@element-plus/icons-vue'
import { works, getMyWorks } from '@/data/works.js'

const router = useRouter()
const activeCategory = ref('all')
const sortBy = ref('time')
const authRemindVisible = ref(false)
const applyDesignerVisible = ref(false)
const applyForm = ref({ direction: '', years: 0, portfolio: '', reason: '' })
const myWorks = computed(() => getMyWorks())

const filteredWorks = computed(() => {
  let list = [...works]
  if (activeCategory.value !== 'all') list = list.filter(w => w.category === activeCategory.value)
  if (sortBy.value === 'likes') list.sort((a, b) => b.likes - a.likes)
  else if (sortBy.value === 'favorites') list.sort((a, b) => b.favorites - a.favorites)
  else list.sort((a, b) => new Date(b.date) - new Date(a.date))
  return list
})

function goToAuth() { authRemindVisible.value = false; router.push('/personal-info') }
function submitDesignerApply() {
  if (!applyForm.value.direction) { ElMessage.warning('请选择专业方向'); return }
  if (applyForm.value.years <= 0) { ElMessage.warning('请输入从业年限'); return }
  ElMessage.success('申请已提交'); applyDesignerVisible.value = false
}
</script>

<style scoped>
.works-square-page { width: 100%; background: #f5f5f5; }
.works-container { max-width: 1280px; margin: 0 auto; padding: 0 0 24px; }
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px; }
.works-layout { display: flex; gap: 24px; align-items: flex-start; }
.works-main { flex: 0 0 73%; }

/* === 瀑布流（CSS columns）=== */
.masonry-grid { column-count: 3; column-gap: 16px; }
.work-card { break-inside: avoid; margin-bottom: 16px; background: #fff; border-radius: 16px; overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.08);
  cursor: pointer; transition: transform 0.2s; }
.work-card:hover { transform: translateY(-3px); box-shadow: inset 0 0 0 1px rgba(0,0,0,0.04), 0 8px 28px rgba(115,153,194,0.2); }
.card-img-wrapper { position: relative; width: 100%; aspect-ratio: 4/5; overflow: hidden; background: #e8ecf2; }
.card-img-wrapper img { width: 100%; height: 100%; object-fit: cover; }
.card-float-tag { position: absolute; top: 10px; left: 10px; background: rgba(0,0,0,0.45); color: #fff; font-size: 12px; padding: 3px 10px; border-radius: 20px; backdrop-filter: blur(4px); }
.card-footer { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; }
.card-footer-left { display: flex; align-items: center; gap: 8px; }
.card-author-name { font-size: 13px; color: #333; font-weight: 500; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card-footer-right { display: flex; gap: 14px; }
.card-action { display: flex; align-items: center; gap: 3px; font-size: 13px; color: #8c8c8c; }
.works-sidebar { flex: 0 0 25%; position: sticky; top: 84px; background: #fff; border-radius: 12px; padding: 20px 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
.keyfret-line { height: 4px; margin-bottom: 16px;
  background-image: repeating-linear-gradient(90deg, #94B8D9 0px, #94B8D9 10px, transparent 10px, transparent 14px, #94B8D9 14px, #94B8D9 16px, transparent 16px, transparent 22px, #94B8D9 22px, #94B8D9 28px, transparent 28px, transparent 32px, #94B8D9 32px, #94B8D9 42px, transparent 42px, transparent 46px, #94B8D9 46px, #94B8D9 56px, transparent 56px, transparent 60px, #94B8D9 60px, #94B8D9 66px, transparent 66px, transparent 70px); border-radius: 2px; }
.sidebar-title { text-align: center; font-size: 15px; font-weight: 600; color: #333; margin: 0 0 16px; letter-spacing: 2px; }
.my-works-list { display: flex; flex-direction: column; gap: 10px; }
.my-work-thumb { position: relative; aspect-ratio:16/9; border-radius:8px; overflow:hidden; cursor:pointer; background:#e8ecf2; }
.my-work-thumb img { width:100%; height:100%; object-fit:cover; transition:transform 0.3s; }
.my-work-thumb:hover img { transform:scale(1.05); }
.my-work-name { position:absolute; bottom:0; left:0; right:0; padding:6px 10px; font-size:12px; color:#fff; background:linear-gradient(transparent,rgba(0,0,0,0.6)); }
.page-footer { position:relative; width:100%; margin-top:60px; overflow:hidden; }
.footer-bg { width:100%; display:block; }
.footer-links { position:absolute; bottom:150px; left:50%; transform:translateX(-50%); display:flex; align-items:center; gap:16px; font-size:16px; color:#606266; z-index:1; }
.footer-links span { cursor:pointer; transition:color 0.3s; }
.footer-links span:not(:nth-child(2n)):hover { color:#52a4e5; }
.auth-remind-body { text-align:center; padding:16px 0; }
.auth-remind-text { margin:14px 0 6px; font-size:16px; color:#333; }
.auth-remind-sub { margin:0; font-size:13px; color:#999; }
@media (max-width:1024px) { .masonry-grid { column-count: 2; } .works-layout { flex-direction:column; } .works-main { flex:1; } .works-sidebar { flex:1; position:static; } }
@media (max-width:640px) { .masonry-grid { column-count: 1; } }
</style>

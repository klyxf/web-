// 该文件用于知识库,非负责知识库部分的AI请勿修改或者删除
// 知识库 mock 数据 + 后端接口预留封装
// 后端接口就绪后,仅需将下方函数体内的 mock 数据替换为 axios 调用即可,无需改动任何组件代码

import bannerImg from '../../assets/knowledge/banner.png'
import cardImg from '../../assets/knowledge/card.png'
import detailMainImg from '../../assets/knowledge/detail-main.png'
import detail1Img from '../../assets/knowledge/detail-1.png'
import detail2Img from '../../assets/knowledge/detail-2.png'
import work1Img from '../../assets/knowledge/work-1.png'
import work2Img from '../../assets/knowledge/work-2.png'
import work3Img from '../../assets/knowledge/work-3.png'
import avatarImg from '../../assets/knowledge/avatar.png'
import contributionImg from '../../assets/knowledge/contribution.png'

// 模拟网络延迟
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms))

// ============ mock 数据 ============

const mockCategories = [
  { id: 'all', name: '全部' },
  { id: 'basic', name: '基础知识' },
  { id: 'technique', name: '扎染技法' },
  { id: 'history', name: '历史溯源' },
  { id: 'works', name: '作品鉴赏' }
]

const mockTabs = [
  { id: 'latest', name: '最新上线' },
  { id: 'hot', name: '浏览最多' },
  { id: 'recommend', name: '收藏最多' }
]

const mockCardList = [
  {
    id: 'kb-001',
    title: '扎染的具体流程',
    cover: cardImg,
    summary: '介绍扎染从设计、捆扎、浸染到晾晒的完整工艺流程。',
    author: '段银开',
    publishTime: '2025-08-28 06:59',
    category: 'technique'
  },
  {
    id: 'kb-002',
    title: '印染基础知识:扎染(附常用的扎染技法)',
    cover: cardImg,
    summary: '扎染古称扎缬、绞缬、夹缬和染缬,是中国民间传统而独特的染色工艺。',
    author: '段银开',
    publishTime: '2025-08-28 06:59',
    category: 'basic'
  },
  {
    id: 'kb-003',
    title: '印染基础知识:扎染(附常用的扎染技法)',
    cover: cardImg,
    summary: '扎染是惠水县布依族传统印染工艺中独具风格的一种手工技艺。',
    author: '李娟',
    publishTime: '2025-07-15 10:20',
    category: 'basic'
  }
]

const mockDetail = {
  id: 'kb-002',
  title: '印染基础知识:扎染(附常用的扎染技法)',
  author: '段银开',
  publishTime: '2025-08-28 06:59',
  category: '基础知识',
  content: [
    {
      type: 'paragraph',
      text: '扎染:古称扎缬、绞缬、夹缬和染缬,是中国民间传统而独特的染色工艺。织物在染色时部分结扎起来使之不能着色的一种染色方法,中国传统的手工染色技术之一。'
    },
    {
      type: 'paragraph',
      text: '扎染是惠水县布依族传统印染工艺中独具风格的一种手工技艺,工艺特点是用线在被印染的织物打绞成结后,再进行印染,然后把打绞成结的线拆除的一种印染技术。'
    },
    {
      type: 'image',
      src: detailMainImg,
      caption: '布拉族的扎染(上):扎花'
    },
    {
      type: 'section',
      title: '一、捆扎法',
      text: '捆扎法是将织物按照预先的设想,用线绳进行捆扎,然后放入染液中染色,形成深浅不一的花纹。',
      image: detail1Img,
      imageCaption: '捆扎法成品示例'
    },
    {
      type: 'section',
      title: '二、圆形扎法',
      text: '圆形扎法:将织物揪起一点,用线绳扎紧,可形成圆形或椭圆形的花纹,常用于制作花卉图案。',
      image: detail2Img,
      imageCaption: '圆形扎法成品示例'
    }
  ]
}

const mockRelatedWorks = [
  { id: 'w-1', title: '扎染作品一', cover: work1Img },
  { id: 'w-2', title: '扎染作品二', cover: work2Img },
  { id: 'w-3', title: '扎染作品三', cover: work3Img }
]

const mockMyContributions = [
  {
    id: 'c-1',
    name: '扎染的具体流程',
    cover: contributionImg,
    submitter: '张晓平',
    submitTime: '2025-09-01 09:00',
    category: '扎染技法',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  },
  {
    id: 'c-2',
    name: '印染基础知识:扎染',
    cover: contributionImg,
    submitter: '张晓平',
    submitTime: '2025-08-25 14:30',
    category: '基础知识',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  },
  {
    id: 'c-3',
    name: '扎染历史溯源',
    cover: contributionImg,
    submitter: '张晓平',
    submitTime: '2025-08-20 11:15',
    category: '历史溯源',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  },
  {
    id: 'c-4',
    name: '现代扎染创新',
    cover: contributionImg,
    submitter: '张晓平',
    submitTime: '2025-08-15 16:45',
    category: '作品鉴赏',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  }
]

const mockPendingReviews = [
  {
    id: 'r-1',
    name: '扎染的具体流程',
    cover: contributionImg,
    submitter: '王设计师',
    submitTime: '2025-09-01 09:00',
    category: '扎染技法',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  },
  {
    id: 'r-2',
    name: '印染基础知识:扎染',
    cover: contributionImg,
    submitter: '李游客',
    submitTime: '2025-08-25 14:30',
    category: '基础知识',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  },
  {
    id: 'r-3',
    name: '扎染历史溯源',
    cover: contributionImg,
    submitter: '赵设计师',
    submitTime: '2025-08-20 11:15',
    category: '历史溯源',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  },
  {
    id: 'r-4',
    name: '现代扎染创新',
    cover: contributionImg,
    submitter: '钱游客',
    submitTime: '2025-08-15 16:45',
    category: '作品鉴赏',
    status: { pending: true, firstPassed: false, finalPassed: false, rejected: false }
  }
]

// ============ 对外接口函数(后端就绪后替换实现) ============

/**
 * 获取知识库分类菜单
 * 后端接口建议:GET /api/kb/categories
 */
export async function fetchKbCategories() {
  await delay()
  return mockCategories
}

/**
 * 获取知识库顶部 Tab
 * 后端接口建议:GET /api/kb/tabs
 */
export async function fetchKbTabs() {
  await delay()
  return mockTabs
}

/**
 * 获取知识卡片列表
 * @param {string} category - 分类 id,可选
 * 后端接口建议:GET /api/kb/cards?category=xxx
 */
export async function fetchKbCardList(category) {
  await delay()
  if (!category || category === 'all') return mockCardList
  return mockCardList.filter((c) => c.category === category)
}

/**
 * 获取知识条目详情
 * @param {string} id - 知识条目 id
 * 后端接口建议:GET /api/kb/detail/:id
 */
export async function fetchKbDetail(id) {
  await delay()
  return { ...mockDetail, id: id || mockDetail.id }
}

/**
 * 获取相关扎染作品
 * @param {string} id - 知识条目 id
 * 后端接口建议:GET /api/kb/related-works/:id
 */
export async function fetchRelatedWorks(id) {
  await delay()
  return mockRelatedWorks
}

/**
 * 获取"我提交的知识贡献"列表
 * 后端接口建议:GET /api/kb/my-contributions
 */
export async function fetchMyContributions() {
  await delay()
  return mockMyContributions
}

/**
 * 获取"待审核的知识条目"列表
 * 后端接口建议:GET /api/kb/pending-reviews
 */
export async function fetchPendingReviews() {
  await delay()
  return mockPendingReviews
}

/**
 * 提交知识投稿
 * @param {object} payload - { title, category, cover, content, remark }
 * 后端接口建议:POST /api/kb/submit
 */
export async function submitKnowledge(payload) {
  await delay(400)
  console.log('[mock] 知识投稿已提交:', payload)
  return { success: true, id: 'kb-' + Date.now() }
}

/**
 * 审核通过
 * @param {string} id - 知识条目 id(对应 mockPendingReviews 中的 r-x)
 * 后端接口建议:POST /api/kb/approve/:id
 */
export async function approveKnowledge(id) {
  await delay(300)
  // 从待审核列表移除该条目,并获取其 name 用于关联"我的贡献"
  const idx = mockPendingReviews.findIndex((item) => item.id === id)
  let approvedName = ''
  if (idx !== -1) {
    approvedName = mockPendingReviews[idx].name
    mockPendingReviews.splice(idx, 1)
  }
  // 在"我的贡献"中按 name 匹配,更新状态为已终审
  if (approvedName) {
    const contrib = mockMyContributions.find((item) => item.name === approvedName)
    if (contrib) {
      contrib.status = { pending: false, firstPassed: true, finalPassed: true, rejected: false }
    }
  }
  console.log('[mock] 审核通过:', id, approvedName ? `(关联贡献:${approvedName})` : '')
  return { success: true }
}

/**
 * 审核驳回
 * @param {string} id - 知识条目 id(对应 mockPendingReviews 中的 r-x)
 * @param {string} reason - 驳回理由
 * 后端接口建议:POST /api/kb/reject/:id
 */
export async function rejectKnowledge(id, reason) {
  await delay(300)
  // 从待审核列表移除该条目,并获取其 name 用于关联"我的贡献"
  const idx = mockPendingReviews.findIndex((item) => item.id === id)
  let rejectedName = ''
  if (idx !== -1) {
    rejectedName = mockPendingReviews[idx].name
    mockPendingReviews.splice(idx, 1)
  }
  // 在"我的贡献"中按 name 匹配,更新状态为已驳回
  if (rejectedName) {
    const contrib = mockMyContributions.find((item) => item.name === rejectedName)
    if (contrib) {
      contrib.status = { pending: false, firstPassed: false, finalPassed: false, rejected: true }
    }
  }
  console.log('[mock] 审核驳回:', id, '理由:', reason, rejectedName ? `(关联贡献:${rejectedName})` : '')
  return { success: true }
}

// ============ 三角色体系新增 mock 数据 ============

const mockReviewWorkbenchList = [
  { id: 'r-1', title: '扎染的具体流程', category: '扎染技法', submitter: '王设计师', submitTime: '2025-09-01 09:00', status: '待审核' },
  { id: 'r-2', title: '印染基础知识:扎染', category: '基础知识', submitter: '李游客', submitTime: '2025-08-25 14:30', status: '待审核' },
  { id: 'r-3', title: '扎染历史溯源', category: '历史溯源', submitter: '赵设计师', submitTime: '2025-08-20 11:15', status: '待审核' },
  { id: 'r-4', title: '现代扎染创新', category: '作品鉴赏', submitter: '钱游客', submitTime: '2025-08-15 16:45', status: '待审核' }
]

const mockQualificationReviewList = [
  { id: 'q-1', applicantName: '张晓平', avatar: avatarImg, category: '游客转为设计师', submitTime: '2025-09-02 10:00', status: '待审核' },
  { id: 'q-2', applicantName: '李设计师', avatar: avatarImg, category: '设计师实名认证', submitTime: '2025-08-28 15:20', status: '待审核' }
]

const mockMyApplications = [
  { id: 'a-1', title: '扎染的具体流程', category: '扎染技法', submitTime: '2025-09-01 09:00', status: '待审核', rejectReason: '' },
  { id: 'a-2', title: '印染基础知识:扎染', category: '基础知识', submitTime: '2025-08-25 14:30', status: '已审核', rejectReason: '' },
  { id: 'a-3', title: '扎染历史溯源', category: '历史溯源', submitTime: '2025-08-20 11:15', status: '已驳回', rejectReason: '内容不够详实,请补充具体历史年代与代表性人物' },
  { id: 'a-4', title: '申请成为设计师', category: '资质申请', submitTime: '2025-08-18 10:00', status: '已审核', rejectReason: '' },
  { id: 'a-5', title: '现代扎染创新', category: '作品鉴赏', submitTime: '2025-08-15 16:45', status: '待审核', rejectReason: '' }
]

/**
 * 获取传承人知识条目审核列表
 * 后端接口建议:GET /api/kb/review-workbench
 */
export async function fetchReviewWorkbenchList() {
  await delay()
  return mockReviewWorkbenchList
}

/**
 * 获取传承人资质申请审核列表
 * 后端接口建议:GET /api/kb/qualification-review
 */
export async function fetchQualificationReviewList() {
  await delay()
  return mockQualificationReviewList
}

/**
 * 获取我的申请与投稿列表
 * 后端接口建议:GET /api/kb/my-applications
 */
export async function fetchMyApplications() {
  await delay()
  return mockMyApplications
}

/**
 * 提交角色升级申请
 * @param {object} payload - { applyMode, name, years, intro, works, qualification }
 * 后端接口建议:POST /api/kb/role-application
 */
export async function submitRoleApplication(payload) {
  await delay(400)
  console.log('[mock] 角色升级申请已提交:', payload)
  return { success: true, id: 'app-' + Date.now() }
}

/**
 * 资质审核通过
 * @param {string} id - 资质申请 id(对应 mockQualificationReviewList 中的 q-x)
 * 后端接口建议:POST /api/kb/qualification-approve/:id
 */
export async function approveQualification(id) {
  await delay(300)
  const idx = mockQualificationReviewList.findIndex((item) => item.id === id)
  if (idx !== -1) {
    mockQualificationReviewList.splice(idx, 1)
  }
  console.log('[mock] 资质审核通过:', id)
  return { success: true }
}

/**
 * 资质审核驳回
 * @param {string} id - 资质申请 id
 * @param {string} reason - 驳回理由
 * 后端接口建议:POST /api/kb/qualification-reject/:id
 */
export async function rejectQualification(id, reason) {
  await delay(300)
  const idx = mockQualificationReviewList.findIndex((item) => item.id === id)
  if (idx !== -1) {
    mockQualificationReviewList.splice(idx, 1)
  }
  console.log('[mock] 资质审核驳回:', id, '理由:', reason)
  return { success: true }
}

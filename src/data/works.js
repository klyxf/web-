// 作品共享数据 —— WorksSquare 和 WorksDetail 共用
import { reactive } from 'vue'

export const works = reactive([
  {
    id: 1, title: '蝶舞扎染', author: '设计师张师傅', authorAvatar: '',
    image: '/src/assets/hero.png',
    description: '以蝴蝶为主题的扎染作品，运用传统扎花技法和天然靛蓝染料，呈现出灵动的蝴蝶展翅图样。作品融合了云南白族扎染经典元素与现代审美。',
    likes: 128, commentCount: 24, favorites: 56, liked: false, favorited: false,
    date: '2026-06-15', tags: ['扎染', '蝴蝶', '靛蓝', '传统工艺'],
    category: 'tie', floatTag: '已评论',
    comments: [
      { id: 101, user: '扎染爱好者', avatar: '', roleLabel: '游客', roleBg: '#e8e8e8',
        content: '这个蝴蝶纹样太精美了！细节处理非常到位，尤其是蝴蝶翅膀的渐变色。',
        time: '06-16', location: '云南大理', likes: 12, showReply: false, replyText: '',
        replies: [
          { id: 201, user: '设计师张师傅', content: '谢谢喜欢，参考了白族传统纹样改良的', time: '06-16' },
          { id: 202, user: '扎染新手', content: '请问用的是什么染料？颜色好自然', time: '06-17' }
        ]
      },
      { id: 102, user: '非遗传承人李老', avatar: '', roleLabel: '传承人', roleBg: '#e6f0ff',
        content: '这是传统扎花技法的现代演绎，针法上有创新。继续保持！',
        time: '06-15', location: '北京', likes: 8, showReply: false, replyText: '', replies: []
      }
    ]
  },
  { id: 2, title: '山水蜡染长卷', author: '设计师李明', authorAvatar: '', image: '/src/assets/login-bg.png', description: '一幅描绘桂林山水的蜡染长卷，采用传统蜡刀手工绘制，层次丰富，蓝白相间犹如水墨丹青。', likes: 95, commentCount: 15, favorites: 41, liked: false, favorited: false, date: '2026-06-10', tags: ['蜡染', '山水', '长卷', '蜡刀'], category: 'batik', floatTag: null, comments: [ { id: 103, user: '美术生小王', avatar: '', roleLabel: '设计师', roleBg: '#e6f4ea', content: '蜡染的冰纹效果很好，和山水主题很搭。', time: '06-12', location: '桂林', likes: 5, showReply: false, replyText: '', replies: [] } ] },
  { id: 3, title: '几何夹染——方圆', author: '设计师王芳', authorAvatar: '', image: '/src/assets/footer-bg.png', description: '以几何图形为核心元素，使用夹染技法创作的装饰图案。通过对折夹板的不同排列，形成对称而富有节奏感的视觉效果。', likes: 210, commentCount: 36, favorites: 102, liked: false, favorited: false, date: '2026-06-05', tags: ['夹染', '几何', '对称', '现代设计'], category: 'clip', floatTag: '热门', comments: [] },
  { id: 4, title: '花开富贵扎染方巾', author: '设计师张师傅', authorAvatar: '', image: '/src/assets/hero.png', description: '45cm×45cm 扎染方巾，以牡丹花纹为主图案，采用多色扎染工艺，色彩鲜艳。', likes: 67, commentCount: 9, favorites: 33, liked: false, favorited: false, date: '2026-05-28', tags: ['扎染', '牡丹', '方巾'], category: 'tie', floatTag: null, comments: [] },
  { id: 5, title: '银装素裹——蜡染冬景', author: '设计师李明', authorAvatar: '', image: '/src/assets/login-bg.png', description: '以冬季雪景为主题的蜡染壁画，冰纹自然通透，营造出雪落枝头的清冷意境。', likes: 153, commentCount: 20, favorites: 78, liked: false, favorited: false, date: '2026-05-20', tags: ['蜡染', '冬季', '壁画', '冰纹'], category: 'batik', floatTag: null, comments: [] },
  { id: 6, title: '扎染渐变星空', author: '设计师刘设计师', authorAvatar: '', image: '/src/assets/footer-bg.png', description: '采用渐变扎染技法表现的星空主题，从深蓝到浅紫的多层渐变。', likes: 189, commentCount: 28, favorites: 94, liked: false, favorited: false, date: '2026-05-12', tags: ['扎染', '渐变', '星空'], category: 'tie', floatTag: '精选', comments: [] },
  { id: 7, title: '蓝韵民族风围巾', author: '设计师张师傅', authorAvatar: '', image: '/src/assets/hero.png', description: '以贵州苗族传统图案为灵感的扎染围巾，色调深沉古朴。', likes: 112, commentCount: 18, favorites: 45, liked: false, favorited: false, date: '2026-05-08', tags: ['扎染', '苗族', '围巾'], category: 'tie', floatTag: null, comments: [] },
  { id: 8, title: '夹染对称纹样集', author: '设计师王芳', authorAvatar: '', image: '/src/assets/footer-bg.png', description: '一套六幅夹染对称设计纹样，适用于纺织品印花。', likes: 87, commentCount: 11, favorites: 39, liked: false, favorited: false, date: '2026-04-20', tags: ['夹染', '对称', '纹样集'], category: 'clip', floatTag: null, comments: [] }
])

export function getWorkById(id) { return works.find(w => w.id === Number(id)) }
export function getRecommended(currentId) { return works.filter(w => w.id !== currentId).slice(0, 4) }
export function getMyWorks() { return works.filter((_, i) => i < 4) }

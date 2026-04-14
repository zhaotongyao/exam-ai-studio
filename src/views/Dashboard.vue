<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  Timer, 
  TrendingUp, 
  ClipboardList,
  History,
  User as UserIcon,
  ChevronRight,
  Info
} from 'lucide-vue-next';

const router = useRouter();

const exams = [
  {
    id: '1',
    title: '2024年度网络安全等级保护与合规性培训考核',
    type: '必修考核',
    status: '即将截止',
    startTime: '2024-10-20 09:00',
    endTime: '2024-10-25 18:00',
    duration: '60分钟',
    urgent: true
  },
  {
    id: '2',
    title: '全栈工程师专业技术水平评定 (L3-L4)',
    type: '技术提升',
    status: '未开始',
    startTime: '2024-11-01 10:00',
    endTime: '2024-11-05 18:00',
    duration: '120分钟',
    urgent: false
  },
  {
    id: '3',
    title: '企业文化与核心价值观年度知识竞赛',
    type: '行政通识',
    status: '考试中',
    startTime: '2024-10-15 00:00',
    endTime: '2024-10-31 23:59',
    duration: '30分钟',
    urgent: false
  }
];

const goToDetail = (id: string) => {
  router.push(`/exam/${id}`);
};
</script>

<template>
  <div class="bg-surface min-h-screen pb-24">
    <!-- TopAppBar -->
    <header class="w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <div class="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <div class="flex items-center gap-3">
          <ArrowLeft class="w-6 h-6 text-primary cursor-pointer" @click="router.back()" />
          <h1 class="text-lg font-bold tracking-wider text-primary">考试系统</h1>
        </div>
        <div class="flex items-center gap-4">
          <div class="flex flex-col items-end hidden sm:flex">
            <span class="text-sm font-bold text-on-surface">陈先生</span>
            <span class="text-xs text-on-surface-variant">工号: 8829</span>
          </div>
          <div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold border-2 border-surface-container-lowest overflow-hidden">
            <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" class="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 py-8">
      <!-- Hero Stats Section -->
      <section class="mb-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="md:col-span-2 bg-gradient-to-br from-primary to-primary-container rounded-xl p-8 text-white relative overflow-hidden">
          <div class="relative z-10">
            <h2 class="text-2xl font-bold mb-2">欢迎回来，陈先生</h2>
            <p class="text-white/80 max-w-md">您本月还有 <span class="text-yellow-300 font-bold text-xl">3</span> 场待参加的专业技术能力考核，请合理安排时间。</p>
            <button class="mt-6 px-6 py-2 bg-surface-container-lowest text-primary font-bold rounded-lg hover:bg-opacity-90 active:scale-95 transition-all">
              查看学习建议
            </button>
          </div>
          <!-- Decorative Icon -->
          <div class="absolute right-10 bottom-0 opacity-10">
            <ClipboardList class="w-48 h-48" />
          </div>
        </div>

        <div class="bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <span class="text-on-surface-variant text-sm font-medium">累计获得积分</span>
            <div class="text-4xl font-black text-primary mt-2">2,840</div>
          </div>
          <div class="mt-4 flex items-center gap-2 text-sm text-green-600">
            <TrendingUp class="w-4 h-4" />
            <span>较上月提升 12%</span>
          </div>
        </div>
      </section>

      <!-- Filter/Search Bar -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h3 class="text-xl font-bold tracking-tight text-on-surface border-l-4 border-primary pl-4">待考试列表</h3>
        <div class="flex gap-2 w-full sm:w-auto">
          <div class="relative flex-grow">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
            <input 
              type="text" 
              placeholder="搜索考试名称..."
              class="w-full pl-10 pr-4 py-2 bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm outline-none"
            />
          </div>
          <button class="p-2 bg-surface-container-high rounded-lg text-on-surface-variant hover:bg-surface-variant transition-colors">
            <Filter class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Exam List Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="exam in exams" 
          :key="exam.id"
          class="bg-surface-container-lowest p-6 rounded-xl group hover:shadow-xl transition-all duration-300 relative overflow-hidden cursor-pointer"
          @click="goToDetail(exam.id)"
        >
          <div class="absolute top-0 left-0 w-1.5 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div class="flex justify-between items-start mb-4">
            <span class="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase tracking-wider">{{ exam.type }}</span>
            <span :class="exam.urgent ? 'text-error' : 'text-on-surface-variant'" class="text-xs font-medium flex items-center gap-1">
              <Timer v-if="exam.urgent" class="w-3 h-3" />
              <Info v-else class="w-3 h-3" />
              {{ exam.status }}
            </span>
          </div>

          <h4 class="text-lg font-bold text-on-surface mb-4 leading-tight group-hover:text-primary transition-colors">{{ exam.title }}</h4>
          
          <div class="space-y-3 text-sm text-on-surface-variant">
            <div class="flex items-center gap-3">
              <Calendar class="w-4 h-4 text-primary/60" />
              <span>开始: {{ exam.startTime }}</span>
            </div>
            <div class="flex items-center gap-3">
              <Calendar class="w-4 h-4 text-error/60" />
              <span>截止: {{ exam.endTime }}</span>
            </div>
            <div class="flex items-center gap-3">
              <Clock class="w-4 h-4 text-primary/60" />
              <span>时长: {{ exam.duration }}</span>
            </div>
          </div>

          <div class="mt-8">
            <button 
              v-if="exam.status !== '未开始'"
              class="w-full py-2.5 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-lg shadow-lg shadow-primary/10 hover:opacity-95 active:scale-95 transition-all"
            >
              立即考试
            </button>
            <button 
              v-else
              class="w-full py-2.5 bg-surface-container-high text-on-surface-variant font-bold rounded-lg cursor-not-allowed"
            >
              暂未开启
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- BottomNavBar -->
    <nav class="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl flex justify-around items-center px-6 py-3 border-t border-outline-variant/10 shadow-lg">
      <router-link to="/dashboard" class="flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary-container text-white rounded-lg px-8 py-2 active:scale-[0.98] transition-transform">
        <ClipboardList class="w-6 h-6" />
        <span class="text-xs font-medium mt-1">考试</span>
      </router-link>
      <a href="#" class="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:opacity-90 transition-opacity">
        <History class="w-6 h-6" />
        <span class="text-xs font-medium mt-1">记录</span>
      </a>
      <router-link to="/profile" class="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:opacity-90 transition-opacity">
        <UserIcon class="w-6 h-6" />
        <span class="text-xs font-medium mt-1">我的</span>
      </router-link>
    </nav>
  </div>
</template>

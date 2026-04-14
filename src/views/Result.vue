<script setup lang="ts">
import { useRouter } from 'vue-router';
import { 
  ArrowLeft, 
  Trophy, 
  Timer, 
  BarChart3, 
  TrendingUp, 
  ChevronRight, 
  Home, 
  Share2,
  CheckCircle2,
  User as UserIcon
} from 'lucide-vue-next';

const router = useRouter();

const dimensions = [
  { name: '基础理论知识', score: 100, total: 20, correct: 20 },
  { name: '实际案例分析', score: 75, total: 20, correct: 15 },
  { name: '安全生产规范', score: 90, total: 20, correct: 18 },
];
</script>

<template>
  <div class="bg-surface font-body text-on-surface antialiased min-h-screen">
    <!-- TopAppBar -->
    <header class="w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <div class="flex items-center justify-between px-4 py-3 max-w-full">
        <div class="flex items-center gap-4">
          <button @click="router.push('/dashboard')" class="p-2 hover:bg-surface-container transition-colors rounded-full">
            <ArrowLeft class="w-6 h-6 text-primary" />
          </button>
          <h1 class="text-lg font-bold tracking-wider text-primary">考试系统</h1>
        </div>
        <div class="text-xl font-bold text-primary">Brand A</div>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-4 py-8 pb-32">
      <!-- Result Hero -->
      <section class="relative overflow-hidden bg-gradient-to-br from-primary to-primary-container rounded-xl p-10 text-center mb-8 shadow-2xl text-white">
        <div class="relative z-10">
          <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6">
            <Trophy class="w-12 h-12 text-white" />
          </div>
          <div class="mb-2 text-white/70 font-bold tracking-widest text-sm uppercase">Examination Result</div>
          <div class="flex flex-col items-center justify-center">
            <span class="text-[7rem] md:text-[8rem] font-black leading-none tracking-tighter drop-shadow-lg">85</span>
            <span class="text-2xl font-bold -mt-2">分</span>
          </div>
          <div class="mt-6 inline-block px-8 py-3 bg-white text-primary rounded-full font-bold text-xl shadow-xl">
            恭喜通过
          </div>
          <p class="mt-4 text-white/90 font-medium">您已成功通过本次专业技术等级评定考核</p>
        </div>
      </section>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-surface-container-lowest p-6 rounded-xl hover:bg-surface-container-high transition-colors group shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-on-surface-variant font-medium">答题时长</span>
            <Timer class="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
          </div>
          <div class="text-2xl font-bold text-on-surface">24:45</div>
          <div class="text-xs text-on-surface-variant mt-1">总限时 60:00</div>
        </div>

        <div class="bg-surface-container-lowest p-6 rounded-xl hover:bg-surface-container-high transition-colors group shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-on-surface-variant font-medium">正确率</span>
            <BarChart3 class="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
          </div>
          <div class="text-2xl font-bold text-on-surface">92%</div>
          <div class="mt-3 h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div class="h-full bg-primary rounded-full" style="width: 92%;"></div>
          </div>
        </div>

        <div class="bg-surface-container-lowest p-6 rounded-xl hover:bg-surface-container-high transition-colors group shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-on-surface-variant font-medium">击败学员</span>
            <TrendingUp class="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
          </div>
          <div class="text-2xl font-bold text-on-surface">88.5%</div>
          <div class="text-xs text-on-surface-variant mt-1">全公司排名第 12 位</div>
        </div>
      </div>

      <!-- Analysis Section -->
      <div class="bg-surface-container-lowest rounded-xl overflow-hidden mb-8 shadow-sm">
        <div class="p-6 border-b border-outline-variant/10 flex items-center justify-between">
          <h3 class="text-lg font-bold">知识维度分析</h3>
          <span class="text-sm text-primary font-medium cursor-pointer flex items-center gap-1">
            查看错题解析 <ChevronRight class="w-4 h-4" />
          </span>
        </div>
        <div class="p-6 space-y-6">
          <div v-for="dim in dimensions" :key="dim.name">
            <div class="flex justify-between text-sm mb-2">
              <span class="font-bold text-on-surface">{{ dim.name }}</span>
              <span class="text-on-surface-variant">{{ dim.score }}% ({{ dim.correct }}/{{ dim.total }})</span>
            </div>
            <div class="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div class="h-full bg-primary rounded-full" :style="{ width: dim.score + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-col md:flex-row gap-4">
        <button @click="router.push('/dashboard')" class="flex-1 bg-primary text-white py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg">
          <Home class="w-5 h-5" />
          返回首页
        </button>
        <button class="flex-1 bg-surface-container-highest text-on-surface-variant py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
          <Share2 class="w-5 h-5" />
          分享我的成绩
        </button>
      </div>
    </main>

    <!-- BottomNavBar -->
    <nav class="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-t border-outline-variant/10 shadow-lg">
      <div class="max-w-4xl mx-auto flex justify-around items-center px-6 py-3">
        <router-link to="/dashboard" class="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:opacity-90 transition-opacity">
          <Home class="w-6 h-6 mb-1" />
          <span class="text-xs font-medium">首页</span>
        </router-link>
        <router-link to="/profile" class="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:opacity-90 transition-opacity">
          <UserIcon class="w-6 h-6 mb-1" />
          <span class="text-xs font-medium">我的</span>
        </router-link>
        <div @click="router.push('/dashboard')" class="flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary-container text-white rounded-lg px-8 py-2 active:scale-[0.98] transition-transform cursor-pointer">
          <CheckCircle2 class="w-6 h-6 mb-1" />
          <span class="text-xs font-medium">确认并归档</span>
        </div>
      </div>
    </nav>
  </div>
</template>

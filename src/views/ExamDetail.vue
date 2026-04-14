<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { 
  ArrowLeft, 
  Verified, 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  Info, 
  Gavel,
  ArrowRight
} from 'lucide-vue-next';

const router = useRouter();
const agreed = ref(false);

const startExam = () => {
  if (agreed.value) {
    router.push('/exam/1/start');
  }
};
</script>

<template>
  <div class="bg-surface min-h-screen flex flex-col">
    <!-- TopAppBar -->
    <header class="w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <div class="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <div class="flex items-center gap-4">
          <button @click="router.back()" class="hover:bg-surface-container p-2 rounded-full transition-colors">
            <ArrowLeft class="w-6 h-6 text-primary" />
          </button>
          <h1 class="text-lg font-bold tracking-wider text-primary">考试系统</h1>
        </div>
        <div class="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-white text-xs font-bold">陈</div>
      </div>
    </header>

    <main class="flex-grow flex items-center justify-center p-6 md:p-12">
      <div class="max-w-4xl w-full flex flex-col gap-8">
        <!-- Hero Card -->
        <section class="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary to-primary-container p-8 md:p-12 text-white shadow-xl">
          <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="space-y-4">
              <div class="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium tracking-widest uppercase">
                <Verified class="w-4 h-4" />
                年度技术能力评估
              </div>
              <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                2024年高级架构师<br/>专业技术认证考试
              </h2>
            </div>
            <div class="flex flex-col items-start md:items-end gap-1">
              <span class="text-white/70 text-sm font-medium">剩余考试机会</span>
              <span class="text-3xl font-black">2 次</span>
            </div>
          </div>
        </section>

        <!-- Stats Bento Grid -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-2 transition-transform hover:scale-[1.02] duration-300 shadow-sm">
            <div class="flex items-center gap-3 text-on-surface-variant">
              <BarChart3 class="w-5 h-5 text-primary" />
              <span class="text-sm font-semibold tracking-wide">试卷总分</span>
            </div>
            <div class="mt-2 flex items-baseline gap-1">
              <span class="text-4xl font-black text-on-surface">100</span>
              <span class="text-on-surface-variant text-sm font-medium">分</span>
            </div>
            <div class="mt-4 h-1 w-full bg-surface-container rounded-full overflow-hidden">
              <div class="h-full bg-primary w-full"></div>
            </div>
          </div>

          <div class="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-2 transition-transform hover:scale-[1.02] duration-300 shadow-sm">
            <div class="flex items-center gap-3 text-on-surface-variant">
              <CheckCircle2 class="w-5 h-5 text-tertiary" />
              <span class="text-sm font-semibold tracking-wide">及格标准</span>
            </div>
            <div class="mt-2 flex items-baseline gap-1">
              <span class="text-4xl font-black text-on-surface">80</span>
              <span class="text-on-surface-variant text-sm font-medium">分及以上</span>
            </div>
            <div class="mt-4 h-1 w-full bg-surface-container rounded-full overflow-hidden">
              <div class="h-full bg-tertiary w-[80%]"></div>
            </div>
          </div>

          <div class="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-2 transition-transform hover:scale-[1.02] duration-300 shadow-sm">
            <div class="flex items-center gap-3 text-on-surface-variant">
              <Clock class="w-5 h-5 text-secondary" />
              <span class="text-sm font-semibold tracking-wide">考试时长</span>
            </div>
            <div class="mt-2 flex items-baseline gap-1">
              <span class="text-4xl font-black text-on-surface">90</span>
              <span class="text-on-surface-variant text-sm font-medium">分钟</span>
            </div>
            <div class="mt-4 text-xs text-on-surface-variant flex items-center gap-1">
              <Info class="w-3 h-3" />
              进入后即刻开始倒计时
            </div>
          </div>
        </section>

        <!-- Rules & Guidelines -->
        <section class="bg-surface-container-lowest rounded-xl p-8 space-y-6 shadow-sm">
          <div class="flex items-center gap-3 border-b border-surface-container pb-4">
            <Gavel class="w-6 h-6 text-primary" />
            <h3 class="text-xl font-bold text-on-surface">答题规则与注意事项</h3>
          </div>
          <div class="grid md:grid-cols-2 gap-x-12 gap-y-6">
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-primary">1</div>
              <div>
                <h4 class="font-bold text-on-surface mb-1">严禁作弊行为</h4>
                <p class="text-sm text-on-surface-variant leading-relaxed">考试系统将启用全屏锁定及多重防作弊监测，检测到切屏、多屏或代考行为将直接判定为零分并通报。</p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-primary">2</div>
              <div>
                <h4 class="font-bold text-on-surface mb-1">自动交卷机制</h4>
                <p class="text-sm text-on-surface-variant leading-relaxed">计时结束后，系统将强制提交当前已保存的所有答案。请合理分配答题时间，建议预留5分钟检查。</p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-primary">3</div>
              <div>
                <h4 class="font-bold text-on-surface mb-1">环境要求</h4>
                <p class="text-sm text-on-surface-variant leading-relaxed">请确保在网络环境稳定的场所答题，建议使用最新版 Chrome 浏览器以获得最佳交互体验。</p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-primary">4</div>
              <div>
                <h4 class="font-bold text-on-surface mb-1">成绩发布</h4>
                <p class="text-sm text-on-surface-variant leading-relaxed">选择题将在交卷后即时显示分数；主观题需人工阅卷，结果将于3个工作日内反馈至个人中心。</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Bottom Action -->
        <div class="flex flex-col items-center gap-6 mt-4">
          <label class="flex items-center gap-3 cursor-pointer group">
            <input 
              v-model="agreed"
              type="checkbox" 
              class="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20 transition-all"
            />
            <span class="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">我已阅读并知晓上述考试规则，确认开始考试</span>
          </label>
          <button 
            @click="startExam"
            :disabled="!agreed"
            :class="!agreed ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-1 active:scale-95'"
            class="group relative px-12 py-4 bg-gradient-to-r from-primary to-primary-container text-white rounded-lg font-bold text-lg shadow-xl shadow-primary/20 transition-all flex items-center gap-3"
          >
            进入考试
            <ArrowRight class="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
          <p class="text-xs text-on-surface-variant/60">点击“进入考试”即视为同意《企业内部知识考核保密协议》</p>
        </div>
      </div>
    </main>
  </div>
</template>

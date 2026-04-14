<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useExamStore } from '../store/exam';
import { 
  ArrowLeft, 
  Timer, 
  Lightbulb, 
  CheckCircle2, 
  LayoutGrid, 
  ChevronLeft, 
  ChevronRight,
  Check,
  X,
  Edit3,
  Stars
} from 'lucide-vue-next';

const router = useRouter();
const store = useExamStore();

const currentQuestionIndex = ref(0);
const currentQ = computed(() => store.questions[currentQuestionIndex.value]);

const timeLeft = ref(45 * 60 + 21); // 45:21
let timerInterval: any;

onMounted(() => {
  store.startExam();
  timerInterval = setInterval(() => {
    if (timeLeft.value > 0) timeLeft.value--;
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timerInterval);
});

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const nextQuestion = () => {
  if (currentQuestionIndex.value < store.questions.length - 1) {
    currentQuestionIndex.value++;
  } else {
    showSubmitModal.value = true;
  }
};

const prevQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--;
  }
};

const selectOption = (value: string) => {
  store.setAnswer(currentQ.value.id, value);
};

const showSubmitModal = ref(false);
const showAnswerSheet = ref(false);

const submitExam = () => {
  router.push('/exam/1/result');
};
</script>

<template>
  <div class="bg-surface font-body text-on-surface antialiased min-h-screen flex flex-col">
    <!-- TopAppBar -->
    <header class="w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <div class="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <div class="flex items-center gap-3">
          <button @click="router.back()" class="p-2 rounded-full hover:bg-surface-container transition-colors">
            <ArrowLeft class="w-6 h-6 text-primary" />
          </button>
          <h1 class="text-lg font-bold tracking-wider text-primary">考试系统</h1>
        </div>
        <div class="flex items-center gap-4">
          <div class="hidden md:flex flex-col items-end">
            <span class="text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">剩余时间</span>
            <span class="text-primary font-mono font-bold text-lg">{{ formatTime(timeLeft) }}</span>
          </div>
          <div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold">88</div>
        </div>
      </div>
    </header>

    <!-- Progress Bar -->
    <div class="px-6 mt-4 max-w-4xl mx-auto w-full">
      <div class="flex justify-between items-end mb-2">
        <span class="text-sm text-on-surface-variant font-medium">
          题目进度: <span class="text-primary font-bold">{{ currentQuestionIndex + 1 }}</span> / {{ store.questions.length }}
        </span>
        <span class="text-sm text-on-surface-variant font-medium">完成率 {{ store.progress }}%</span>
      </div>
      <div class="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-500" :style="{ width: store.progress + '%' }"></div>
      </div>
    </div>

    <!-- Main Content Area -->
    <main class="flex-grow max-w-4xl mx-auto w-full px-6 py-8 pb-32">
      <!-- Question Card -->
      <section class="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-sm mb-8">
        <div class="flex items-start gap-4 mb-6">
          <span class="bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
            {{ currentQ.type === 'single' ? '单选题' : currentQ.type === 'boolean' ? '判断题' : '简答题' }}
          </span>
          <span class="text-on-surface-variant text-sm font-medium">分值: {{ currentQ.score.toFixed(1) }}</span>
        </div>
        
        <h2 class="text-xl md:text-2xl font-semibold leading-relaxed text-on-surface mb-8">
          {{ currentQ.title }}
        </h2>

        <!-- Single Choice Options -->
        <div v-if="currentQ.type === 'single'" class="space-y-4">
          <button 
            v-for="opt in currentQ.options" 
            :key="opt.label"
            @click="selectOption(opt.label)"
            :class="store.answers[currentQ.id] === opt.label ? 'border-primary bg-primary/5' : 'border-transparent bg-surface-container-low hover:bg-surface-container-high'"
            class="w-full text-left group flex items-center p-5 rounded-lg border-2 transition-all duration-200 active:scale-[0.99]"
          >
            <div 
              :class="store.answers[currentQ.id] === opt.label ? 'bg-primary text-white border-primary' : 'border-outline-variant group-hover:border-primary text-on-surface-variant group-hover:text-primary'"
              class="w-10 h-10 flex-shrink-0 rounded-full border-2 flex items-center justify-center font-bold transition-colors mr-4"
            >
              {{ opt.label }}
            </div>
            <p class="text-on-surface font-medium leading-normal flex-grow">
              {{ opt.value }}
            </p>
            <CheckCircle2 v-if="store.answers[currentQ.id] === opt.label" class="w-6 h-6 text-primary" />
          </button>
        </div>

        <!-- Boolean Options -->
        <div v-else-if="currentQ.type === 'boolean'" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button 
            @click="selectOption('true')"
            :class="store.answers[currentQ.id] === 'true' ? 'border-emerald-500 bg-emerald-50' : 'border-transparent bg-surface-container-low hover:bg-emerald-50'"
            class="group flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all duration-300 active:scale-[0.98]"
          >
            <div class="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Check class="w-10 h-10 text-emerald-600" />
            </div>
            <span class="text-xl font-bold text-emerald-700">正确</span>
            <span class="text-xs text-emerald-600/60 mt-1">YES / CORRECT</span>
          </button>
          <button 
            @click="selectOption('false')"
            :class="store.answers[currentQ.id] === 'false' ? 'border-error bg-red-50' : 'border-transparent bg-surface-container-low hover:bg-red-50'"
            class="group flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all duration-300 active:scale-[0.98]"
          >
            <div class="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <X class="w-10 h-10 text-error" />
            </div>
            <span class="text-xl font-bold text-error">错误</span>
            <span class="text-xs text-error/60 mt-1">NO / INCORRECT</span>
          </button>
        </div>

        <!-- Short Answer -->
        <div v-else-if="currentQ.type === 'short'" class="space-y-6">
          <div class="w-12 h-1 bg-primary rounded-full mb-8"></div>
          <div class="relative group">
            <label class="block text-sm font-bold text-on-surface-variant mb-3 px-1">您的回答</label>
            <textarea 
              v-model="store.answers[currentQ.id]"
              class="w-full bg-surface-container-low border-none rounded-xl p-6 text-on-surface text-lg leading-relaxed placeholder:text-outline focus:ring-2 focus:ring-primary/30 focus:bg-surface-container-lowest transition-all outline-none resize-none" 
              placeholder="请输入您的回答..." 
              rows="10"
            ></textarea>
            <div class="absolute bottom-4 right-4 flex items-center gap-2 text-on-surface-variant/60 text-xs font-medium">
              <Edit3 class="w-4 h-4" />
              <span>建议字数：200-500字</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Hints Bento -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-secondary-container/30 rounded-xl p-6 flex flex-col justify-between min-h-[140px]">
          <Lightbulb class="w-8 h-8 text-on-secondary-container" />
          <div>
            <h3 class="font-bold text-on-secondary-container">答题提示</h3>
            <p class="text-xs text-on-secondary-container/80">{{ currentQ.hint || '请仔细阅读题目要求，选择最符合题意的选项。' }}</p>
          </div>
        </div>
        <div v-if="currentQ.type === 'short'" class="bg-tertiary/10 rounded-xl p-6 flex flex-col justify-between min-h-[140px]">
          <Stars class="w-8 h-8 text-tertiary" />
          <div>
            <h4 class="text-sm font-bold text-tertiary mb-1">评分标准</h4>
            <p class="text-xs text-tertiary/80 leading-normal">逻辑严密性 (5分)、理论深度 (5分)、案例贴合度 (5分)。</p>
          </div>
        </div>
        <div v-else class="relative rounded-xl overflow-hidden min-h-[140px]">
          <img class="absolute inset-0 w-full h-full object-cover" src="https://picsum.photos/seed/security/400/200" alt="Security" />
          <div class="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-end p-6">
            <span class="text-white font-bold text-sm">安全合规考试 2024</span>
          </div>
        </div>
      </div>
    </main>

    <nav class="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-t border-outline-variant/10 shadow-lg">
      <div class="max-w-4xl mx-auto flex justify-around items-center px-6 py-3 gap-4">
        <div class="flex items-center gap-6">
          <button @click="showAnswerSheet = true" class="flex flex-col items-center justify-center text-on-surface-variant px-4 py-2 hover:opacity-90 transition-opacity">
            <LayoutGrid class="w-6 h-6 mb-1" />
            <span class="text-xs font-medium">答题卡</span>
          </button>
          <button @click="prevQuestion" class="flex flex-col items-center justify-center text-on-surface-variant px-4 py-2 hover:opacity-90 transition-opacity">
            <ChevronLeft class="w-6 h-6 mb-1" />
            <span class="text-xs font-medium">上一题</span>
          </button>
        </div>
        <button @click="nextQuestion" class="flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary-container text-white rounded-lg px-12 py-2 hover:opacity-90 transition-opacity active:scale-[0.98]">
          <ChevronRight class="w-6 h-6 mb-1" />
          <span class="text-xs font-medium">{{ currentQuestionIndex === store.questions.length - 1 ? '提交试卷' : '下一题' }}</span>
        </button>
      </div>
    </nav>

    <!-- Submit Modal -->
    <div v-if="showSubmitModal" class="fixed inset-0 z-[100] bg-on-surface/20 backdrop-blur-md flex items-center justify-center p-6">
      <div class="bg-surface-container-lowest w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/20">
        <div class="p-8 text-center">
          <div class="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 class="w-12 h-12 text-primary" />
          </div>
          <h2 class="text-2xl font-bold text-on-surface mb-2 tracking-tight">确认交卷吗？</h2>
          <p class="text-on-surface-variant mb-8 px-4">请核对您的答题进度，交卷后将无法再次修改答案。</p>
          <div class="grid grid-cols-2 gap-4 mb-10">
            <div class="bg-surface-container-low rounded-xl p-4 flex flex-col items-center justify-center border border-outline-variant/10">
              <span class="text-xs font-medium text-on-surface-variant uppercase tracking-widest mb-1">已答题目</span>
              <span class="text-3xl font-black text-primary">{{ Object.keys(store.answers).length }}</span>
            </div>
            <div class="bg-surface-container-low rounded-xl p-4 flex flex-col items-center justify-center border border-outline-variant/10">
              <span class="text-xs font-medium text-on-surface-variant uppercase tracking-widest mb-1">未答题目</span>
              <span class="text-3xl font-black text-error">{{ store.questions.length - Object.keys(store.answers).length }}</span>
            </div>
          </div>
          <div class="flex flex-col gap-3">
            <button @click="submitExam" class="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
              确认交卷
            </button>
            <button @click="showSubmitModal = false" class="w-full py-4 bg-transparent text-on-surface-variant font-semibold rounded-xl hover:bg-surface-container transition-colors">
              继续答题
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Answer Sheet Modal -->
    <div v-if="showAnswerSheet" class="fixed inset-0 z-[100] bg-on-surface/20 backdrop-blur-md flex items-center justify-center p-6">
      <div class="bg-surface-container-lowest w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div class="p-6 border-b border-outline-variant/20 flex justify-between items-center">
          <h2 class="text-xl font-bold text-primary">答题卡总览</h2>
          <button @click="showAnswerSheet = false" class="p-2 hover:bg-surface-container rounded-full"><X class="w-6 h-6" /></button>
        </div>
        <div class="flex-grow overflow-y-auto p-6">
          <div class="grid grid-cols-5 sm:grid-cols-10 gap-3">
            <button 
              v-for="(q, index) in store.questions" 
              :key="q.id"
              @click="currentQuestionIndex = index; showAnswerSheet = false"
              :class="store.answers[q.id] ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant'"
              class="aspect-square flex items-center justify-center rounded-lg font-bold transition-all active:scale-95"
            >
              {{ index + 1 }}
            </button>
          </div>
        </div>
        <div class="p-6 bg-surface-container-low flex justify-center">
          <button @click="showAnswerSheet = false" class="px-8 py-2 bg-primary text-white rounded-lg font-bold">返回当前题</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { User, Lock, Eye, EyeOff, ArrowRight, Check, Shield, Activity } from 'lucide-vue-next';

const router = useRouter();
const username = ref('');
const password = ref('');
const showPassword = ref(false);
const rememberMe = ref(false);

const handleLogin = () => {
  // Simple mock login
  router.push('/dashboard');
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-surface">
    <!-- Background Accents -->
    <div class="absolute inset-0 z-0">
      <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary-container/10 blur-[120px]"></div>
    </div>

    <main class="relative z-10 w-full max-w-[1100px] grid md:grid-cols-2 bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(25,28,29,0.04)]">
      <!-- Left Section: Hero -->
      <section class="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-primary to-primary-container text-on-primary">
        <div>
          <div class="flex items-center gap-3 mb-12">
            <div class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <Activity class="w-6 h-6 text-white" />
            </div>
            <span class="text-xl font-bold tracking-wider">考试系统</span>
          </div>
          <h1 class="text-4xl font-extrabold leading-tight mb-6">
            专注、专业、<br/>高效的考核体验
          </h1>
          <p class="text-white/80 text-lg max-w-sm">
            为企业提供一站式在线考试解决方案，助力人才评估与技能认证。
          </p>
        </div>

        <div class="space-y-6">
          <div class="flex items-center gap-4 bg-white/5 p-4 rounded-lg">
            <Shield class="w-6 h-6 text-white" />
            <div class="text-sm">
              <p class="font-bold">数据加密保护</p>
              <p class="opacity-70">确保考试公平与信息安全</p>
            </div>
          </div>
          <div class="flex items-center gap-4 bg-white/5 p-4 rounded-lg">
            <Activity class="w-6 h-6 text-white" />
            <div class="text-sm">
              <p class="font-bold">实时智能监考</p>
              <p class="opacity-70">防作弊系统多维度监控</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Right Section: Form -->
      <section class="p-8 md:p-16 flex flex-col justify-center">
        <div class="md:hidden flex items-center justify-center gap-2 mb-12">
          <Activity class="w-8 h-8 text-primary" />
          <span class="text-xl font-bold text-primary">考试系统</span>
        </div>

        <div class="mb-10">
          <h2 class="text-2xl font-bold text-on-surface mb-2">欢迎回来</h2>
          <p class="text-on-surface-variant">请登录您的企业账户以继续</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div class="space-y-2">
            <label class="text-sm font-medium text-on-surface-variant flex items-center gap-2">
              <User class="w-4 h-4" />
              用户名
            </label>
            <input 
              v-model="username"
              type="text" 
              placeholder="请输入工号或邮箱"
              class="w-full px-4 py-3 rounded-lg bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-200 placeholder:text-outline outline-none"
            />
          </div>

          <div class="space-y-2">
            <label class="text-sm font-medium text-on-surface-variant flex items-center gap-2">
              <Lock class="w-4 h-4" />
              密码
            </label>
            <div class="relative">
              <input 
                v-model="password"
                :type="showPassword ? 'text' : 'password'" 
                placeholder="请输入您的密码"
                class="w-full px-4 py-3 rounded-lg bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-200 placeholder:text-outline outline-none"
              />
              <button 
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
              >
                <Eye v-if="!showPassword" class="w-5 h-5" />
                <EyeOff v-else class="w-5 h-5" />
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between py-2">
            <label class="flex items-center gap-2 cursor-pointer group">
              <div class="relative flex items-center">
                <input 
                  v-model="rememberMe"
                  type="checkbox" 
                  class="peer appearance-none w-5 h-5 border-2 border-outline-variant rounded checked:bg-primary checked:border-primary transition-all cursor-pointer"
                />
                <Check class="absolute text-white w-4 h-4 opacity-0 peer-checked:opacity-100 left-1/2 -translate-x-1/2" />
              </div>
              <span class="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">记住密码</span>
            </label>
            <a href="#" class="text-sm text-primary font-medium hover:underline underline-offset-4">忘记密码？</a>
          </div>

          <button 
            type="submit"
            class="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-lg font-bold text-lg shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            立即登录
            <ArrowRight class="w-5 h-5" />
          </button>
        </form>

        <div class="mt-12 text-center">
          <p class="text-sm text-on-surface-variant">
            登录即表示您同意我们的 <a href="#" class="text-primary hover:underline">服务协议</a> 和 <a href="#" class="text-primary hover:underline">隐私政策</a>
          </p>
        </div>
      </section>
    </main>

    <footer class="absolute bottom-6 left-0 w-full text-center px-4">
      <p class="text-xs text-on-surface-variant opacity-60">
        © 2024 企业考试管理系统 · 技术支持：数字化研发部
      </p>
    </footer>
  </div>
</template>

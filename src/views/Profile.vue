<script setup lang="ts">
import { useRouter } from 'vue-router';
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Building2, 
  MapPin, 
  BadgeCheck, 
  ChevronRight, 
  Settings, 
  ShieldCheck, 
  LogOut,
  ClipboardList,
  History
} from 'lucide-vue-next';

const router = useRouter();

const userInfo = {
  name: '陈先生',
  employeeId: '8829',
  phone: '138 **** 8829',
  company: '青岛分公司',
  branch: '大亚北站网点',
  title: '高级架构师',
  department: '技术部'
};

const handleLogout = () => {
  router.push('/login');
};
</script>

<template>
  <div class="bg-surface min-h-screen pb-24">
    <!-- TopAppBar -->
    <header class="w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <div class="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <div class="flex items-center gap-3">
          <ArrowLeft class="w-6 h-6 text-primary cursor-pointer" @click="router.back()" />
          <h1 class="text-lg font-bold tracking-wider text-primary">个人中心</h1>
        </div>
        <button class="p-2 hover:bg-surface-container rounded-full transition-colors">
          <Settings class="w-5 h-5 text-on-surface-variant" />
        </button>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-4 py-8">
      <!-- Profile Header Card -->
      <section class="bg-gradient-to-br from-primary to-primary-container rounded-2xl p-8 text-white shadow-xl mb-8 relative overflow-hidden">
        <div class="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div class="relative">
            <div class="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-md border-2 border-white/30 overflow-hidden shadow-inner">
              <img src="https://picsum.photos/seed/user/200/200" alt="Avatar" class="w-full h-full object-cover" />
            </div>
            <div class="absolute -bottom-2 -right-2 bg-white text-primary p-1.5 rounded-lg shadow-lg">
              <BadgeCheck class="w-4 h-4" />
            </div>
          </div>
          <div class="text-center md:text-left">
            <h2 class="text-3xl font-black tracking-tight">{{ userInfo.name }}</h2>
            <p class="text-white/80 font-medium mt-1">{{ userInfo.department }} · {{ userInfo.title }}</p>
            <div class="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
              <span class="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">工号: {{ userInfo.employeeId }}</span>
              <span class="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">在职</span>
            </div>
          </div>
        </div>
        <!-- Decorative Background Shape -->
        <div class="absolute -right-12 -top-12 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
      </section>

      <!-- Info Bento Grid -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div class="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex items-center gap-4 group hover:bg-surface-container-low transition-colors">
          <div class="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <Phone class="w-6 h-6" />
          </div>
          <div>
            <p class="text-xs text-on-surface-variant font-bold uppercase tracking-widest">手机号</p>
            <p class="text-lg font-bold text-on-surface">{{ userInfo.phone }}</p>
          </div>
        </div>

        <div class="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex items-center gap-4 group hover:bg-surface-container-low transition-colors">
          <div class="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <Building2 class="w-6 h-6" />
          </div>
          <div>
            <p class="text-xs text-on-surface-variant font-bold uppercase tracking-widest">所属公司</p>
            <p class="text-lg font-bold text-on-surface">{{ userInfo.company }}</p>
          </div>
        </div>

        <div class="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex items-center gap-4 group hover:bg-surface-container-low transition-colors md:col-span-2">
          <div class="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <MapPin class="w-6 h-6" />
          </div>
          <div>
            <p class="text-xs text-on-surface-variant font-bold uppercase tracking-widest">所属网点</p>
            <p class="text-lg font-bold text-on-surface">{{ userInfo.branch }}</p>
          </div>
        </div>
      </section>

      <!-- Action List -->
      <section class="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10">
        <div class="p-4 border-b border-outline-variant/10 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer group">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
              <ShieldCheck class="w-5 h-5" />
            </div>
            <span class="font-bold text-on-surface">账号安全</span>
          </div>
          <ChevronRight class="w-5 h-5 text-outline group-hover:translate-x-1 transition-transform" />
        </div>
        
        <div @click="handleLogout" class="p-4 flex items-center justify-between hover:bg-red-50 transition-colors cursor-pointer group">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-error">
              <LogOut class="w-5 h-5" />
            </div>
            <span class="font-bold text-error">退出登录</span>
          </div>
          <ChevronRight class="w-5 h-5 text-error/30 group-hover:translate-x-1 transition-transform" />
        </div>
      </section>
    </main>

    <!-- BottomNavBar -->
    <nav class="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl flex justify-around items-center px-6 py-3 border-t border-outline-variant/10 shadow-lg">
      <router-link to="/dashboard" class="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:opacity-90 transition-opacity">
        <ClipboardList class="w-6 h-6" />
        <span class="text-xs font-medium mt-1">考试</span>
      </router-link>
      <a href="#" class="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:opacity-90 transition-opacity">
        <History class="w-6 h-6" />
        <span class="text-xs font-medium mt-1">记录</span>
      </a>
      <router-link to="/profile" class="flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary-container text-white rounded-lg px-8 py-2 active:scale-[0.98] transition-transform">
        <User class="w-6 h-6" />
        <span class="text-xs font-medium mt-1">我的</span>
      </router-link>
    </nav>
  </div>
</template>

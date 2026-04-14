import { defineStore } from 'pinia';

export interface Question {
  id: number;
  type: 'single' | 'multiple' | 'boolean' | 'short';
  title: string;
  options?: { label: string; value: string }[];
  score: number;
  hint?: string;
  answer?: any;
}

export const useExamStore = defineStore('exam', {
  state: () => ({
    currentExam: {
      id: '1',
      title: '2024年高级架构师专业技术认证考试',
      totalScore: 100,
      passingScore: 80,
      duration: 90, // minutes
      remainingAttempts: 2,
    },
    questions: [
      {
        id: 12,
        type: 'single',
        title: '在企业网络安全架构中，关于“零信任” (Zero Trust) 模型的描述，以下哪项是最准确的？',
        score: 2.0,
        options: [
          { label: 'A', value: '默认信任企业内网的所有设备，仅对来自外网的请求进行严格的多因素身份验证。' },
          { label: 'B', value: '基于“永不信任，始终验证”原则，无论请求源自内网还是外网，均需进行持续的身份验证与授权。' },
          { label: 'C', value: '通过部署高强度的物理防火墙，并在内部网络中禁用所有无线连接以消除潜在的安全漏洞。' },
          { label: 'D', value: '仅依靠静态口令管理系统，限制不同部门之间的数据流动，从而实现最低限度的访问权限。' },
        ],
        hint: '零信任架构的核心在于动态权限校验，而非仅仅依赖网络边界。',
      },
      {
        id: 13,
        type: 'boolean',
        title: '在企业网络安全准则中，任何情况下员工都不应将公司配发的身份认证硬件（如UKey）借给他人使用，即使是为了处理紧急的公关业务。',
        score: 2.0,
      },
      {
        id: 14,
        type: 'short',
        title: '请结合公司目前的数字化转型战略，谈谈你对“数据中台”在业务赋能方面的理解，并列举至少两个实际应用场景。',
        score: 15.0,
        hint: '考虑从数据集成、资产化管理、服务化输出三个维度进行阐述。',
      }
    ] as Question[],
    answers: {} as Record<number, any>,
    startTime: null as number | null,
  }),
  getters: {
    progress: (state) => {
      const answered = Object.keys(state.answers).length;
      return Math.round((answered / state.questions.length) * 100);
    }
  },
  actions: {
    setAnswer(questionId: number, answer: any) {
      this.answers[questionId] = answer;
    },
    startExam() {
      this.startTime = Date.now();
    }
  }
});

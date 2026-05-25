import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { createActiveTask } from '../data/taskMock';
import { DEFAULT_MCP_TOOLS } from '../data/mcpTools';
import { STORE_SKILLS } from '../data/skillsData';
import { ActiveTask } from '../types/task';
import {
  CreatedSkill,
  Skill,
  SkillTag,
  UserRole,
} from '../types/skill';
import { CustomMcpConnection, InputMcpTag } from '../types/attachment';

export type PageKey =
  | 'home'
  | 'knowledge'
  | 'skills'
  | 'task'
  | 'agent-workbench'
  | 'agent-canvas';
export type SkillsInitialTab = 'plaza' | 'assets' | 'store' | 'mcp' | 'mine';

const DEMO_USERS: Record<UserRole, { id: string; name: string; role: UserRole }> = {
  admin: { id: 'user-admin-1', name: '平台管理员', role: 'admin' },
  user: { id: 'user-normal-1', name: '普通用户', role: 'user' },
};

interface AppContextValue {
  currentPage: PageKey;
  setCurrentPage: (page: PageKey) => void;
  currentUserRole: UserRole;
  setCurrentUserRole: (role: UserRole) => void;
  currentUserId: string;
  currentUserName: string;
  activeAgentId: string | null;
  openAgentWorkbench: () => void;
  openAgentCanvas: (agentId: string) => void;
  backToMainApp: () => void;
  backToAgentWorkbench: () => void;
  installedSkillIds: string[];
  createdSkills: CreatedSkill[];
  installedMcpIds: string[];
  installSkill: (skillId: string) => void;
  uninstallSkill: (skillId: string) => void;
  uninstallMcp: (mcpId: string) => void;
  isSkillInstalled: (skillId: string) => boolean;
  addCreatedSkill: (
    skill: Omit<CreatedSkill, 'id' | 'createdAt' | 'heat'>,
    opts?: { autoInstall?: boolean },
  ) => void;
  updateCreatedSkill: (id: string, patch: Partial<CreatedSkill>) => void;
  deleteCreatedSkill: (id: string) => void;
  getSkillById: (id: string) => Skill | CreatedSkill | undefined;
  pendingSkillTag: SkillTag | null;
  setPendingSkillTag: (tag: SkillTag | null) => void;
  pendingMcpTag: InputMcpTag | null;
  setPendingMcpTag: (tag: InputMcpTag | null) => void;
  useSkillOnHome: (skill: Skill | CreatedSkill) => void;
  useMcpOnHome: (id: string, name: string) => void;
  activeTask: ActiveTask | null;
  startTaskFromHome: (message: string, skillTag: SkillTag | null, mcpTag: InputMcpTag | null) => void;
  skillsInitialTab: SkillsInitialTab;
  openSkillsStore: () => void;
  openMyAssets: () => void;
  connectMcpTools: () => void;
  installMcp: (mcpId: string) => void;
  addCustomMcpConnection: (
    payload: Omit<CustomMcpConnection, 'id' | 'createdAt'>,
    opts?: { autoInstall?: boolean },
  ) => void;
  updateCustomMcpConnection: (id: string, patch: Partial<CustomMcpConnection>) => void;
  deleteCustomMcpConnection: (id: string) => void;
  customMcpConnections: CustomMcpConnection[];
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageKey>('home');
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('admin');
  const [installedSkillIdsByUser, setInstalledSkillIdsByUser] = useState<Record<string, string[]>>({
    [DEMO_USERS.admin.id]: [
      'office-meeting',
      'legal-contract-review',
      'platform-custom-1',
    ],
    [DEMO_USERS.user.id]: ['office-meeting'],
  });
  const [createdSkills, setCreatedSkills] = useState<CreatedSkill[]>([
    {
      id: 'created-custom-1',
      nameZh: '竞品监控日报',
      nameEn: 'competitor-daily',
      description: '每日抓取竞品动态，生成摘要日报推送。',
      developer: '我',
      category: '办公',
      heat: 0,
      createdAt: '2026-05-20',
      icon: '📡',
      whenToUse: '用户需要监控竞品动态、行业资讯或生成每日竞品摘要时使用',
      metaDescription: 'Daily competitor monitoring and digest generation skill',
      scope: 'mine',
      ownerType: 'personal',
      creatorId: DEMO_USERS.admin.id,
      creatorName: DEMO_USERS.admin.name,
      creatorRole: 'admin',
      publishStatus: 'draft',
      visibility: 'private',
      autoInstallToCreator: true,
      skillMd: `# competitor-daily

## 能力说明
每日自动抓取配置的竞品信息源（官网、公众号、新闻、招聘页等），汇总关键动态并生成结构化日报，支持推送至飞书 / 企业微信。

## 触发条件
- 用户请求「竞品日报」「监控竞品动态」「行业动态汇总」
- 定时任务触发（默认每日 9:00）

## 输入要求
1. 监控对象列表（公司名 + 信息源 URL）
2. 关注维度：产品发布 / 融资 / 人事 / 定价 / 营销动作
3. 可选：对比维度、输出模板

## 处理流程
1. **数据采集**：按源站规则抓取 Title、摘要、链接、发布时间
2. **去重与分类**：合并同源转载，按维度归类
3. **重要性评分**：基于关键词、传播量、与业务相关度打分
4. **摘要生成**：Top 动态 + 一句话解读 + 建议跟进动作
5. **日报输出**：Markdown / 飞书文档格式

## 输出格式
- **今日概览**：监控源数量、新增动态数、高优先级条数
- **分竞品动态**：竞品名 | 动态类型 | 摘要 | 链接 | 建议动作
- **行业信号**：跨竞品共性趋势（如有）

## 注意事项
- 仅使用公开信息源，遵守 robots 与站点 ToS
- 不编造未出现的融资、产品发布等信息`,
      referenceFiles: {
        'references/README.md':
          '# References\n\n- 竞品列表模板.xlsx\n- 信息源配置示例.json',
        'assets/.gitkeep': '',
      },
    },
    {
      id: 'platform-custom-1',
      nameZh: '销售线索优先级评分',
      nameEn: 'lead-priority-score',
      description: '根据客户画像、跟进阶段和行为信号，输出线索优先级评分与跟进建议。',
      developer: '平台管理员',
      category: '办公',
      heat: 420,
      createdAt: '2026-05-23',
      icon: '🎯',
      whenToUse: '当销售团队需要统一判断线索优先级与跟进顺序时使用',
      metaDescription: 'Lead scoring skill for platform-wide sales operations',
      scope: 'platform',
      ownerType: 'platform',
      creatorId: DEMO_USERS.admin.id,
      creatorName: DEMO_USERS.admin.name,
      creatorRole: 'admin',
      publishStatus: 'published',
      visibility: 'org',
      autoInstallToCreator: true,
      skillMd: `# lead-priority-score

## 能力说明
根据客户规模、互动频次、商机阶段、异议风险等信号，为销售线索生成优先级评分，并给出下一步跟进建议。

## 触发条件
- 用户需要“线索评分”“客户优先级排序”“销售跟进节奏建议”

## 输出
- 优先级分层
- 关键判断依据
- 建议跟进动作`,
      referenceFiles: {
        'references/README.md': '# References\n\n- lead-scoring-rules.xlsx',
        'assets/.gitkeep': '',
      },
    },
  ]);
  const [installedMcpIdsByUser, setInstalledMcpIdsByUser] = useState<Record<string, string[]>>({
    [DEMO_USERS.admin.id]: ['mcp-browser', 'mcp-sandbox', 'custom-mcp-platform-demo'],
    [DEMO_USERS.user.id]: ['mcp-browser'],
  });
  const [customMcpConnections, setCustomMcpConnections] = useState<CustomMcpConnection[]>([
    {
      id: 'custom-mcp-platform-demo',
      icon: '🔗',
      name: '内部 CRM 连接器',
      description: '连接内部 CRM 系统，提供客户资料读取与业务查询能力。',
      category: '办公',
      configType: 'url',
      config: 'https://crm.baizhi.internal/mcp',
      ownerType: 'platform',
      creatorId: DEMO_USERS.admin.id,
      creatorName: DEMO_USERS.admin.name,
      creatorRole: 'admin',
      publishStatus: 'published',
      visibility: 'org',
      autoInstallToCreator: true,
      createdAt: '2026-05-24',
    },
  ]);
  const [pendingSkillTag, setPendingSkillTag] = useState<SkillTag | null>(null);
  const [pendingMcpTag, setPendingMcpTag] = useState<InputMcpTag | null>(null);
  const [activeTask, setActiveTask] = useState<ActiveTask | null>(null);
  const [skillsInitialTab, setSkillsInitialTab] = useState<SkillsInitialTab>('store');
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null);
  const [mainAppPage, setMainAppPage] = useState<PageKey>('home');
  const currentUser = DEMO_USERS[currentUserRole];
  const installedSkillIds = installedSkillIdsByUser[currentUser.id] ?? [];
  const installedMcpIds = installedMcpIdsByUser[currentUser.id] ?? [];

  useEffect(() => {
    if (['home', 'knowledge', 'skills', 'task'].includes(currentPage)) {
      setMainAppPage(currentPage);
    }
  }, [currentPage]);

  const getSkillById = useCallback(
    (id: string) => {
      const fromStore = STORE_SKILLS.find((s) => s.id === id);
      if (fromStore) return fromStore;
      return createdSkills.find((s) => s.id === id);
    },
    [createdSkills],
  );

  const installSkill = useCallback((skillId: string) => {
    setInstalledSkillIdsByUser((prev) => {
      const currentInstalled = prev[currentUser.id] ?? [];
      if (currentInstalled.includes(skillId)) return prev;
      return { ...prev, [currentUser.id]: [...currentInstalled, skillId] };
    });
  }, [currentUser.id]);

  const uninstallSkill = useCallback((skillId: string) => {
    setInstalledSkillIdsByUser((prev) => ({
      ...prev,
      [currentUser.id]: (prev[currentUser.id] ?? []).filter((id) => id !== skillId),
    }));
  }, [currentUser.id]);

  const uninstallMcp = useCallback((mcpId: string) => {
    setInstalledMcpIdsByUser((prev) => ({
      ...prev,
      [currentUser.id]: (prev[currentUser.id] ?? []).filter((id) => id !== mcpId),
    }));
  }, [currentUser.id]);

  const isSkillInstalled = useCallback(
    (skillId: string) => installedSkillIds.includes(skillId),
    [installedSkillIds],
  );

  const addCreatedSkill = useCallback(
    (
      skill: Omit<CreatedSkill, 'id' | 'createdAt' | 'heat'>,
      opts?: { autoInstall?: boolean },
    ) => {
      const item: CreatedSkill = {
        ...skill,
        id: `created-${Date.now()}`,
        heat: 0,
        createdAt: new Date().toISOString().slice(0, 10),
        creatorId: skill.creatorId ?? currentUser.id,
        creatorName: skill.creatorName ?? currentUser.name,
        creatorRole: skill.creatorRole ?? currentUser.role,
      };
      setCreatedSkills((prev) => [item, ...prev]);
      if ((skill.ownerType ?? 'personal') === 'personal' || opts?.autoInstall) {
        setInstalledSkillIdsByUser((prev) => {
          const currentInstalled = prev[currentUser.id] ?? [];
          if (currentInstalled.includes(item.id)) return prev;
          return { ...prev, [currentUser.id]: [...currentInstalled, item.id] };
        });
      }
    },
    [currentUser],
  );

  const updateCreatedSkill = useCallback((id: string, patch: Partial<CreatedSkill>) => {
    setCreatedSkills((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, ...patch, updatedAt: patch.updatedAt ?? new Date().toISOString().slice(0, 10) }
          : s,
      ),
    );
  }, []);

  const deleteCreatedSkill = useCallback((id: string) => {
    setCreatedSkills((prev) => prev.filter((s) => s.id !== id));
    setInstalledSkillIdsByUser((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((userId) => {
        next[userId] = next[userId].filter((sid) => sid !== id);
      });
      return next;
    });
  }, []);

  const useSkillOnHome = useCallback((skill: Skill | CreatedSkill) => {
    setPendingSkillTag({
      id: skill.id,
      nameZh: skill.nameZh,
      nameEn: skill.nameEn,
    });
    setCurrentPage('home');
  }, []);

  const useMcpOnHome = useCallback((id: string, name: string) => {
    setPendingMcpTag({ kind: 'mcp', id, name });
    setCurrentPage('home');
  }, []);

  const startTaskFromHome = useCallback((message: string, skillTag: SkillTag | null, mcpTag: InputMcpTag | null) => {
    const task = createActiveTask(message.trim(), skillTag, mcpTag);
    setActiveTask(task);
    setCurrentPage('task');
  }, []);

  const openSkillsStore = useCallback(() => {
    setSkillsInitialTab('plaza');
    setCurrentPage('skills');
  }, []);

  const openMyAssets = useCallback(() => {
    setSkillsInitialTab('assets');
    setCurrentPage('skills');
  }, []);

  const connectMcpTools = useCallback(() => {
    setInstalledMcpIdsByUser((prev) => ({
      ...prev,
      [currentUser.id]: DEFAULT_MCP_TOOLS.map((t) => t.id),
    }));
  }, [currentUser.id]);

  const installMcp = useCallback((mcpId: string) => {
    setInstalledMcpIdsByUser((prev) => {
      const currentInstalled = prev[currentUser.id] ?? [];
      if (currentInstalled.includes(mcpId)) return prev;
      return { ...prev, [currentUser.id]: [...currentInstalled, mcpId] };
    });
  }, [currentUser.id]);

  const addCustomMcpConnection = useCallback(
    (
      payload: Omit<CustomMcpConnection, 'id' | 'createdAt'>,
      opts?: { autoInstall?: boolean },
    ) => {
      const item: CustomMcpConnection = {
        ...payload,
        id: `custom-mcp-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        creatorId: payload.creatorId ?? currentUser.id,
        creatorName: payload.creatorName ?? currentUser.name,
        creatorRole: payload.creatorRole ?? currentUser.role,
      };
      setCustomMcpConnections((prev) => [item, ...prev]);
      if ((payload.ownerType ?? 'personal') === 'personal' || opts?.autoInstall) {
        setInstalledMcpIdsByUser((prev) => {
          const currentInstalled = prev[currentUser.id] ?? [];
          if (currentInstalled.includes(item.id)) return prev;
          return { ...prev, [currentUser.id]: [...currentInstalled, item.id] };
        });
      }
    },
    [currentUser],
  );

  const updateCustomMcpConnection = useCallback(
    (id: string, patch: Partial<CustomMcpConnection>) => {
      setCustomMcpConnections((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                ...patch,
                updatedAt: patch.updatedAt ?? new Date().toISOString().slice(0, 10),
              }
            : item,
        ),
      );
    },
    [],
  );

  const deleteCustomMcpConnection = useCallback((id: string) => {
    setCustomMcpConnections((prev) => prev.filter((item) => item.id !== id));
    setInstalledMcpIdsByUser((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((userId) => {
        next[userId] = next[userId].filter((mid) => mid !== id);
      });
      return next;
    });
  }, []);

  const openAgentWorkbench = useCallback(() => {
    setActiveAgentId(null);
    setCurrentPage('agent-workbench');
  }, []);

  const openAgentCanvas = useCallback((agentId: string) => {
    setActiveAgentId(agentId);
    setCurrentPage('agent-canvas');
  }, []);

  const backToMainApp = useCallback(() => {
    setActiveAgentId(null);
    setCurrentPage(mainAppPage);
  }, [mainAppPage]);

  const backToAgentWorkbench = useCallback(() => {
    setActiveAgentId(null);
    setCurrentPage('agent-workbench');
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      currentPage,
      setCurrentPage,
      currentUserRole,
      setCurrentUserRole,
      currentUserId: currentUser.id,
      currentUserName: currentUser.name,
      activeAgentId,
      openAgentWorkbench,
      openAgentCanvas,
      backToMainApp,
      backToAgentWorkbench,
      installedSkillIds,
      createdSkills,
      installedMcpIds,
      installSkill,
      uninstallSkill,
      uninstallMcp,
      isSkillInstalled,
      addCreatedSkill,
      updateCreatedSkill,
      deleteCreatedSkill,
      getSkillById,
      pendingSkillTag,
      setPendingSkillTag,
      pendingMcpTag,
      setPendingMcpTag,
      useSkillOnHome,
      useMcpOnHome,
      activeTask,
      startTaskFromHome,
      skillsInitialTab,
      openSkillsStore,
      openMyAssets,
      connectMcpTools,
      installMcp,
      addCustomMcpConnection,
      updateCustomMcpConnection,
      deleteCustomMcpConnection,
      customMcpConnections,
    }),
    [
      currentPage,
      currentUserRole,
      currentUser,
      activeAgentId,
      openAgentWorkbench,
      openAgentCanvas,
      backToMainApp,
      backToAgentWorkbench,
      installedSkillIds,
      createdSkills,
      installedMcpIds,
      installSkill,
      uninstallSkill,
      uninstallMcp,
      isSkillInstalled,
      addCreatedSkill,
      updateCreatedSkill,
      deleteCreatedSkill,
      getSkillById,
      pendingSkillTag,
      useSkillOnHome,
      useMcpOnHome,
      pendingMcpTag,
      activeTask,
      startTaskFromHome,
      skillsInitialTab,
      openSkillsStore,
      openMyAssets,
      connectMcpTools,
      installMcp,
      addCustomMcpConnection,
      updateCustomMcpConnection,
      deleteCustomMcpConnection,
      customMcpConnections,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

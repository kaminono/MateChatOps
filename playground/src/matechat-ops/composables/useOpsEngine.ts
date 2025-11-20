import { ref, reactive } from 'vue';

// 定义服务器数据结构
export interface ServerNode {
  id: string;
  name: string;
  ip: string;
  cpu: number; // 0-100
  memory: number; // 0-100
  status: 'running' | 'error' | 'stopped';
  uptime: string;
}

export function useOpsEngine() {
  const isProcessing = ref(false);

  // 1. Mock 服务器数据 (注意：Server-02 是故障机)
  const serverList = reactive<ServerNode[]>([
    { id: 's1', name: 'Web-Front-01', ip: '192.168.1.101', cpu: 45, memory: 60, status: 'running', uptime: '14d 2h' },
    { id: 's2', name: 'API-Backend-02', ip: '192.168.1.102', cpu: 98, memory: 92, status: 'error', uptime: '45d 12h' }, // 💥 故障节点
    { id: 's3', name: 'DB-Master-01', ip: '192.168.1.201', cpu: 23, memory: 40, status: 'running', uptime: '120d 5h' },
  ]);

  // 2. 模拟日志数据
  const errorLogs = `
[Error] 2025-11-20 03:14:22 Connection timed out
at /var/www/api/libs/db_connect.js:45:12
at Layer.handle [as handle_request] (/node_modules/express/lib/router/layer.js:95:5)
[Fatal] CPU usage exceeded threshold (98%)
[Warn] Memory leak detected in worker process #3
  `.trim();

  // 3. 核心：指令解析器
  const processCommand = async (text: string) => {
    isProcessing.value = true;
    // 模拟网络延迟
    await new Promise(r => setTimeout(r, 600));

    let result = null;

    // --- 意图识别 ---
    
    // A. 检查状态
    if (text.includes('状态') || text.includes('监控') || text.includes('列表')) {
      result = {
        type: 'server_list', // 渲染服务器卡片列表
        content: '已获取当前集群节点状态：',
        data: serverList
      };
    }
    // B. 查看日志
    else if (text.includes('日志') || text.includes('log') || text.includes('报错')) {
      result = {
        type: 'log_terminal', // 渲染终端代码块
        content: '捕获到最近 10 行异常日志：',
        data: errorLogs
      };
    }
    // C. 重启服务 (模拟修复)
    else if (text.includes('重启') || text.includes('修复')) {
      // 找到故障机器
      const errorNode = serverList.find(s => s.status === 'error');
      if (errorNode) {
        // 模拟重启过程
        errorNode.status = 'stopped'; // 先变灰
        await new Promise(r => setTimeout(r, 1500)); // 等待
        errorNode.status = 'running'; // 变绿
        errorNode.cpu = 30; // 负载恢复
        errorNode.memory = 40;
        
        result = {
          type: 'text',
          content: `✅ 成功重启节点 [${errorNode.name}]，各项指标已恢复正常。`
        };
      } else {
        result = {
          type: 'text',
          content: '当前没有异常节点需要重启。系统运行健康。'
        };
      }
    }
    // D. 未知指令
    else {
      result = {
        type: 'text',
        content: '指令未识别。您可以尝试输入：“检查服务器状态”、“查看报错日志”或“重启故障节点”。'
      };
    }

    isProcessing.value = false;
    return result;
  };

  return { serverList, isProcessing, processCommand };
}
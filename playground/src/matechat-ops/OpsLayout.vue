<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
// 引入 MateChat 组件
// import McLayout from '@matechat/core';
// import McHeader from '@matechat/core';
// import McLayoutContent from '@matechat/coret';
// import McLayoutSender from '@matechat/core';
// import McBubble from '@matechat/core';
// import McInput from '@matechat/core';

// 引入自定义组件
import ServerCard from './components/ServerCard.vue';
import LogTerminal from './components/LogTerminal.vue';
import { useOpsEngine } from './composables/useOpsEngine';
import logoUrl from '../assets/logo.svg';


const { serverList, isProcessing, processCommand } = useOpsEngine();
const inputValue = ref('');
const messages = ref<any[]>([
  { id: 1, role: 'admin', content: 'ChatOps 系统就绪。检测到 [API-Backend-02] 负载异常，请指示。' }
]);

// 滚动到底部
const scrollToBottom = () => {
  const container = document.querySelector('.msg-container');
  if (container) container.scrollTop = container.scrollHeight;
};

const onSubmit = async (val: string) => {
  if (!val.trim()) return;
  
  // 1. 用户消息上屏
  messages.value.push({ id: Date.now(), role: 'user', content: val });
  const userText = inputValue.value;
  inputValue.value = '';

  // 2. 系统处理中
  messages.value.push({ id: 'loading', role: 'admin', content: 'Executing...', type: 'text' });
  await nextTick(); scrollToBottom();

  // 3. 调用逻辑引擎
  const res = await processCommand(userText);

  // 4. 移除 loading，显示结果
  messages.value = messages.value.filter(m => m.id !== 'loading');
  
  messages.value.push({
    id: Date.now() + 1,
    role: 'admin',
    content: res.content,
    type: res.type, // 'server_list' | 'log_terminal' | 'text'
    data: res.data
  });
  
  await nextTick(); scrollToBottom();
};
</script>

<template>
  <div class="ops-container">
    <div class="dashboard-panel">
      <div class="panel-header">🔴 Live Monitor (Cluster A)</div>
      <div class="server-grid">
        <ServerCard v-for="node in serverList" :key="node.id" :node="node" />
      </div>
      <div class="alert-box">
        <div class="alert-title">⚠️ Active Alerts</div>
        <div v-if="serverList.some(s => s.status === 'error')" class="alert-item">
          [Critical] Server-02 CPU > 90%
        </div>
        <div v-else class="alert-item success">All Systems Operational</div>
      </div>
    </div>

    <div class="chat-panel">
      <McLayout class="chat-layout">
        <McHeader 
          title="MateChat Ops" 
          :logo-img="logoUrl" 
        />
        
        <McLayoutContent class="chat-body">
          <div class="msg-container">
            <template v-for="msg in messages" :key="msg.id">
              
              <div v-if="msg.type === 'server_list'" class="complex-msg">
                <McBubble :content="msg.content" />
                <div class="card-list">
                   <ServerCard v-for="node in msg.data" :key="node.id" :node="node" />
                </div>
              </div>

              <div v-else-if="msg.type === 'log_terminal'" class="complex-msg">
                <McBubble :content="msg.content" />
                <LogTerminal :content="msg.data" />
              </div>

              <McBubble 
                v-else 
                :content="msg.content" 
                :align="msg.role === 'user' ? 'right' : 'left'"
                :loading="msg.id === 'loading'"
              />

            </template>
          </div>
        </McLayoutContent>

        <McLayoutSender>
          <McInput 
            :value="inputValue" 
            placeholder="输入指令: status, log, restart..." 
            @change="(v) => inputValue = v"
            @submit="onSubmit"
          />
        </McLayoutSender>
      </McLayout>
    </div>
  </div>
</template>

<style scoped>
.ops-container { display: flex; height: 100vh; width: 100%; background: #121212; }

/* 左侧监控屏 (暗黑风格) */
.dashboard-panel { 
  width: 360px; 
  background: #1e1e1e; 
  border-right: 1px solid #333; 
  padding: 20px;
  color: #fff;
}
.panel-header { font-size: 16px; font-weight: bold; margin-bottom: 20px; color: #ccc; letter-spacing: 1px; }
.server-grid { margin-bottom: 30px; }
.alert-box { background: #2a2a2a; padding: 15px; border-radius: 8px; border-left: 4px solid #f66f6a; }
.alert-title { font-size: 12px; color: #999; margin-bottom: 8px; text-transform: uppercase; }
.alert-item { color: #f66f6a; font-weight: bold; font-size: 14px; animation: blink 2s infinite; }
.alert-item.success { color: #3ac295; animation: none; border-color: #3ac295; }

@keyframes blink { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }

/* 右侧聊天 */
.chat-panel { flex: 1; background: #fff; }
.chat-layout { height: 100% !important; }
.chat-body { padding: 0; overflow: hidden; display: flex; flex-direction: column; }
.msg-container { flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 20px; }

.complex-msg { display: flex; flex-direction: column; gap: 10px; max-width: 85%; }
.card-list { display: flex; flex-direction: column; gap: 8px; margin-left: 40px; }
</style>
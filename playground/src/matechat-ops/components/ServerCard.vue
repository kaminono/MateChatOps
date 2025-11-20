<script setup lang="ts">
import { defineAsyncComponent } from 'vue';
// 引入 DevUI Tag 组件
const DTag = defineAsyncComponent(() => import('vue-devui').then(m => m.Tag));

defineProps(['node']);
</script>

<template>
  <div class="server-card" :class="node.status">
    <div class="card-header">
      <div class="server-icon">🖥️</div>
      <div class="server-info">
        <div class="name">{{ node.name }}</div>
        <div class="ip">{{ node.ip }}</div>
      </div>
      <d-tag :type="node.status === 'running' ? 'success' : (node.status === 'error' ? 'danger' : 'warning')">
        {{ node.status.toUpperCase() }}
      </d-tag>
    </div>
    
    <div class="card-body">
      <div class="metric-row">
        <span class="label">CPU</span>
        <div class="progress-bg">
          <div class="progress-bar" :style="{ width: node.cpu + '%', background: node.cpu > 90 ? '#f66f6a' : '#3ac295' }"></div>
        </div>
        <span class="value">{{ node.cpu }}%</span>
      </div>
      <div class="metric-row">
        <span class="label">MEM</span>
        <div class="progress-bg">
          <div class="progress-bar" :style="{ width: node.memory + '%', background: node.memory > 90 ? '#fac20a' : '#5e7ce0' }"></div>
        </div>
        <span class="value">{{ node.memory }}%</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.server-card {
  background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 12px; margin-bottom: 10px;
  transition: all 0.3s;
}
.server-card.error { border-color: #f66f6a; box-shadow: 0 0 8px rgba(246, 111, 106, 0.2); }

.card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.server-icon { font-size: 24px; margin-right: 10px; }
.server-info { flex: 1; }
.name { font-weight: bold; font-size: 14px; color: #333; }
.ip { font-size: 12px; color: #999; }

.metric-row { display: flex; align-items: center; margin-bottom: 8px; font-size: 12px; }
.label { width: 35px; color: #666; }
.progress-bg { flex: 1; height: 6px; background: #f0f0f0; border-radius: 3px; margin: 0 8px; overflow: hidden; }
.progress-bar { height: 100%; border-radius: 3px; transition: width 0.5s; }
.value { width: 35px; text-align: right; font-family: monospace; }
</style>
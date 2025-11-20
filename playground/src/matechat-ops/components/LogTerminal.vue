<script setup lang="ts">
defineProps(['content']);
</script>

<template>
  <div class="terminal-window">
    <div class="terminal-header">
      <span class="dot red"></span>
      <span class="dot yellow"></span>
      <span class="dot green"></span>
      <span class="title">root@server-02: /var/log</span>
    </div>
    <pre class="terminal-body"><code>{{ content }}</code></pre>
  </div>
</template>

<style scoped>
.terminal-window {
  background: #1e1e1e; border-radius: 6px; overflow: hidden; margin-top: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  font-family: 'Consolas', 'Monaco', monospace;
  max-width: 100%;
}
.terminal-header {
  background: #2d2d2d; padding: 8px 12px; display: flex; align-items: center; gap: 6px;
}
.dot { width: 10px; height: 10px; border-radius: 50%; }
.red { background: #ff5f56; } .yellow { background: #ffbd2e; } .green { background: #27c93f; }
.title { margin-left: 10px; color: #999; font-size: 12px; }

.terminal-body {
  margin: 0; padding: 12px; color: #4af626; font-size: 12px; line-height: 1.5;
  white-space: pre-wrap; word-break: break-all;
}
</style>
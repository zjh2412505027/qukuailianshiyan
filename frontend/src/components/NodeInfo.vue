<script setup>
defineProps({
  nodeInfo: { type: Object, default: null },
  loading: { type: Boolean, default: false },
})
</script>

<template>
  <div class="node-info">
    <div class="info-title">本节点概览</div>
    <div v-if="loading && !nodeInfo" class="info-loading">加载中...</div>
    <div v-else-if="!nodeInfo" class="info-empty">暂无数据，请检查后端是否启动</div>
    <div v-else class="info-cards">
      <div class="info-item">
        <span class="info-label">P2P 端口</span>
        <span class="info-value">{{ nodeInfo.p2pPort ?? '未开启' }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">API 端口</span>
        <span class="info-value">{{ nodeInfo.apiPort ?? '—' }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">区块链高度</span>
        <span class="info-value accent">{{ nodeInfo.blockCount ?? 0 }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import { api } from '../api/index.js'

const props = defineProps({
  peers: { type: Array, default: () => [] },
})

const newPeer = ref('')
const adding = ref(false)
const msg = ref('')
const refresh = inject('refresh')

async function addPeer() {
  const val = newPeer.value.trim()
  if (!val) {
    msg.value = '请输入 host:port'
    return
  }
  adding.value = true
  msg.value = ''
  try {
    await api.addPeer(val)
    newPeer.value = ''
    msg.value = `已发起连接：${val}`
    refresh?.()
  } catch (e) {
    msg.value = '连接失败：' + (e?.response?.data ?? e?.message)
  } finally {
    adding.value = false
    setTimeout(() => (msg.value = ''), 3000)
  }
}
</script>

<template>
  <div class="peer-list">
    <div v-if="props.peers.length === 0" class="empty">暂无已连接节点</div>
    <ul v-else class="peer-ul">
      <li v-for="(p, i) in props.peers" :key="i" class="peer-item">
        <span class="peer-dot"></span>
        <span class="peer-addr">{{ p }}</span>
      </li>
    </ul>

    <form class="peer-add" @submit.prevent="addPeer">
      <input
        v-model="newPeer"
        placeholder="添加节点，如 localhost:2727"
        :disabled="adding"
      />
      <button type="submit" :disabled="adding">
        {{ adding ? '连接中…' : '连接' }}
      </button>
    </form>
    <div v-if="msg" class="peer-msg">{{ msg }}</div>
  </div>
</template>

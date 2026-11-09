<script setup>
import { ref, inject } from 'vue'
import { api } from '../api/index.js'

const data = ref('')
const mining = ref(false)
const msg = ref('')
const refresh = inject('refresh')

async function mine() {
  const payload = data.value.trim()
  if (!payload) {
    msg.value = '请输入挖矿数据'
    return
  }
  mining.value = true
  msg.value = ''
  try {
    await api.mineBlock(payload)
    data.value = ''
    msg.value = '✅ 挖矿成功！'
    refresh?.()
  } catch (e) {
    msg.value = '❌ 挖矿失败：' + (e?.response?.data ?? e?.message)
  } finally {
    mining.value = false
    setTimeout(() => (msg.value = ''), 3000)
  }
}
</script>

<template>
  <form class="mine-form" @submit.prevent="mine">
    <textarea
      v-model="data"
      rows="3"
      placeholder="输入要写入新区块的数据内容"
      :disabled="mining"
    ></textarea>
    <button class="btn-primary" type="submit" :disabled="mining">
      {{ mining ? '⛏️ 挖矿中…' : '⛏️ 立即挖矿' }}
    </button>
    <div v-if="msg" class="mine-msg">{{ msg }}</div>
  </form>
</template>

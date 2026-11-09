import axios from 'axios'

// 统一用 /api 前缀，Vite dev server 会代理到后端 3001
const http = axios.create({
  baseURL: '/api',
  timeout: 5000,
})

// 请求拦截：错误时统一抛文本
http.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('[API Error]', err?.message ?? err)
    return Promise.reject(err)
  },
)

export const api = {
  /** 获取整条区块链 */
  getBlocks() {
    return http.get('/blocks')
  },
  /** 获取节点基本信息 */
  getNodeInfo() {
    return http.get('/nodeInfo')
  },
  /** 获取已连接的对等节点列表 */
  getPeers() {
    return http.get('/peers')
  },
  /** 挖矿生成新块 */
  mineBlock(data) {
    return http.post('/mineBlock', { data })
  },
  /** 连接新的对等节点 */
  addPeer(peer) {
    return http.post('/addPeer', { peer })
  },
}

export default api

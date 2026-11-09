const Block = require("./Block");
const Blockchain = require("./Blockchain");
const Messages = require("./messages-type");

console.log("======== 消息测试开始 ============");

try {
  console.log("======== 测试消息类型常量 ============");
  console.log("REQUEST_LATEST_BLOCK:", Messages.REQUEST_LATEST_BLOCK);
  console.log("RECEIVE_LATEST_BLOCK:", Messages.RECEIVE_LATEST_BLOCK);
  console.log("REQUEST_BLOCKCHAIN:", Messages.REQUEST_BLOCKCHAIN);
  console.log("RECEIVE_BLOCKCHAIN:", Messages.RECEIVE_BLOCKCHAIN);

  console.log("======== 测试请求最新区块消息 ============");
  const requestLatestBlockMsg = Messages.getMessageForType(
    Messages.REQUEST_LATEST_BLOCK,
    "node1"
  );
  console.log("请求最新区块消息:", requestLatestBlockMsg);

  console.log("======== 测试返回最新区块消息 ============");
  const blockchain = new Blockchain();
  blockchain.mine("区块1");
  blockchain.mine("区块2");

  const latestBlock = blockchain.latestBlock;
  const sendLatestBlockMsg = Messages.sendMessage(
    Messages.RECEIVE_LATEST_BLOCK,
    latestBlock,
    "node1",
    "node2"
  );
  console.log("返回最新区块消息:", sendLatestBlockMsg);

  console.log("======== 测试请求整条链消息 ============");
  const requestBlockchainMsg = Messages.getMessageForType(
    Messages.REQUEST_BLOCKCHAIN,
    "node1"
  );
  console.log("请求整条链消息:", requestBlockchainMsg);

  console.log("======== 测试返回整条链消息 ============");
  const sendBlockchainMsg = Messages.sendMessage(
    Messages.RECEIVE_BLOCKCHAIN,
    blockchain.get(),
    "node1",
    "node2"
  );
  console.log("返回整条链消息:", sendBlockchainMsg);

  console.log("======== 测试消息内容解析 ============");
  const data = JSON.parse(sendLatestBlockMsg.data);
  console.log("解析后的区块索引:", data.index);
  console.log("解析后的区块哈希:", data.hash);

  console.log("======== 测试不同节点间消息交互 ============");

  const testChain = new Blockchain();
  testChain.mine("测试区块1");
  testChain.mine("测试区块2");

  const sendTestChainMsg = Messages.sendMessage(
    Messages.RECEIVE_BLOCKCHAIN,
    testChain.get(),
    "nodeA",
    "nodeB"
  );

  console.log("发送的链消息长度:", sendTestChainMsg.data.length);

  const parsedChain = JSON.parse(sendTestChainMsg.data);
  console.log("解析后的链长度:", parsedChain.length);

  console.log("======== 测试消息类型判断 ============");

  if (sendTestChainMsg.type === Messages.RECEIVE_BLOCKCHAIN) {
    console.log("✅ 消息类型正确，是返回区块链消息");
  } else {
    console.log("❌ 消息类型错误");
  }

  console.log("======== 测试消息发送方和接收方 ============");
  console.log("发送方:", sendTestChainMsg.sender);
  console.log("接收方:", sendTestChainMsg.receiver);

  console.log("======== 测试消息对象结构 ============");
  console.log("消息对象类型:", sendTestChainMsg.type);
  console.log("消息对象 sender:", sendTestChainMsg.sender);
  console.log("消息对象 receiver:", sendTestChainMsg.receiver);
  console.log("消息对象 data:", sendTestChainMsg.data);
} catch (error) {
  console.log("测试过程中发生错误:", error);
}

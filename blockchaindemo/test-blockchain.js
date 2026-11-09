const Block = require("./Block");
const Blockchain = require("./Blockchain");

console.log("======== 区块链测试开始 ============");

try {
  // 测试1：测试创世区块
  const genesis = Block.genesis;
  console.log("区块索引:", genesis.index);
  console.log("前一个区块哈希值:", genesis.previousHash);
  console.log("时间戳:", genesis.timestamp);
  console.log("数据:", genesis.data);
  console.log("哈希值:", genesis.hash);
  console.log("nonce值:", genesis.nonce);

  console.log("======== 初始化区块链 ============");

  // 初始化区块链
  const blockchain = new Blockchain();

  console.log("区块链初始长度:", blockchain.get().length);
  console.log("创世区块:", blockchain.get()[0]);

  console.log("======== 测试挖矿 ============");

  // 挖矿生成第一个新区块
  blockchain.mine("第一个区块数据");
  console.log("区块链长度:", blockchain.get().length);
  console.log("最新区块:", blockchain.latestBlock);

  console.log("======== 测试难度设置 ============");

  console.log("当前挖矿难度:", blockchain.difficulty);
  console.log("哈希前导零个数要求:", blockchain.difficulty);

  // 测试哈希难度验证
  const testHash = blockchain.latestBlock.hash;
  const isValidDifficulty = blockchain.isValidHashDifficulty(testHash);
  console.log("最新区块哈希是否满足难度要求:", isValidDifficulty);

  console.log("======== 测试添加第二个区块 ============");

  // 挖矿生成第二个新区块
  blockchain.mine("第二个区块数据");

  console.log("区块链长度:", blockchain.get().length);
  console.log("最新区块索引:", blockchain.latestBlock.index);
  console.log("最新区块数据:", blockchain.latestBlock.data);
  console.log("最新区块时间戳:", blockchain.latestBlock.timestamp);
  console.log("最新区块哈希:", blockchain.latestBlock.hash);
  console.log("最新区块nonce:", blockchain.latestBlock.nonce);
  console.log("上一个区块哈希:", blockchain.latestBlock.previousHash);

  console.log("======== 遍历区块链 ============");

  // 遍历区块链，打印每个区块信息
  blockchain.get().forEach((block, index) => {
    console.log(`-------- 区块 ${index} --------`);
    console.log("区块索引:", block.index);
    console.log("前一个哈希:", block.previousHash);
    console.log("时间戳:", block.timestamp);
    console.log("数据:", block.data);
    console.log("哈希:", block.hash);
    console.log("nonce:", block.nonce);
  });

  console.log("======== 测试区块链有效性 ============");

  // 验证整条区块链是否有效
  const isValid = blockchain.isValidChain(blockchain.get());
  console.log("区块链是否有效:", isValid);

  if (isValid) {
    console.log("✅ 区块链验证通过");
  } else {
    console.log("❌ 区块链验证失败");
  }

  console.log("======== 测试区块插入验证 ============");

  // 测试：手动构造一个新区块，验证是否能接在最新区块后面
  const Block1 = blockchain.get()[1];
  const Block0 = blockchain.get()[0];

  const isValidNextBlock = blockchain.isValidNextBlock(Block1, Block0);
  console.log("区块1相对于区块0是否有效:", isValidNextBlock);
} catch (error) {
  console.log("测试过程出错:", error);
}

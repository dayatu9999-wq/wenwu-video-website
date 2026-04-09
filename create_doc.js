const { feishu_doc } = require('./node_modules/openclaw/dist/extensions/feishu/tools/feishu-doc');

async function createDoc() {
  const result = await feishu_doc({
    action: "create",
    title: "丽丽 - 模特模卡",
    owner_open_id: "ou_12ef257e84fd4683936899700abf2078"
  });
  console.log(JSON.stringify(result, null, 2));
}

createDoc().catch(console.error);

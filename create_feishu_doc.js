const axios = require('axios');
const fs = require('fs');

async function createDoc() {
  try {
    // 读取内容
    const content = fs.readFileSync('doc_content.txt', 'utf8');
    
    // 调用飞书API创建文档
    const response = await axios.post('http://localhost:3000/api/feishu/doc', {
      action: 'create',
      title: '丽丽 - 模特模卡',
      owner_open_id: 'ou_12ef257e84fd4683936899700abf2078',
      content: content
    });
    
    console.log('文档创建成功:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('创建失败:', error.message);
    if (error.response) {
      console.error('错误详情:', error.response.data);
    }
  }
}

createDoc();

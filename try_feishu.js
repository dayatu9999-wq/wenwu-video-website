const fs = require('fs');
const path = require('path');

// 尝试加载飞书doc工具
async function createFeishuDoc() {
  try {
    // 查找openclaw扩展目录
    const possiblePaths = [
      'C:/Users/Administrator/AppData/Roaming/npm/node_modules/openclaw/dist/extensions/feishu/tools/feishu-doc.js',
      'C:/Users/Administrator/.openclaw/extensions/feishu/tools/feishu-doc.js'
    ];
    
    let feishuDocPath = null;
    for (const p of possiblePaths) {
      if (fs.existsSync(p)) {
        feishuDocPath = p;
        break;
      }
    }
    
    if (!feishuDocPath) {
      console.log('Feishu doc tool not found at expected paths');
      return;
    }
    
    console.log('Found feishu-doc at:', feishuDocPath);
    
    // 读取文档内容
    const docContent = fs.readFileSync('doc_content.txt', 'utf8');
    
    // 这里需要OpenClaw的上下文才能调用工具
    console.log('Document content ready, length:', docContent.length);
    console.log('Title: 丽丽 - 模特模卡');
    console.log('Owner: ou_12ef257e84fd4683936899700abf2078');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

createFeishuDoc();

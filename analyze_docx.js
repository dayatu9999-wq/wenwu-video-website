const JSZip = require('jszip');
const fs = require('fs');
const path = require('path');

// 查找 docx 文件
const inboundDir = 'C:\\Users\\Administrator\\.openclaw\\media\\inbound';
const files = fs.readdirSync(inboundDir);
const docxFile = files.find(f => f.endsWith('.docx') && !f.includes('_cleaned'));

if (!docxFile) {
    console.log('未找到 docx 文件');
    process.exit(1);
}

const docxPath = path.join(inboundDir, docxFile);

async function analyzeDocx() {
    // 读取 docx 文件
    const data = fs.readFileSync(docxPath);
    const zip = await JSZip.loadAsync(data);
    
    // 读取 document.xml
    let docXml = await zip.file('word/document.xml').async('string');
    
    // 查找所有 w:p 标签
    const allP = docXml.match(/<w:p[\s>]/g);
    console.log(`w:p 标签数量: ${allP ? allP.length : 0}`);
    
    // 查找所有 w:t 标签
    const allT = docXml.match(/<w:t[\s>]/g);
    console.log(`w:t 标签数量: ${allT ? allT.length : 0}`);
    
    // 检查文档末尾的结构
    const last5000 = docXml.slice(-5000);
    console.log('\n文档末尾 5000 字符:');
    console.log(last5000);
}

analyzeDocx().catch(console.error);

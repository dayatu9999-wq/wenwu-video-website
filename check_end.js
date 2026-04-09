const JSZip = require('jszip');
const fs = require('fs');
const path = require('path');

// 查找清理后的 docx 文件
const inboundDir = 'C:\\Users\\Administrator\\.openclaw\\media\\inbound';
const files = fs.readdirSync(inboundDir);
const docxFile = files.find(f => f.endsWith('_cleaned.docx'));

if (!docxFile) {
    console.log('未找到清理后的 docx 文件');
    process.exit(1);
}

const docxPath = path.join(inboundDir, docxFile);

async function checkEndStructure() {
    // 读取 docx 文件
    const data = fs.readFileSync(docxPath);
    const zip = await JSZip.loadAsync(data);
    
    // 读取 document.xml
    let docXml = await zip.file('word/document.xml').async('string');
    
    // 显示文档末尾 3000 字符
    const last3000 = docXml.slice(-3000);
    console.log('文档末尾结构:');
    console.log(last3000);
}

checkEndStructure().catch(console.error);

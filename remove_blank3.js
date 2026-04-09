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
console.log('处理文件:', docxPath);

// 检查段落是否为空白段落
function isEmptyParagraph(paraXml) {
    // 如果没有 w:t 标签（文本内容），则为空段落
    return !/<w:t[\s>]/.test(paraXml);
}

async function removeTrailingEmptyParagraphs() {
    // 读取 docx 文件
    const data = fs.readFileSync(docxPath);
    const zip = await JSZip.loadAsync(data);
    
    // 读取 document.xml
    let docXml = await zip.file('word/document.xml').async('string');
    
    // 提取所有段落
    const paraRegex = /<w:p[\s>][\s\S]*?<\/w:p>/g;
    const paragraphs = docXml.match(paraRegex) || [];
    
    console.log(`找到 ${paragraphs.length} 个段落`);
    
    // 从后往前检查空白段落
    let removedCount = 0;
    for (let i = paragraphs.length - 1; i >= 0; i--) {
        if (isEmptyParagraph(paragraphs[i])) {
            console.log(`段落 ${i + 1} 是空白段落`);
            removedCount++;
        } else {
            console.log(`段落 ${i + 1} 有内容，停止删除`);
            break;
        }
    }
    
    if (removedCount === 0) {
        console.log('没有需要删除的空白段落');
        return;
    }
    
    // 构建新的 XML，删除末尾的空白段落
    let newXml = docXml;
    for (let i = paragraphs.length - 1; i >= paragraphs.length - removedCount; i--) {
        const para = paragraphs[i];
        // 转义特殊字符用于正则表达式
        const escapedPara = para.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        newXml = newXml.replace(new RegExp(escapedPara + '\\s*$'), '');
    }
    
    console.log(`删除了 ${removedCount} 个末尾空白段落`);
    
    // 更新 zip 中的文件
    zip.file('word/document.xml', newXml);
    
    // 生成新的 docx 文件
    const outputPath = docxPath.replace('.docx', '_cleaned.docx');
    const content = await zip.generateAsync({ type: 'nodebuffer' });
    fs.writeFileSync(outputPath, content);
    console.log(`清理后的文档已保存为: ${outputPath}`);
    
    // 验证结果
    const cleanedData = fs.readFileSync(outputPath);
    const cleanedZip = await JSZip.loadAsync(cleanedData);
    const cleanedXml = await cleanedZip.file('word/document.xml').async('string');
    const cleanedParas = cleanedXml.match(paraRegex) || [];
    console.log(`清理后剩余 ${cleanedParas.length} 个段落`);
}

removeTrailingEmptyParagraphs().catch(console.error);

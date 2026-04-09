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

async function removeTrailingEmptyParagraphs() {
    // 读取 docx 文件
    const data = fs.readFileSync(docxPath);
    const zip = await JSZip.loadAsync(data);
    
    // 读取 document.xml
    let docXml = await zip.file('word/document.xml').async('string');
    
    // 找到 w:body 的结束位置
    const bodyEndMatch = docXml.match(/<\/w:body>/);
    if (!bodyEndMatch) {
        console.log('未找到 w:body 结束标签');
        return;
    }
    
    const bodyEndIndex = bodyEndMatch.index;
    const bodyContent = docXml.substring(0, bodyEndIndex);
    const afterBody = docXml.substring(bodyEndIndex);
    
    // 在 body 内容中查找所有段落
    const paraRegex = /<w:p[\s>][\s\S]*?<\/w:p>/g;
    const paragraphs = [];
    let match;
    while ((match = paraRegex.exec(bodyContent)) !== null) {
        paragraphs.push({
            text: match[0],
            index: match.index,
            length: match[0].length
        });
    }
    
    console.log(`找到 ${paragraphs.length} 个段落`);
    
    // 检查段落是否为空（没有 w:t 标签）
    function isEmptyParagraph(paraText) {
        return !/<w:t[\s>]/.test(paraText);
    }
    
    // 从后往前检查空白段落
    let removedCount = 0;
    for (let i = paragraphs.length - 1; i >= 0; i--) {
        if (isEmptyParagraph(paragraphs[i].text)) {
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
    
    // 构建新的 body 内容，删除末尾的空白段落
    let newBodyContent = bodyContent;
    
    // 从后往前删除空白段落
    for (let i = paragraphs.length - 1; i >= paragraphs.length - removedCount; i--) {
        const para = paragraphs[i];
        const before = newBodyContent.substring(0, para.index);
        const after = newBodyContent.substring(para.index + para.length);
        newBodyContent = before + after;
    }
    
    // 重新组合 XML
    const newXml = newBodyContent + afterBody;
    
    console.log(`删除了 ${removedCount} 个末尾空白段落`);
    
    // 更新 zip 中的文件
    zip.file('word/document.xml', newXml);
    
    // 生成新的 docx 文件
    const outputPath = docxPath.replace('.docx', '_cleaned.docx');
    const content = await zip.generateAsync({ type: 'nodebuffer' });
    fs.writeFileSync(outputPath, content);
    console.log(`清理后的文档已保存为: ${outputPath}`);
}

removeTrailingEmptyParagraphs().catch(console.error);

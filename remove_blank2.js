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
    
    // 使用正则表达式查找和删除末尾的空白段落
    // Word 中的空段落通常是 <w:p>...</w:p> 但没有文本内容
    
    // 先统计原始段落数
    const originalMatches = docXml.match(/<w:p[\s>]/g);
    const originalCount = originalMatches ? originalMatches.length : 0;
    console.log(`原始段落数: ${originalCount}`);
    
    // 定义空段落的模式（包含 w:pPr 但没有 w:t 的段落）
    // 空段落: <w:p><w:pPr>...</w:pPr></w:p> 或 <w:p><w:pPr>...</w:pPr><w:r><w:rPr>...</w:rPr></w:r></w:p>
    
    let removedCount = 0;
    let modified = true;
    
    while (modified) {
        modified = false;
        
        // 匹配末尾的空段落
        // 模式1: </w:p></w:body> 结尾的空段落
        const emptyParaPattern1 = /<w:p\s*[^>]*>(?:(?!<w:t[\s>]).)*?<\/w:p>\s*(<\/w:body>)/;
        
        if (emptyParaPattern1.test(docXml)) {
            docXml = docXml.replace(emptyParaPattern1, '$1');
            removedCount++;
            modified = true;
            continue;
        }
        
        // 模式2: 两个段落之间，后面是结束标签
        const emptyParaPattern2 = /<w:p\s*[^>]*>(?:(?!<w:t[\s>]).)*?<\/w:p>\s*(<w:sectPr>)/;
        
        if (emptyParaPattern2.test(docXml)) {
            docXml = docXml.replace(emptyParaPattern2, '$1');
            removedCount++;
            modified = true;
        }
    }
    
    console.log(`删除了 ${removedCount} 个空白段落`);
    
    // 更新 zip 中的文件
    zip.file('word/document.xml', docXml);
    
    // 生成新的 docx 文件
    const outputPath = docxPath.replace('.docx', '_cleaned.docx');
    const content = await zip.generateAsync({ type: 'nodebuffer' });
    fs.writeFileSync(outputPath, content);
    console.log(`清理后的文档已保存为: ${outputPath}`);
}

removeTrailingEmptyParagraphs().catch(console.error);

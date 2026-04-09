const JSZip = require('jszip');
const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');

// 查找 docx 文件
const inboundDir = 'C:\\Users\\Administrator\\.openclaw\\media\\inbound';
const files = fs.readdirSync(inboundDir);
const docxFile = files.find(f => f.endsWith('.docx'));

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
    const docXml = await zip.file('word/document.xml').async('string');
    
    // 解析 XML
    const parser = new xml2js.Parser({ explicitArray: false });
    const builder = new xml2js.Builder();
    
    parser.parseString(docXml, (err, result) => {
        if (err) {
            console.error('解析 XML 失败:', err);
            return;
        }
        
        // 获取 body
        const body = result['w:document']['w:body'];
        
        // 确保 w:p 是数组
        let paragraphs = body['w:p'];
        if (!Array.isArray(paragraphs)) {
            paragraphs = paragraphs ? [paragraphs] : [];
        }
        
        console.log(`原始段落数: ${paragraphs.length}`);
        
        // 从后往前检查并删除空白段落
        let removedCount = 0;
        for (let i = paragraphs.length - 1; i >= 0; i--) {
            const p = paragraphs[i];
            
            // 检查段落是否有文本内容
            let hasText = false;
            
            if (p['w:r']) {
                const runs = Array.isArray(p['w:r']) ? p['w:r'] : [p['w:r']];
                for (const run of runs) {
                    if (run['w:t']) {
                        const texts = Array.isArray(run['w:t']) ? run['w:t'] : [run['w:t']];
                        for (const t of texts) {
                            if (typeof t === 'string' && t.trim()) {
                                hasText = true;
                                break;
                            } else if (t._ && t._.trim()) {
                                hasText = true;
                                break;
                            }
                        }
                    }
                    if (hasText) break;
                }
            }
            
            // 检查是否有其他非空内容（表格、图片等）
            let hasOtherContent = false;
            const pKeys = Object.keys(p).filter(k => !k.startsWith('$') && k !== 'w:pPr' && k !== 'w:r');
            if (pKeys.length > 0) {
                hasOtherContent = true;
            }
            
            if (!hasText && !hasOtherContent) {
                paragraphs.splice(i, 1);
                removedCount++;
                console.log(`删除空白段落 ${i + 1}`);
            } else {
                // 遇到非空段落，停止删除
                break;
            }
        }
        
        console.log(`删除了 ${removedCount} 个空白段落`);
        console.log(`剩余段落数: ${paragraphs.length}`);
        
        // 更新 body
        body['w:p'] = paragraphs;
        
        // 构建新的 XML
        const newXml = builder.buildObject(result);
        
        // 更新 zip 中的文件
        zip.file('word/document.xml', newXml);
        
        // 生成新的 docx 文件
        const outputPath = docxPath.replace('.docx', '_cleaned.docx');
        zip.generateAsync({ type: 'nodebuffer' }).then(content => {
            fs.writeFileSync(outputPath, content);
            console.log(`清理后的文档已保存为: ${outputPath}`);
        });
    });
}

removeTrailingEmptyParagraphs().catch(console.error);

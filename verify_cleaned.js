const mammoth = require('mammoth');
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
console.log('验证文件:', docxPath);

// 读取文档
mammoth.extractRawText({ path: docxPath })
    .then(result => {
        const text = result.value;
        const lines = text.split('\n');
        
        console.log('\n========== 最后20行 ==========');
        const lastLines = lines.slice(-20);
        lastLines.forEach((line, idx) => {
            const lineNum = lines.length - 20 + idx + 1;
            console.log(`段落 ${lineNum}: '${line}' (空: ${!line.trim()})`);
        });
        
        // 统计末尾空行
        let emptyCount = 0;
        for (let i = lines.length - 1; i >= 0; i--) {
            if (!lines[i].trim()) {
                emptyCount++;
            } else {
                break;
            }
        }
        console.log(`\n末尾有 ${emptyCount} 个空段落`);
    })
    .catch(err => {
        console.error('错误:', err);
    });

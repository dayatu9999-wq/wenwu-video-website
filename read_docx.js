const mammoth = require('mammoth');
const fs = require('fs');
const path = require('path');

// 查找 docx 文件
const inboundDir = 'C:\\Users\\Administrator\\.openclaw\\media\\inbound';
const files = fs.readdirSync(inboundDir);
const docxFile = files.find(f => f.endsWith('.docx'));

if (!docxFile) {
    console.log('未找到 docx 文件');
    process.exit(1);
}

const docxPath = path.join(inboundDir, docxFile);
console.log('文件:', docxPath);

// 读取文档
mammoth.extractRawText({ path: docxPath })
    .then(result => {
        const text = result.value;
        const lines = text.split('\n').map((line, i) => ({ line: line.trim(), index: i + 1 }));
        
        console.log('\n========== 文档内容 ==========');
        lines.forEach(({ line, index }) => {
            if (line) {
                console.log(`段落 ${index}: ${line.substring(0, 100)}${line.length > 100 ? '...' : ''}`);
            } else {
                console.log(`段落 ${index}: [空行]`);
            }
        });
        
        console.log('\n========== 最后10行 ==========');
        const lastLines = lines.slice(-10);
        lastLines.forEach(({ line, index }) => {
            console.log(`段落 ${index}: '${line}' (空: ${!line})`);
        });
        
        // 统计末尾空行
        let emptyCount = 0;
        for (let i = lines.length - 1; i >= 0; i--) {
            if (!lines[i].line) {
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

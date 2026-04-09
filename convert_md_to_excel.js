const fs = require('fs');
const path = require('path');

// 简单的Markdown表格解析函数
function parseMarkdownTable(markdown) {
    const lines = markdown.split('\n');
    const tables = [];
    let currentTable = null;
    let tableName = '';
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        // 检测表格标题（通常是 ### 或 #### 开头的行）
        if (line.startsWith('### ') || line.startsWith('#### ')) {
            tableName = line.replace(/^#+\s*/, '').trim();
        }
        
        // 检测表格开始（包含 | 的行）
        if (line.startsWith('|') && line.includes('|', 1)) {
            if (!currentTable) {
                currentTable = {
                    name: tableName || `表格${tables.length + 1}`,
                    headers: [],
                    rows: []
                };
            }
            
            const cells = line.split('|').map(c => c.trim()).filter(c => c);
            
            // 跳过分隔行 (---|---|---)
            if (cells.every(c => /^[-:]+$/.test(c.replace(/\s/g, '')))) {
                continue;
            }
            
            if (currentTable.headers.length === 0) {
                currentTable.headers = cells;
            } else {
                currentTable.rows.push(cells);
            }
        } else if (currentTable && line === '' && currentTable.rows.length > 0) {
            // 表格结束
            tables.push(currentTable);
            currentTable = null;
            tableName = '';
        }
    }
    
    // 处理最后一个表格
    if (currentTable && currentTable.rows.length > 0) {
        tables.push(currentTable);
    }
    
    return tables;
}

// 生成简单的HTML表格
function generateHTML(tables) {
    let html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>表格数据</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h2 { color: #333; margin-top: 30px; }
        table { border-collapse: collapse; width: 100%; margin: 10px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
        tr:nth-child(even) { background-color: #f9f9f9; }
    </style>
</head>
<body>
`;
    
    for (const table of tables) {
        html += `    <h2>${table.name}</h2>\n    <table>\n`;
        
        // 表头
        html += '        <tr>\n';
        for (const header of table.headers) {
            html += `            <th>${header}</th>\n`;
        }
        html += '        </tr>\n';
        
        // 数据行
        for (const row of table.rows) {
            html += '        <tr>\n';
            for (const cell of row) {
                html += `            <td>${cell}</td>\n`;
            }
            html += '        </tr>\n';
        }
        
        html += '    </table>\n';
    }
    
    html += `</body>
</html>`;
    return html;
}

// 生成CSV文件
function generateCSV(tables) {
    let csv = '';
    
    for (const table of tables) {
        csv += `\n${table.name}\n`;
        csv += table.headers.join(',') + '\n';
        for (const row of table.rows) {
            csv += row.map(c => `"${c.replace(/"/g, '""')}"`).join(',') + '\n';
        }
        csv += '\n';
    }
    
    return csv;
}

// 主函数
function convertFile(inputFile, outputBaseName) {
    const content = fs.readFileSync(inputFile, 'utf-8');
    const tables = parseMarkdownTable(content);
    
    console.log(`找到 ${tables.length} 个表格`);
    
    // 生成CSV（可以用Excel打开）
    const csvContent = generateCSV(tables);
    const csvPath = path.join(process.env.USERPROFILE, 'Desktop', `${outputBaseName}.csv`);
    fs.writeFileSync(csvPath, '\ufeff' + csvContent, 'utf-8');  // 添加BOM以支持中文
    console.log(`已生成: ${csvPath}`);
    
    // 生成HTML（备用）
    const htmlContent = generateHTML(tables);
    const htmlPath = path.join(process.env.USERPROFILE, 'Desktop', `${outputBaseName}.html`);
    fs.writeFileSync(htmlPath, htmlContent, 'utf-8');
    console.log(`已生成: ${htmlPath}`);
    
    return tables.length;
}

// 处理两个文件
const desktop = path.join(process.env.USERPROFILE, 'Desktop');

// 获取所有md文件
const mdFiles = fs.readdirSync(desktop).filter(f => f.endsWith('.md'));
console.log('找到的md文件:', mdFiles);

const fileMappings = [
    { pattern: /KOC|巨量/, output: '巨量本地推KOC达人推广策略全案' },
    { pattern: /淘宝|B端|B˶/, output: '淘宝B端服务推广方案' }
];

for (const mdFile of mdFiles) {
    const inputPath = path.join(desktop, mdFile);
    
    // 直接使用md文件名（去掉扩展名）作为输出名称
    let outputName = mdFile.replace('.md', '');
    
    console.log(`\n处理: ${mdFile} -> ${outputName}`);
    const count = convertFile(inputPath, outputName);
    console.log(`  提取了 ${count} 个表格`);
}

console.log('\n转换完成！');
console.log('CSV文件可以直接用Excel打开');

import zipfile
import xml.etree.ElementTree as ET
import os
import glob
import sys

# 设置输出编码
sys.stdout.reconfigure(encoding='utf-8')

# 读取 docx 文件
docx_files = glob.glob(r'C:\Users\Administrator\.openclaw\media\inbound\*.docx')

if not docx_files:
    print("未找到 docx 文件")
    sys.exit(1)

docx_path = docx_files[0]
print(f"文件: {docx_path}")

try:
    with zipfile.ZipFile(docx_path, 'r') as z:
        # 读取 document.xml
        xml_content = z.read('word/document.xml')
        
    # 解析 XML
    root = ET.fromstring(xml_content)
    
    # 定义命名空间
    ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    
    # 提取所有段落
    paragraphs = []
    for p in root.findall('.//w:p', ns):
        texts = []
        for t in p.findall('.//w:t', ns):
            if t.text:
                texts.append(t.text)
        para_text = ''.join(texts)
        paragraphs.append(para_text)
    
    # 输出所有段落
    print("=" * 50)
    print("文档内容:")
    print("=" * 50)
    for i, para in enumerate(paragraphs):
        if para.strip():
            print(f"段落 {i+1}: {para}")
        else:
            print(f"段落 {i+1}: [空行]")
    
    print("\n" + "=" * 50)
    print(f"总共 {len(paragraphs)} 个段落")
    
    # 检查最后几个段落是否为空
    print("\n最后5个段落:")
    for i in range(max(0, len(paragraphs)-5), len(paragraphs)):
        is_empty = not paragraphs[i].strip()
        print(f"  段落 {i+1}: '{paragraphs[i]}' (空: {is_empty})")
        
except Exception as e:
    print(f"错误: {e}")
    import traceback
    traceback.print_exc()

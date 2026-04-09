import zipfile
import xml.etree.ElementTree as ET

# 读取 docx 文件
docx_path = r'C:\Users\Administrator\.openclaw\media\inbound\è_é_æ_æ_å_ä½_æ_æ_æ_å_å_å_20260409-1---d4f02965-e679-4aa1-b954-acb4dc8b99d2.docx'

with zipfile.ZipFile(docx_path, 'r') as z:
    # 读取 document.xml
    xml_content = z.read('word/document.xml')
    
# 解析 XML
root = ET.fromstring(xml_content)

# 定义命名空间
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

# 提取所有文本
texts = []
for elem in root.iter():
    if elem.tag.endswith('}t'):
        if elem.text:
            texts.append(elem.text)

# 输出文本
full_text = ''.join(texts)
print(full_text)

# -*- coding: utf-8 -*-
"""
删除 Word 文档最后一页的空白段落
使用方法: python remove_blank_page.py <docx文件路径>
"""

import zipfile
import xml.etree.ElementTree as ET
import shutil
import os
import sys

def remove_trailing_empty_paragraphs(docx_path):
    """删除文档末尾的空白段落"""
    
    # 创建临时目录
    temp_dir = docx_path + '_temp'
    if os.path.exists(temp_dir):
        shutil.rmtree(temp_dir)
    os.makedirs(temp_dir)
    
    # 解压 docx 文件
    with zipfile.ZipFile(docx_path, 'r') as zip_ref:
        zip_ref.extractall(temp_dir)
    
    # 读取 document.xml
    doc_xml_path = os.path.join(temp_dir, 'word', 'document.xml')
    tree = ET.parse(doc_xml_path)
    root = tree.getroot()
    
    # 命名空间
    ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    
    # 注册命名空间
    for prefix, uri in ns.items():
        ET.register_namespace(prefix, uri)
    
    # 获取 body 元素
    body = root.find('.//w:body', ns)
    if body is None:
        print("未找到 body 元素")
        return False
    
    # 获取所有段落
    paragraphs = body.findall('w:p', ns)
    
    print(f"原始段落数: {len(paragraphs)}")
    
    # 从后往前检查并删除空白段落
    removed_count = 0
    for i in range(len(paragraphs) - 1, -1, -1):
        p = paragraphs[i]
        # 检查段落是否为空（没有文本内容）
        texts = p.findall('.//w:t', ns)
        has_text = any(t.text and t.text.strip() for t in texts)
        
        if not has_text:
            # 检查是否有其他内容（如图片、表格等）
            has_other_content = False
            for child in p:
                tag = child.tag.split('}')[-1] if '}' in child.tag else child.tag
                if tag not in ['pPr', 'rPr']:  # 排除段落属性和文本属性
                    # 检查是否有实际内容
                    if tag != 'r':  # run 元素
                        has_other_content = True
                        break
            
            if not has_other_content:
                body.remove(p)
                removed_count += 1
                print(f"删除空白段落 {i+1}")
        else:
            # 遇到非空段落，停止删除
            break
    
    print(f"删除了 {removed_count} 个空白段落")
    
    # 保存修改后的 document.xml
    tree.write(doc_xml_path, xml_declaration=True, encoding='UTF-8')
    
    # 重新打包为 docx
    new_docx_path = docx_path.replace('.docx', '_cleaned.docx')
    with zipfile.ZipFile(new_docx_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root_dir, dirs, files in os.walk(temp_dir):
            for file in files:
                file_path = os.path.join(root_dir, file)
                arcname = os.path.relpath(file_path, temp_dir)
                zipf.write(file_path, arcname)
    
    # 清理临时目录
    shutil.rmtree(temp_dir)
    
    print(f"清理后的文档已保存为: {new_docx_path}")
    return True

if __name__ == '__main__':
    import glob
    
    # 查找 inbound 目录中的 docx 文件
    inbound_dir = r'C:\Users\Administrator\.openclaw\media\inbound'
    docx_files = glob.glob(os.path.join(inbound_dir, '*.docx'))
    
    if not docx_files:
        print("未找到 docx 文件")
        sys.exit(1)
    
    for docx_file in docx_files:
        print(f"\n处理文件: {docx_file}")
        remove_trailing_empty_paragraphs(docx_file)

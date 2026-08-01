### 基础文档分类
#### 开头设置
1. 开头使用`\documentclass[<options>]{class-name}`指定类型
2. 类型种类：
	- article:==文章格式的文档==，使用也科技论文、报告、说明文档
	- report:==长篇报告格式==，具有章节结构，适用于综述，长篇论文，简单书籍
	- book: ==书籍文档类==，包含章节结构和前言、正文、后记
	- proc:基于article文档类的简单学术文档模板
	- slides:==幻灯格式==，无衬线字体
	- minimal:精简文档类，只设定纸张大小和基本字号
3. 可选参数`<options>`，可以规定一些排版参数：字号（只能选择10、11、12pt），纸张大小，单双面等
	  - eg:`\documentclass[11pt,twoside,a4paper]{article}` ^34ab94
	  - A4纸，字号11pt,双面

#### 首尾
1. 开头使用`\begin{document}`
2. 结尾用`\end{document}`

#### 注释
1. %进行注释
2. 使用`\%`输入%
#### 特殊含义字符（不可直接编译显示）
1. \ :`\textbackslash`
2. {}:`\{\}`
>除\，其余使用\转义显示

#### 环境
1. 输入中文时，需加入`\usepackage{ctex}`
2. 导言区
3. 正文区
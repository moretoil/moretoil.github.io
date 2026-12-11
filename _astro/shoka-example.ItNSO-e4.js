var e=`---\r
link: note/shoka-features\r
title: Shoka 主题 Markdown 语法演示\r
date: 2026-02-07 12:00:00\r
categories:\r
  - 笔记\r
tags:\r
  - Shoka\r
  - Markdown\r
  - 测试\r
description: 展示所有 Shoka 主题兼容的特殊 Markdown 语法\r
math: true\r
quiz: true\r
---\r
\r
本文展示了从 Hexo Shoka 主题迁移的所有特殊 Markdown 语法。\r
\r
## 文字特效\r
\r
### 下划线 (ins)\r
\r
\`\`\`markdown\r
++这是下划线文字++\r
\r
++波浪下划线++{.wavy}\r
\r
++着重点标记++{.dot}\r
\`\`\`\r
\r
++这是下划线文字++\r
\r
++波浪下划线++{.wavy}\r
\r
++着重点标记++{.dot}\r
\r
### 下划线颜色\r
\r
\`\`\`markdown\r
++主色调++{.primary} ++成功++{.success} ++警告++{.warning} ++危险++{.danger} ++信息++{.info}\r
\`\`\`\r
\r
++主色调++{.primary} ++成功++{.success} ++警告++{.warning} ++危险++{.danger} ++信息++{.info}\r
\r
### 高亮 (mark)\r
\r
\`\`\`markdown\r
==这是高亮文字==\r
\`\`\`\r
\r
==这是高亮文字==\r
\r
### 上下标\r
\r
\`\`\`markdown\r
H~2~O 是水的化学式\r
E = mc^2^ 是质能方程\r
\`\`\`\r
\r
H~2~O 是水的化学式\r
\r
E = mc^2^ 是质能方程\r
\r
### 颜色文字\r
\r
\`\`\`markdown\r
[红色]{.red} [粉色]{.pink} [橙色]{.orange} [黄色]{.yellow} [绿色]{.green} [水色]{.aqua} [蓝色]{.blue} [紫色]{.purple} [灰色]{.grey}\r
\`\`\`\r
\r
[红色]{.red} [粉色]{.pink} [橙色]{.orange} [黄色]{.yellow} [绿色]{.green} [水色]{.aqua} [蓝色]{.blue} [紫色]{.purple} [灰色]{.grey}\r
\r
### 彩虹文字\r
\r
\`\`\`markdown\r
[这段文字会有彩虹渐变效果]{.rainbow}\r
\`\`\`\r
\r
[这段文字会有彩虹渐变效果]{.rainbow}\r
\r
### 键盘键\r
\r
\`\`\`markdown\r
[Ctrl]{.kbd} + [C]{.kbd} 复制，[Ctrl]{.kbd} + [V]{.kbd} 粘贴\r
\`\`\`\r
\r
[Ctrl]{.kbd} + [C]{.kbd} 复制，[Ctrl]{.kbd} + [V]{.kbd} 粘贴\r
\r
## 隐藏文字 (Spoiler)\r
\r
\`\`\`markdown\r
这里有一段!!隐藏文字，鼠标点击显示!!\r
\r
这里有一段!!模糊文字，鼠标悬停显示!!{.blur}\r
\`\`\`\r
\r
这里有一段!!隐藏文字，鼠标点击显示!!\r
\r
这里有一段!!模糊文字，鼠标悬停显示!!{.blur}\r
\r
## 标签块 (Labels)\r
\r
\`\`\`markdown\r
[默认]{.label .default} [主要]{.label .primary} [信息]{.label .info} [成功]{.label .success} [警告]{.label .warning} [危险]{.label .danger}\r
\`\`\`\r
\r
[默认]{.label .default} [主要]{.label .primary} [信息]{.label .info} [成功]{.label .success} [警告]{.label .warning} [危险]{.label .danger}\r
\r
## 提醒块 (Note Blocks)\r
\r
\`\`\`markdown\r
:::default\r
这是默认提醒块\r
:::\r
\r
:::primary\r
这是主要提醒块，用于重要提示\r
:::\r
\r
:::info\r
这是信息提醒块，用于提供额外信息\r
:::\r
\r
:::success\r
这是成功提醒块，用于正面反馈\r
:::\r
\r
:::warning\r
这是警告提醒块，请注意\r
:::\r
\r
:::danger\r
这是危险提醒块，务必谨慎\r
:::\r
\r
:::info no-icon\r
这是没有图标的信息块\r
:::\r
\`\`\`\r
\r
:::default\r
这是默认提醒块\r
:::\r
\r
:::primary\r
这是主要提醒块，用于重要提示\r
:::\r
\r
:::info\r
这是信息提醒块，用于提供额外信息\r
:::\r
\r
:::success\r
这是成功提醒块，用于正面反馈\r
:::\r
\r
:::warning\r
这是警告提醒块，请注意\r
:::\r
\r
:::danger\r
这是危险提醒块，务必谨慎\r
:::\r
\r
:::info no-icon\r
这是没有图标的信息块\r
:::\r
\r
## 折叠块 (Collapse)\r
\r
\`\`\`markdown\r
+++primary 点击展开详细内容\r
这里是折叠的内容，点击标题可以展开或收起。\r
\r
支持 **Markdown** 格式化。\r
\r
- 列表项 1\r
- 列表项 2\r
+++\r
\`\`\`\r
\r
\`\`\`markdown\r
+++warning 注意事项\r
这里列出一些需要注意的问题：\r
\r
1. 注意事项一\r
2. 注意事项二\r
+++\r
\`\`\`\r
\r
~~~~markdown\r
+++danger 危险操作\r
请确保你知道自己在做什么！\r
\r
\`\`\`bash\r
rm -rf /  # 请勿执行此命令\r
\`\`\`\r
+++\r
~~~~\r
\r
+++primary 点击展开详细内容\r
这里是折叠的内容，点击标题可以展开或收起。\r
\r
支持 **Markdown** 格式化。\r
\r
- 列表项 1\r
- 列表项 2\r
+++\r
\r
+++warning 注意事项\r
这里列出一些需要注意的问题：\r
\r
1. 注意事项一\r
2. 注意事项二\r
+++\r
\r
+++danger 危险操作\r
请确保你知道自己在做什么！\r
\r
\`\`\`bash\r
rm -rf /  # 请勿执行此命令\r
\`\`\`\r
+++\r
\r
## 标签卡 (Tabs)\r
\r
\`\`\`\`markdown\r
;;;tab1 JavaScript\r
\`\`\`js\r
console.log('Hello, World!');\r
\`\`\`\r
;;;\r
\r
;;;tab1 Python\r
\`\`\`python\r
print('Hello, World!')\r
\`\`\`\r
;;;\r
\r
;;;tab1 Rust\r
\`\`\`rust\r
fn main() {\r
    println!("Hello, World!");\r
}\r
\`\`\`\r
;;;\r
\`\`\`\`\r
\r
;;;tab1 JavaScript\r
\`\`\`js\r
console.log('Hello, World!');\r
\`\`\`\r
;;;\r
\r
;;;tab1 Python\r
\`\`\`python\r
print('Hello, World!')\r
\`\`\`\r
;;;\r
\r
;;;tab1 Rust\r
\`\`\`rust\r
fn main() {\r
    println!("Hello, World!");\r
}\r
\`\`\`\r
;;;\r
\r
## 注音\r
\r
\`\`\`markdown\r
{取り返す^とりかえす}是日语中"取回"的意思。\r
\r
{漢字^かんじ}的注音示例。\r
\`\`\`\r
\r
{取り返す^とりかえす}是日语中"取回"的意思。\r
\r
{漢字^かんじ}的注音示例。\r
\r
## 代码块增强\r
\r
\`\`\`\`\`markdown\r
\`\`\`js title="hello.js" url="https://example.com" linkText="查看源码" mark:1,3\r
const greeting = 'Hello';\r
const name = 'World';\r
console.log(\`\${greeting}, \${name}!\`);\r
\`\`\`\r
\r
\`\`\`bash command:("$":1-3)\r
npm install astro\r
npm run dev\r
npm run build\r
\`\`\`\r
\`\`\`\`\`\r
\r
\`\`\`js title="hello.js" url="https://example.com" linkText="查看源码" mark:1,3\r
const greeting = 'Hello';\r
const name = 'World';\r
console.log(\`\${greeting}, \${name}!\`);\r
\`\`\`\r
\r
\`\`\`bash command:("$":1-3)\r
npm install astro\r
npm run dev\r
npm run build\r
\`\`\`\r
\r
## 数学公式\r
\r
\`\`\`markdown\r
行内公式：$E = mc^2$\r
\r
块级公式：\r
\r
$$\r
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
$$\r
\r
$$\r
\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}\r
$$\r
\`\`\`\r
\r
行内公式：$E = mc^2$\r
\r
块级公式：\r
\r
$$\r
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}\r
$$\r
\r
$$\r
\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}\r
$$\r
\r
## 友链卡\r
\r
\`\`\`markdown\r
{% links %}\r
- site: 余弦の博客\r
  url: https://blog.cosine.ren\r
  owner: cos\r
  desc: FE / ACG / 手工\r
  image: https://blog.cosine.ren/img/avatar.webp\r
  color: '#ed788b'\r
- site: 示例博客\r
  url: https://example.com\r
  owner: Alice\r
  desc: 一个热爱技术的博客\r
  image: https://api.dicebear.com/7.x/avataaars/svg?seed=Alice\r
  color: '#BEDCFF'\r
{% endlinks %}\r
\`\`\`\r
\r
{% links %}\r
- site: 余弦の博客\r
  url: https://blog.cosine.ren\r
  owner: cos\r
  desc: FE / ACG / 手工\r
  image: https://blog.cosine.ren/img/avatar.webp\r
  color: '#ed788b'\r
- site: 示例博客\r
  url: https://example.com\r
  owner: Alice\r
  desc: 一个热爱技术的博客\r
  image: https://api.dicebear.com/7.x/avataaars/svg?seed=Alice\r
  color: '#BEDCFF'\r
{% endlinks %}\r
\r
## 多媒体\r
\r
### 音频\r
\r
\`\`\`markdown\r
{% media audio %}\r
- name: 示例音频\r
  url: https://music.163.com/#/song?id=3339210292\r
{% endmedia %}\r
\`\`\`\r
\r
{% media audio %}\r
- name: 示例音频\r
  url: https://music.163.com/#/song?id=3339210292\r
{% endmedia %}\r
\r
### 音频歌单\r
\r
\`\`\`markdown\r
{% media audio %}\r
- title: 诗岸歌单 山山～全是山山～\r
  list:\r
    - https://music.163.com/#/playlist?id=8676645748\r
- title: 『诗岸』全是山山！\r
  list:\r
    - https://music.163.com/#/playlist?id=17606384886\r
{% endmedia %}\r
\`\`\`\r
\r
{% media audio %}\r
- title: 诗岸歌单 山山～全是山山～\r
  list:\r
    - https://music.163.com/#/playlist?id=8676645748\r
- title: 『诗岸』全是山山！\r
  list:\r
    - https://music.163.com/#/playlist?id=17606384886\r
{% endmedia %}\r
\r
### 视频\r
\r
\`\`\`markdown\r
{% media video %}\r
- name: "测试 1"\r
  url: https://cdn.kastatic.org/ka-youtube-converted/O_nY1TM2RZM.mp4/O_nY1TM2RZM.mp4#t=0\r
- name: "测试 2"\r
  url: https://cdn.kastatic.org/ka-youtube-converted/O_nY1TM2RZM.mp4/O_nY1TM2RZM.mp4#t=0\r
{% endmedia %}\r
\`\`\`\r
\r
{% media video %}\r
- name: "测试 1"\r
  url: https://cdn.kastatic.org/ka-youtube-converted/O_nY1TM2RZM.mp4/O_nY1TM2RZM.mp4#t=0\r
- name: "测试 2"\r
  url: https://cdn.kastatic.org/ka-youtube-converted/O_nY1TM2RZM.mp4/O_nY1TM2RZM.mp4#t=0\r
{% endmedia %}\r
\r
## 练习题\r
\r
支持四种题型：**单选题**、**多选题**、**判断题**、**填空题**。\r
\r
### 单选题\r
\r
\`\`\`markdown\r
- 下列哪个是 JavaScript 的基本数据类型？{.quiz}\r
  - Object{.options}\r
  - Array{.options}\r
  - Symbol{.correct}\r
  - Function{.options}\r
\r
> 解析：Symbol 是 ES6 引入的基本数据类型，而 Object、Array、Function 都是引用类型。\r
\`\`\`\r
\r
- 下列哪个是 JavaScript 的基本数据类型？{.quiz}\r
  - Object{.options}\r
  - Array{.options}\r
  - Symbol{.correct}\r
  - Function{.options}\r
\r
> 解析：Symbol 是 ES6 引入的基本数据类型，而 Object、Array、Function 都是引用类型。\r
\r
### 多选题\r
\r
\`\`\`markdown\r
- 以下哪些是 CSS 布局方式？{.quiz .multi}\r
  - Flexbox{.correct}\r
  - jQuery{.options}\r
  - Grid{.correct}\r
  - Float{.correct}\r
\r
> 解析：Flexbox、Grid 和 Float 都是 CSS 布局方式。jQuery 是一个 JavaScript 库，不属于 CSS 布局。\r
\`\`\`\r
\r
- 以下哪些是 CSS 布局方式？{.quiz .multi}\r
  - Flexbox{.correct}\r
  - jQuery{.options}\r
  - Grid{.correct}\r
  - Float{.correct}\r
\r
> 解析：Flexbox、Grid 和 Float 都是 CSS 布局方式。jQuery 是一个 JavaScript 库，不属于 CSS 布局。\r
\r
### 判断题\r
\r
\`\`\`markdown\r
- \`const\` 声明的变量不能重新赋值，但可以修改其属性。{.quiz .true}\r
\r
> 解析：\`const\` 只保证变量绑定不可变，如果变量指向一个对象，其属性仍然可以修改。\r
\r
- HTML 是一种编程语言。{.quiz}\r
\r
> 解析：HTML（超文本标记语言）是一种标记语言，不是编程语言。它没有逻辑控制能力。\r
\`\`\`\r
\r
- \`const\` 声明的变量不能重新赋值，但可以修改其属性。{.quiz .true}\r
\r
> 解析：\`const\` 只保证变量绑定不可变，如果变量指向一个对象，其属性仍然可以修改。\r
\r
- HTML 是一种编程语言。{.quiz}\r
\r
> 解析：HTML（超文本标记语言）是一种标记语言，不是编程语言。它没有逻辑控制能力。\r
\r
### 填空题\r
\r
\`\`\`markdown\r
- 在 JavaScript 中，\`typeof null\` 的结果是 [object]{.gap}。{.quiz .fill}\r
\r
> 解析：这是一个历史遗留 bug。\`null\` 的类型标签与 object 相同，因此 \`typeof null\` 返回 \`"object"\`。常见错误答案是 [null]{.mistake}。\r
\`\`\`\r
\r
- 在 JavaScript 中，\`typeof null\` 的结果是 [object]{.gap}。{.quiz .fill}\r
\r
> 解析：这是一个历史遗留 bug。\`null\` 的类型标签与 object 相同，因此 \`typeof null\` 返回 \`"object"\`。常见错误答案是 [null]{.mistake}。\r
\r
- CSS 中，[Flexbox]{.gap} 适合一维布局，[Grid]{.gap} 适合二维布局，而 [Float]{.gap} 是传统的布局方式。{.quiz .fill}\r
\r
> 解析：Flexbox 是一维布局模型（行或列），Grid 是二维布局模型（行和列同时控制），Float 是 CSS2 时代的传统布局方式。\r
\r
## 加密内容块 (Encrypted Block)\r
\r
使用 \`:::encrypted{password="密码"}\` 语法可以创建加密区块。区块内的内容在构建时使用 AES-256-GCM 进行真正加密，密码不会出现在最终的 HTML 中。读者需要输入正确密码才能解密查看。\r
\r
**适用场景**：防止搜索引擎/爬虫收录敏感内容（如私人资源链接、付费内容片段等）。\r
\r
:::info\r
前端无法实现真正意义上的加密：密码总需要在客户端输入，密文和算法都对用户可见，安全性完全取决于密码强度。本功能的目的不是对抗有针对性的破解，而是**防止搜索引擎和爬虫直接收录明文内容**。对于这个场景，AES-256-GCM 已经足够：构建产物中只有密文，不含密码和明文，搜索引擎无法索引加密区块的内容。\r
:::\r
\r
\`\`\`\`markdown\r
\r
:::encrypted{password="test"}\r
这里是加密的内容，支持完整的 Markdown 语法：\r
\r
- **粗体**、*斜体*、~~删除线~~\r
- \`行内代码\`\r
- [链接](https://example.com)\r
\r
\`\`\`js\r
console.log('加密内容中的代码也有语法高亮！');\r
\`\`\`\r
\r
行内公式 $E = mc^2$ 也可以正常渲染。\r
:::\r
\r
:::encrypted{password="another"}\r
每个加密块可以设置独立的密码。\r
:::\r
\`\`\`\`\r
\r
:::encrypted{password="test"}\r
这里是加密的内容，支持完整的 Markdown 语法：\r
\r
- **粗体**、*斜体*、~~删除线~~\r
- \`行内代码\`\r
- [链接](https://example.com)\r
\r
\`\`\`js\r
console.log('加密内容中的代码也有语法高亮！');\r
\`\`\`\r
\r
行内公式 $E = mc^2$ 也可以正常渲染。\r
:::\r
\r
:::encrypted{password="another"}\r
每个加密块可以设置独立的密码。\r
:::\r
`;export{e as default};
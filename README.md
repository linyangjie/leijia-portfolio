# 雷嘉｜新媒体个人作品集网站

这是一个纯 HTML + CSS + JavaScript 的静态作品集，适合持续更新视频、案例拆解、脚本和简历。

## 文件
- `index.html`：网页结构，一般不用改
- `styles.css`：视觉样式
- `app.js`：交互功能
- `content.js`：★ 以后最常修改的内容管理文件
- `assets/`：★ 封面、MP4、简历等素材

## 最重要的编辑规则
以后更新作品，优先只改 `content.js`，并把图片/视频放进 `assets/`。

### 添加一个视频
在 `SITE.works` 数组里复制一个对象：

```js
{
  id:"nio6",
  type:"nio",
  typeName:"蔚来汽车",
  title:"蔚来｜ES8家庭场景内容",
  desc:"围绕家庭用户真实用车场景完成脚本与视频表达。",
  cover:"assets/nio-es8-06.jpg",
  mediaType:"video",
  media:"assets/nio-es8-06.mp4",
  external:"https://你的公开视频地址",
  tags:["ES8","家庭用户","场景化"]
},
```

然后把 `nio-es8-06.jpg` 和 `nio-es8-06.mp4` 放入 `assets/`。

### 视频怎么放
1. **优先公开平台**：把抖音、视频号、B站等作品地址填到 `external`。网站负责展示封面和项目思路，点击后打开原平台。
2. **自己的网站直接播放**：如果你拥有公开展示权限，把 MP4 放到 `assets/`，填 `mediaType:"video"` 和 `media:"assets/xxx.mp4"`。
3. **可嵌入服务**：把 `mediaType` 改成 `iframe`，`media` 填可嵌入地址。

不要为了作品集公开公司未授权、内部或保密素材。

## 推荐作品结构
- 蔚来汽车：5～10条
- 信息流：5条
- 独立创作：5条
- 政务 / 文化：5条
- 商业项目：后续增加

## 爆款拆解
在 `SITE.breakdowns` 增加案例，建议每个案例写：
选题 → Hook → 内容结构 → 剪辑节奏 → 数据 → 复盘。

## 脚本
在 `SITE.scripts` 增加：
汽车脚本、品牌宣传片、信息流、口播、非遗、MV等。

## 发布成真实网址
最简单的方式是 GitHub Pages 或 Vercel：
1. 把整个文件夹上传到 GitHub。
2. 开启 GitHub Pages，或导入 Vercel。
3. 得到一个长期固定的网址。
4. 把网址和二维码放进简历。

建议最终形成：
**简历 → 作品集网址/二维码 → 精选视频 → 深度案例 → 爆款拆解 → 方法论。**

## 本地预览
直接双击 `index.html` 一般即可预览。
如果浏览器对本地视频/跨域有限制，可用 VS Code 的 Live Server 运行。

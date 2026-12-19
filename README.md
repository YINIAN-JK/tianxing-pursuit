# 天刑追猎 · 霓虹远征

**NIGHT RUN 2099** — 赛博朋克雨夜驾驶 × 追击闯关的 HTML5 游戏。纯前端单页，零依赖，可离线游玩。

> 三章 · 十二站 · 两次分岔 · 三十六枚星章 · 一场雨夜追击

## 在线试玩

- GitHub Pages：<https://yinian-jk.github.io/tianxing-pursuit/>
  （首次使用需在仓库 **Settings → Pages** 中把 Source 设为 `Deploy from a branch` → `main` / `/docs`）
- 原 ChatGPT Sites 上线地址：<https://neon-hunt-2099.focusedflare32.chatgpt.site/>

## 直接开玩

| 版本 | 文件 | 说明 |
|---|---|---|
| 在线版 | `docs/index.html` | 需与同目录的 `card.jpg`、`cover.jpg`、`pursuit.mp3` 一起使用 |
| 离线单文件 | `standalone/天刑追猎-霓虹远征.html` | 约 1.5 MB，脚本 / 图片 / 音乐全部内嵌，双击即玩，可发给好友 |

## 操作

| 动作 | 键盘 / 鼠标 | 触屏 |
|---|---|---|
| 移动 | 移动鼠标，或 `A` / `D`、`←` / `→` | 在路面左右滑动，或点一下要去的车道 |
| 开火 | 车头对准发亮的核心自动开火 | 同左 |
| 冲刺 | `空格` | 点「冲刺」（红线锁定后横移躲开，或等提示变青时点冲刺反弹） |
| 超载 | `X` 或 `Shift` | 点「超载」（满格提高火力，清掉附近路障） |
| 暂停 | `P` 或 `Esc` | 右上角暂停按钮 |
| 切换视角 | `V` | — |

## 玩法摘要

- **三种模式**：远征 / 极限 / 无尽。
- **十二站**：每过一站三选一改装；三处分岔决定先后顺序，十二站全部都要打。
- **星章**：过关、无伤、结束时剩余时间超过 28%，各得一星（共 36 星）；到达过的站点会解锁单站练习。
- **好友对战**：同码同起点远征；过关后点「挑战我这关」生成挑战码，好友可对战你的影车。
- **本机存档**：进度、战绩与回放仅保存在当前浏览器本机。

## 仓库结构

```
.
├── docs/                       # 在线版成品（GitHub Pages 源目录）
│   ├── index.html
│   ├── card.jpg / cover.jpg
│   └── pursuit.mp3
├── standalone/
│   └── 天刑追猎-霓虹远征.html    # 单文件离线版
└── source/                     # 源码
    ├── game.html               # 页面模板（__STYLE__ / __APP__ / __ICON__ / __AUDIO__ / __SITE__ 占位符）
    ├── game.css                # 样式
    ├── core.js                 # 基础工具、站点地址、存档
    ├── quest.js                # 关卡 / 目标
    ├── engine.js               # 核心逻辑与渲染
    ├── lite.js                 # 低配流畅模式
    ├── display.js / pilot.js   # 显示与引导
    ├── tickets.js              # 挑战码
    ├── app.js                  # 界面、弹窗、流程
    ├── media2.js               # 录屏 / 导出
    ├── control.js              # 输入控制、快捷键
    ├── flight.js               # 音效与回放镜头
    ├── qr-data.json            # 挑战码数据
    ├── postpic.jpg / icon.png / pursuit.mp3
    ├── test-hook.js            # 测试钩子
    ├── build.cjs               # 打包脚本
    └── legacy/                 # 早期「夜驰 2099 · 天刑追猎 完整版」源码
        ├── arena.html / rift.js / hud.js / night.js / night.mp3
        └── package.cjs
```

## 重新打包

需要 Node.js 18+，无第三方依赖：

```bash
node source/build.cjs
# 可选：指定站点域名（写入 og:image 与分享/挑战码根地址）
node source/build.cjs https://your-domain.example/tianxing-pursuit
```

默认域名 `https://yinian-jk.github.io/tianxing-pursuit`。打包会重新生成：

- `docs/index.html`、`docs/card.jpg`、`docs/pursuit.mp3`
- `standalone/天刑追猎-霓虹远征.html`

`source/legacy/package.cjs` 是早期完整版的打包脚本，沿用原工作区相对路径（读取 `work/`、写入 `outputs/`），如需复现请自行调整路径。

## 说明

- 游戏内所有计算与存档均在浏览器本地完成，不依赖后端服务。
- 浏览器不支持 WebGL2 时会自动切换到流畅模式。

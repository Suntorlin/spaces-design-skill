<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/art/hero-still.webp">
  <img src="docs/art/hero.webp" width="100%" alt="Spaces，可以测量的界面规则">
</picture>

<p align="center"><a href="README.md">English</a> · 中文 · <a href="https://design.suntorai.com">设计站</a> · <a href="https://design.suntorai.com/manual.html">完整规范</a></p>

# Spaces 设计 skill

给 Claude Code 和 Codex 写界面用的 skill。它告诉 AI 什么该突出、什么时候用颜色、哪些字必须写，再给一组能在浏览器里量的数字：对比度、字号、间距和点击区。

```text
/plugin marketplace add Suntorlin/spaces-design-skill
/plugin install spaces-design@spaces-design-skill
```

装好后新开一个会话，让它做界面，skill 会自动加载。

<details>
<summary>其他装法：复制文件夹、Codex、Claude 应用</summary>

**Claude Code，复制文件夹**

```sh
git clone https://github.com/Suntorlin/spaces-design-skill.git
mkdir -p ~/.claude/skills
cp -R spaces-design-skill/skills/spaces-design-free ~/.claude/skills/
```

装好后新开一个会话。只想在某个项目里用，就把文件夹放进那个项目的 `.claude/skills/`。

**Codex，以及其他读 `AGENTS.md` 的工具**

在项目根目录运行：

```sh
curl -fsSL https://raw.githubusercontent.com/Suntorlin/spaces-design-skill/main/skills/spaces-design-free/AGENTS.md >> AGENTS.md
```

**Claude 应用**

下载 [zip](https://design.suntorai.com/downloads/spaces-design-free.zip)，在"设置 > 功能 > Skills"里上传。

</details>

## 五条规则

<p>
  <img src="docs/art/contrast.webp" width="50%" alt="对比度：正文至少 4.5 比 1"><img src="docs/art/type.webp" width="50%" alt="字号：34 到 11 像素，共 10 档">
  <img src="docs/art/spacing.webp" width="50%" alt="间距：全部是 4 的倍数"><img src="docs/art/target.webp" width="50%" alt="点击区：至少 44 × 44 像素">
  <img src="docs/art/one.webp" width="100%" alt="一个焦点：最重要的放在最前面">
</p>

1. **对比度。** 正文 ≥ 4.5:1。24px 以上的字、图标和输入框边线 ≥ 3:1。
2. **字号。** 从 34px 到 11px 共 10 档，行高是 4 的倍数。
3. **间距。** 全部是 4 的倍数，卡片里不再套框。
4. **点击区。** 能点的地方 ≥ 44 × 44px。
5. **一个焦点。** 最重要的东西最显眼。每个表单、对话框或要处理的条目，最多 1 个主按钮。

颜色和文字也有规则：干活用的工具只用中性灰，消费类产品用 1 个主色，贯穿所有内容。

主要规则和出处见[英文版的表格](README.md#five-rules)，页码在 [`sources.md`](skills/spaces-design-free/references/sources.md)。

## 装与不装

<img src="docs/art/three-results.webp" width="100%" alt="一个养植物的示例 App，不装和装的对比。点击区：不装 24px，装了 44px。按下的按钮：不装没变化，装了变深变小。手机开深色模式：不装是白页面，装了是深色页面。">

这是我们自己做的示例，用来说明下面三项结果，不是测试页。

| 2026 年 12 月 27 日的结果 | 装 | 不装 |
|---|---|---|
| 有小于 44px 点击区的页面 | 0/12 | 6/12 |
| 大半按钮按下没变化的页面 | 0/12 | 8/12 |
| 跟随系统深色的页面 | 12/12 | 0/12 |

我们用 Claude Opus 5.6 测了新版 skill，选的 4 种页面都没用来改过 skill。**盲评没有赢**：3 个 AI 评委比了 108 对，装了的赢 50 对，没装的赢 58 对。前两种页面用的是改之前的版本，中间改过一条规则。没有真人评，也没在真手机上测。

<details>
<summary>测法，以及和 1.2.2 的对比</summary>

- 每种页面装和不装各生成 3 次，一共 24 张。
- 评委不知道哪张装了 skill。每一对，他们选出更好用的那张。
- 文字对比度和任务完成率两边一样，都合格。
- 后两种页面里，没装的有 2 张没有可以量的按钮。

新版也和 1.2.2 比过。48 对里，AI 评委选新版 45 次，选旧版 3 次。这个结果不能推到别的页面：这 4 种页面就是改 skill 的依据。测的是 215f965 这一版，还没有最后改的那条规则。

</details>

## 更多

- [更新记录](CHANGELOG.md)（英文）：每一版改了什么。
- [免费网址体检](https://design.suntorai.com/#audit)：测一个你已有的页面。
- [体系包](https://design.suntorai.com/#pricing)（付费）：完整的 tokens、组件 CSS、动效参数、Tailwind 预设、完整手册和 review-kit 检查工具。

[MIT](LICENSE)，署名 suntorai。MIT 只适用于本仓库里的文件，付费体系包另有条款。

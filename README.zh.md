<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/art/hero-still.webp">
  <img src="docs/art/hero.webp" width="100%" alt="Spaces，可以测量的界面规则">
</picture>

<p align="center"><a href="README.md">English</a> · 中文 · <a href="https://design.suntorai.com">设计站</a> · <a href="https://design.suntorai.com/manual.html">完整规范</a></p>

# Spaces 设计 skill

给 Claude Code 和 Codex 写界面用的 skill。里面是 5 组界面规则，每条都是能在浏览器里测出来的数字，也都写了出处。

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
  <img src="docs/art/one.webp" width="100%" alt="一屏一件事：只有 1 个焦点">
</p>

1. **对比度。** 正文 ≥ 4.5:1。24px 以上的字、图标和输入框边线 ≥ 3:1。
2. **字号。** 从 34px 到 11px 共 10 档，行高是 4 的倍数。
3. **间距。** 全部是 4 的倍数，卡片里不再套框。
4. **点击区。** 能点的地方 ≥ 44 × 44px。
5. **一屏一件事。** 每屏最多 1 个主按钮、1 个焦点。

规则清单和出处见[英文版的表格](README.md#five-rules)，页码在 [`sources.md`](skills/spaces-design-free/references/sources.md)。

## 装与不装

<img src="docs/art/proof.webp" width="100%" alt="达标次数。点击区：不装 0/15，装 15/15。对比度：不装 4/15，装 14/15。">

同样的请求让 Claude Code 写了 30 次，装和不装各 15 次，提示词里没提设计规范。上图是达标的次数：第一组是点击区，第二组是对比度。实测用的是 1.1.1，1.2.0 及以后没有重测，也没在真机上验证。

<details>
<summary>完整数据、截图和测法</summary>

这次实测用的是 skill 1.1.1。1.2.0 及以后的版本没有重测。

用 3 种提示词，让 Claude Code（Sonnet 5.5）一共写了 30 次设置页。每种提示词装 skill 5 次、不装 5 次，提示词里都没提设计规范。3 种提示词是：英文短句、中文短句、中文详细版（列出账户、3 个通知开关、外观、语言、退出和删除账户）。每个页面在 390 和 1280 两个宽度、浅色和深色下各测一次。

| 结果 | 英文短句：装 / 不装 | 中文短句：装 / 不装 | 中文详细：装 / 不装 |
|---|---|---|---|
| 有小于 44px 点击区的次数 | 0/5 / 5/5 | 0/5 / 5/5 | 0/5 / 5/5 |
| 最小点击边 | 44px / 24px | 44px / 24px | 44px / 28px |
| 有文字对比度不达标的次数 | 0/5 / 3/5 | 0/5 / 3/5 | 1/5 / 5/5 |
| 浅色最低对比度 | 5.74 / 4.47 | 5.27 / 4.47 | 5.13 / 4.43 |
| 深色最低对比度 | 6.76 / 2.54 | 6.38 / 2.54 | 3.67 / 3.23 |
| 字重超过 500 的文字元素 | 0 / 4–6 | 0 / 4 | 0 / 7–11 |

装了 skill 的 15 次，skill 都自动加载了。

3 种提示词的点击区结果一致。对比度的差别没那么大：
- 不装时，浅色下的不达标大多只差一点（4.43–4.47，门槛是 4.5）。深色下，主按钮是白字配浅蓝底，只有 2.54:1。
- 装了的 15 次里有 1 次不达标：深色下头像里的字是 3.67:1。

另外，12-17 用更早的版本测过 3 个和界面无关的请求（CSV 脚本、图表、后端接口），各测 1 次，skill 都没有被误用。测量用的是 Spaces review-kit 1.2.8 的 `contrast.cjs` 和 `targets.cjs`，没在真机上验证。

![390 宽的点击区：红框小于 44px，绿框达到 44px](docs/images/compare-targets.png)

![390 宽深色模式：不装 skill 时按钮文字对比度只有 2.54:1](docs/images/compare-dark.png)

</details>

## 更多

- [免费网址体检](https://design.suntorai.com/#audit)：测一个你已有的页面。
- [体系包](https://design.suntorai.com/#pricing)（付费）：完整的 tokens、组件 CSS、动效参数、Tailwind 预设、完整手册和 review-kit 检查工具。

[MIT](LICENSE)，署名 suntorai。MIT 只适用于本仓库里的文件，付费体系包另有条款。

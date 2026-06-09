# 货运界面原型

这是基于 Figma 设计稿整理的 13 个物流/货运相关界面原型。

## 打开方式

直接双击 `index.html`，或者在当前目录启动一个本地静态服务后访问。

## 已实现内容

- 13 个界面的完整浏览
- 左侧流程目录与上一页/下一页切换
- 每个页面的按钮跳转接口与热区
- `window.logisticsPrototype` 全局跳转 API

## 控制台可用接口

```js
window.logisticsPrototype.navigateTo("match-driver-whole");
window.logisticsPrototype.next();
window.logisticsPrototype.previous();
window.logisticsPrototype.getCurrentScreen();
window.logisticsPrototype.registerActionHandler("invoice", (ctx) => {
  console.log("invoice", ctx.currentScreen.slug);
});
```

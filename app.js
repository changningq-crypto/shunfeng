const screenCatalog = [
  {
    slug: "home",
    figmaId: "1:4905",
    title: "首页",
    shortTitle: "首页",
    stage: "发货入口",
    status: "首页常规态",
    image: "./screens/1_4905.png",
    description: "货运首页常规态，作为整车发货和拼车发货的统一入口。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "complete-whole"],
    actions: [
      {
        label: "整车发货",
        hint: "进入整车发货询价页",
        type: "route",
        target: "whole-truck-order",
        tone: "primary",
      },
      {
        label: "拼车发货",
        hint: "进入拼车发货询价页",
        type: "route",
        target: "carpool-order",
      },
      {
        label: "运输追踪",
        hint: "直接查看运输过程追踪态",
        type: "route",
        target: "tracking-carpool",
      },
    ],
    hotspots: [
      { label: "现在用车", type: "route", target: "whole-truck-order", x: 6.5, y: 55.1, w: 58.5, h: 8.2 },
      { label: "预约", type: "route", target: "carpool-order", x: 66.5, y: 55.2, w: 26.8, h: 8.2 },
      { label: "奖励进度", type: "route", target: "complete-carpool", x: 6.5, y: 76.7, w: 88.5, h: 9.5 },
    ],
  },
  {
    slug: "whole-truck-order",
    figmaId: "1:5344",
    title: "整车发货",
    shortTitle: "整车发货",
    stage: "发货入口",
    status: "车长与报价选择",
    image: "./screens/1_5344.png",
    description: "整车发货的报价页，可按车长、车型和整车/拼车方式进行切换。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "complete-whole"],
    actions: [
      {
        label: "继续整车下单",
        hint: "进入整车详细信息填写",
        type: "route",
        target: "whole-detail",
        tone: "primary",
      },
      {
        label: "切换到拼车",
        hint: "跳到拼车发货页",
        type: "route",
        target: "carpool-order",
      },
      {
        label: "返回首页",
        hint: "回到货运首页",
        type: "route",
        target: "home",
      },
    ],
    hotspots: [
      { label: "返回首页", type: "route", target: "home", x: 3.5, y: 21.5, w: 39, h: 5.4 },
      { label: "整车方案", type: "route", target: "whole-detail", x: 5.8, y: 60.6, w: 88.5, h: 9.7 },
      { label: "拼车方案", type: "route", target: "carpool-order", x: 5.8, y: 72.6, w: 88.5, h: 9.7 },
    ],
  },
  {
    slug: "whole-detail",
    figmaId: "1:1977",
    title: "整车详细信息填写",
    shortTitle: "整车填写",
    stage: "信息填写",
    status: "地址与货物资料",
    image: "./screens/1_1977.png",
    description: "填写装卸地址、货物信息、用车方式和车长车型，是整车链路的主填写页。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "complete-whole"],
    actions: [
      {
        label: "继续确认信息",
        hint: "进入详细信息选择页",
        type: "route",
        target: "detail-select",
        tone: "primary",
      },
      {
        label: "直接匹配司机",
        hint: "跳到整车匹配司机页",
        type: "route",
        target: "match-driver-whole",
      },
      {
        label: "返回报价页",
        hint: "回到整车发货页",
        type: "route",
        target: "whole-truck-order",
      },
    ],
    hotspots: [
      { label: "车长车型", type: "route", target: "detail-select", x: 7, y: 47.4, w: 86.8, h: 8.1 },
      { label: "下一步", type: "route", target: "detail-select", x: 6.5, y: 83.4, w: 88.8, h: 8.3 },
    ],
  },
  {
    slug: "detail-select",
    figmaId: "1:2280",
    title: "详细信息选择",
    shortTitle: "详细信息",
    stage: "信息填写",
    status: "多装卸点与货物确认",
    image: "./screens/1_2280.png",
    description: "补充装卸点、常用路线和货物信息的确认页，可作为整车和拼车共用的表单页面。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "complete-whole"],
    actions: [
      {
        label: "提交整车订单",
        hint: "跳到整车匹配司机页",
        type: "route",
        target: "match-driver-whole",
        tone: "primary",
      },
      {
        label: "提交拼车订单",
        hint: "跳到拼车匹配司机页",
        type: "route",
        target: "match-driver-carpool",
      },
      {
        label: "返回填写页",
        hint: "回到整车详细信息填写",
        type: "route",
        target: "whole-detail",
      },
    ],
    hotspots: [
      { label: "货物信息", type: "event", event: "cargo-detail", x: 7.1, y: 47.2, w: 86.8, h: 7.8 },
      { label: "提交订单", type: "route", target: "match-driver-whole", x: 6.5, y: 84.1, w: 88.8, h: 8.3 },
    ],
  },
  {
    slug: "match-driver-whole",
    figmaId: "1:3553",
    title: "匹配司机",
    shortTitle: "匹配司机",
    stage: "匹配司机",
    status: "整车等待接单",
    image: "./screens/1_3553.png",
    description: "整车链路的等待司机接单态，包含诊断报告、加价建议、补充货物资料和转拼车建议。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "complete-whole"],
    actions: [
      {
        label: "去加价",
        hint: "预留加价逻辑接口",
        type: "event",
        event: "boost-bid",
        tone: "primary",
      },
      {
        label: "转拼车单",
        hint: "跳到拼车匹配司机态",
        type: "route",
        target: "match-driver-carpool",
      },
      {
        label: "查看进度",
        hint: "跳到整车运输追踪页",
        type: "route",
        target: "tracking-whole",
      },
      {
        label: "取消订单",
        hint: "跳到整车取消订单页",
        type: "route",
        target: "cancel-whole",
      },
    ],
    hotspots: [
      { label: "去加价", type: "event", event: "boost-bid", x: 74.6, y: 38.6, w: 19.2, h: 4.8 },
      { label: "去填写", type: "route", target: "whole-detail", x: 74.6, y: 51.2, w: 19.2, h: 4.8 },
      { label: "去拼车", type: "route", target: "match-driver-carpool", x: 74.6, y: 63.4, w: 19.2, h: 4.8 },
      { label: "查看进度", type: "route", target: "tracking-whole", x: 4.6, y: 82.2, w: 90.4, h: 4.9 },
    ],
  },
  {
    slug: "tracking-whole",
    figmaId: "1:5668",
    title: "拼车运输过程追踪",
    shortTitle: "运输追踪",
    stage: "运输状态",
    status: "整车运输中",
    image: "./screens/1_5668.png",
    description: "司机接单后的运输追踪态，展示地图轨迹、司机信息、押金信息和订单详情。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "complete-whole"],
    actions: [
      {
        label: "订单完成",
        hint: "跳到整车订单完成页",
        type: "route",
        target: "complete-whole",
        tone: "primary",
      },
      {
        label: "取消订单",
        hint: "跳到整车取消订单页",
        type: "route",
        target: "cancel-whole",
      },
      {
        label: "分享行程",
        hint: "预留分享行程逻辑接口",
        type: "event",
        event: "share-trip",
      },
    ],
    hotspots: [
      { label: "取消订单", type: "route", target: "cancel-whole", x: 58.6, y: 56.6, w: 16, h: 5.4 },
      { label: "订单完成", type: "route", target: "complete-whole", x: 6, y: 92, w: 88, h: 6.3 },
    ],
  },
  {
    slug: "cancel-whole",
    figmaId: "1:4019",
    title: "取消订单",
    shortTitle: "整车取消",
    stage: "取消订单",
    status: "整车已取消",
    image: "./screens/1_4019.png",
    description: "整车订单的取消态，展示退款说明、押金说明、费用明细和二次操作入口。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "cancel-whole"],
    actions: [
      {
        label: "查看进度",
        hint: "返回运输追踪页",
        type: "route",
        target: "tracking-whole",
        tone: "primary",
      },
      {
        label: "再来一单",
        hint: "回到首页重新发单",
        type: "route",
        target: "home",
      },
      {
        label: "去支付52元",
        hint: "预留支付逻辑接口",
        type: "event",
        event: "pay-balance",
      },
    ],
    hotspots: [
      { label: "查看进度", type: "route", target: "tracking-whole", x: 4.8, y: 73.8, w: 89.5, h: 4.8 },
      { label: "再来一单", type: "route", target: "home", x: 4.8, y: 88.2, w: 89.5, h: 5.2 },
    ],
  },
  {
    slug: "complete-whole",
    figmaId: "1:5976",
    title: "订单完成",
    shortTitle: "整车完成",
    stage: "订单完成",
    status: "整车已完成",
    image: "./screens/1_5976.png",
    description: "整车订单完成态，保留开发票、再来一单、费用明细等收尾入口。",
    flow: ["home", "whole-truck-order", "whole-detail", "detail-select", "match-driver-whole", "tracking-whole", "complete-whole"],
    actions: [
      {
        label: "开发票",
        hint: "预留开票逻辑接口",
        type: "event",
        event: "invoice",
        tone: "primary",
      },
      {
        label: "再来一单",
        hint: "返回首页重新发货",
        type: "route",
        target: "home",
      },
      {
        label: "查看费用明细",
        hint: "预留费用明细逻辑接口",
        type: "event",
        event: "fee-detail",
      },
    ],
    hotspots: [
      { label: "开发票", type: "event", event: "invoice", x: 72.4, y: 87.8, w: 18, h: 4.8 },
      { label: "再来一单", type: "route", target: "home", x: 4.8, y: 87.8, w: 58, h: 4.8 },
    ],
  },
  {
    slug: "carpool-order",
    figmaId: "1:2687",
    title: "拼车发货",
    shortTitle: "拼车发货",
    stage: "发货入口",
    status: "拼车与议价选择",
    image: "./screens/1_2687.png",
    description: "拼车发货的报价页，可直接走拼车链路，也可切回整车或议价用车。",
    flow: ["home", "carpool-order", "detail-select", "match-driver-carpool", "tracking-carpool", "complete-carpool"],
    actions: [
      {
        label: "继续拼车下单",
        hint: "进入详细信息选择页",
        type: "route",
        target: "detail-select",
        tone: "primary",
      },
      {
        label: "切回整车",
        hint: "跳到整车发货页",
        type: "route",
        target: "whole-truck-order",
      },
      {
        label: "返回首页",
        hint: "回到货运首页",
        type: "route",
        target: "home",
      },
    ],
    hotspots: [
      { label: "返回首页", type: "route", target: "home", x: 3.5, y: 21.5, w: 39, h: 5.4 },
      { label: "继续拼车", type: "route", target: "detail-select", x: 5.8, y: 72.6, w: 88.5, h: 9.7 },
      { label: "整车报价", type: "route", target: "whole-truck-order", x: 5.8, y: 60.6, w: 88.5, h: 9.7 },
    ],
  },
  {
    slug: "match-driver-carpool",
    figmaId: "1:3322",
    title: "匹配司机",
    shortTitle: "拼车匹配",
    stage: "匹配司机",
    status: "拼车等待接单",
    image: "./screens/1_3322.png",
    description: "拼车链路的等待司机接单态，和整车匹配页相似，但优化建议中的第三项不同。",
    flow: ["home", "carpool-order", "detail-select", "match-driver-carpool", "tracking-carpool", "complete-carpool"],
    actions: [
      {
        label: "去加价",
        hint: "预留加价逻辑接口",
        type: "event",
        event: "boost-bid",
        tone: "primary",
      },
      {
        label: "去填写",
        hint: "返回详细信息填写/选择",
        type: "route",
        target: "detail-select",
      },
      {
        label: "查看进度",
        hint: "跳到拼车运输追踪页",
        type: "route",
        target: "tracking-carpool",
      },
      {
        label: "取消订单",
        hint: "跳到拼车取消订单页",
        type: "route",
        target: "cancel-carpool",
      },
    ],
    hotspots: [
      { label: "去加价", type: "event", event: "boost-bid", x: 74.6, y: 38.6, w: 19.2, h: 4.8 },
      { label: "去填写", type: "route", target: "detail-select", x: 74.6, y: 51.2, w: 19.2, h: 4.8 },
      { label: "查看进度", type: "route", target: "tracking-carpool", x: 4.6, y: 82.2, w: 90.4, h: 4.9 },
    ],
  },
  {
    slug: "tracking-carpool",
    figmaId: "1:2996",
    title: "拼车运输过程追踪",
    shortTitle: "拼车追踪",
    stage: "运输状态",
    status: "拼车运输中",
    image: "./screens/1_2996.png",
    description: "拼车运输过程追踪态，结构与整车版本相同，可用于司机接单后的状态展示。",
    flow: ["home", "carpool-order", "detail-select", "match-driver-carpool", "tracking-carpool", "complete-carpool"],
    actions: [
      {
        label: "订单完成",
        hint: "跳到拼车订单完成页",
        type: "route",
        target: "complete-carpool",
        tone: "primary",
      },
      {
        label: "取消订单",
        hint: "跳到拼车取消订单页",
        type: "route",
        target: "cancel-carpool",
      },
      {
        label: "分享行程",
        hint: "预留分享行程逻辑接口",
        type: "event",
        event: "share-trip",
      },
    ],
    hotspots: [
      { label: "取消订单", type: "route", target: "cancel-carpool", x: 58.6, y: 56.6, w: 16, h: 5.4 },
      { label: "订单完成", type: "route", target: "complete-carpool", x: 6, y: 92, w: 88, h: 6.3 },
    ],
  },
  {
    slug: "cancel-carpool",
    figmaId: "1:3784",
    title: "取消订单",
    shortTitle: "拼车取消",
    stage: "取消订单",
    status: "拼车已取消",
    image: "./screens/1_3784.png",
    description: "拼车订单的取消态，包含退款、押金和行程轨迹等收尾信息。",
    flow: ["home", "carpool-order", "detail-select", "match-driver-carpool", "tracking-carpool", "cancel-carpool"],
    actions: [
      {
        label: "查看进度",
        hint: "返回拼车运输追踪页",
        type: "route",
        target: "tracking-carpool",
        tone: "primary",
      },
      {
        label: "再来一单",
        hint: "回到首页重新发货",
        type: "route",
        target: "home",
      },
      {
        label: "去支付52元",
        hint: "预留支付逻辑接口",
        type: "event",
        event: "pay-balance",
      },
    ],
    hotspots: [
      { label: "查看进度", type: "route", target: "tracking-carpool", x: 4.8, y: 78.8, w: 89.5, h: 5.1 },
      { label: "再来一单", type: "route", target: "home", x: 4.8, y: 92.2, w: 89.5, h: 4.8 },
    ],
  },
  {
    slug: "complete-carpool",
    figmaId: "1:4320",
    title: "订单完成",
    shortTitle: "拼车完成",
    stage: "订单完成",
    status: "拼车已完成",
    image: "./screens/1_4320.png",
    description: "拼车订单完成态，包含开票、费用明细、再来一单等后续操作。",
    flow: ["home", "carpool-order", "detail-select", "match-driver-carpool", "tracking-carpool", "complete-carpool"],
    actions: [
      {
        label: "开发票",
        hint: "预留开票逻辑接口",
        type: "event",
        event: "invoice",
        tone: "primary",
      },
      {
        label: "再来一单",
        hint: "回到首页重新发货",
        type: "route",
        target: "home",
      },
      {
        label: "查看费用明细",
        hint: "预留费用明细逻辑接口",
        type: "event",
        event: "fee-detail",
      },
    ],
    hotspots: [
      { label: "开发票", type: "event", event: "invoice", x: 72.4, y: 88.2, w: 18, h: 4.8 },
      { label: "再来一单", type: "route", target: "home", x: 4.8, y: 88.2, w: 58, h: 4.8 },
    ],
  },
];

const screenGroups = [
  { title: "发货入口", screens: ["home", "whole-truck-order", "carpool-order"] },
  { title: "信息填写", screens: ["whole-detail", "detail-select"] },
  { title: "匹配司机", screens: ["match-driver-whole", "match-driver-carpool"] },
  { title: "运输状态", screens: ["tracking-whole", "tracking-carpool"] },
  { title: "取消订单", screens: ["cancel-whole", "cancel-carpool"] },
  { title: "订单完成", screens: ["complete-whole", "complete-carpool"] },
];

const screenMap = Object.fromEntries(screenCatalog.map((screen) => [screen.slug, screen]));
const routeOrder = screenCatalog.map((screen) => screen.slug);
const actionHandlers = new Map();

const state = {
  current: "home",
  showHotspots: true,
  mobileMenuOpen: false,
  toast: "",
};

let toastTimer = null;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getCurrentScreen() {
  return screenMap[state.current] || screenCatalog[0];
}

function getScreenIndex(slug) {
  return routeOrder.indexOf(slug);
}

function getPrevScreen() {
  const index = getScreenIndex(state.current);
  return index > 0 ? screenMap[routeOrder[index - 1]] : null;
}

function getNextScreen() {
  const index = getScreenIndex(state.current);
  return index >= 0 && index < routeOrder.length - 1 ? screenMap[routeOrder[index + 1]] : null;
}

function showToast(message) {
  state.toast = message;
  renderApp();
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    state.toast = "";
    renderApp();
  }, 2200);
}

function navigateTo(slug, { updateHash = true } = {}) {
  if (!screenMap[slug]) {
    return;
  }

  state.current = slug;
  state.mobileMenuOpen = false;

  if (updateHash) {
    const nextHash = `#${slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
      return;
    }
  }

  renderApp();
}

function navigateRelative(offset) {
  const currentIndex = getScreenIndex(state.current);
  const target = routeOrder[currentIndex + offset];
  if (target) {
    navigateTo(target);
  }
}

function runAction(action) {
  if (!action) {
    return;
  }

  if (action.type === "route" && action.target) {
    navigateTo(action.target);
    return;
  }

  if (action.type === "event" && action.event) {
    const handler = actionHandlers.get(action.event);
    if (typeof handler === "function") {
      handler({
        action,
        currentScreen: getCurrentScreen(),
        navigateTo,
      });
      return;
    }

    showToast(`已触发预留接口：${action.label}`);
  }
}

function findActionFromDataset(dataset) {
  if (dataset.route) {
    return {
      type: "route",
      target: dataset.route,
      label: dataset.label || "页面跳转",
    };
  }

  if (dataset.event) {
    return {
      type: "event",
      event: dataset.event,
      label: dataset.label || "预留接口",
    };
  }

  return null;
}

function renderScreenList() {
  return screenGroups
    .map((group) => {
      const buttons = group.screens
        .map((slug) => {
          const screen = screenMap[slug];
          const activeClass = slug === state.current ? "active" : "";
          return `
            <button class="screen-link ${activeClass}" data-screen="${slug}">
              <strong>${escapeHtml(screen.title)}</strong>
              <span>${escapeHtml(screen.status)}</span>
            </button>
          `;
        })
        .join("");

      return `
        <section class="flow-group">
          <h2>${escapeHtml(group.title)}</h2>
          <div class="screen-list">${buttons}</div>
        </section>
      `;
    })
    .join("");
}

function renderHotspots(screen) {
  return screen.hotspots
    .map((hotspot) => {
      const className = state.showHotspots ? "hotspot visible" : "hotspot";
      const dataRoute = hotspot.target ? `data-route="${hotspot.target}"` : "";
      const dataEvent = hotspot.event ? `data-event="${hotspot.event}"` : "";
      const dataLabel = `data-label="${escapeHtml(hotspot.label)}"`;
      return `
        <button
          class="${className}"
          style="left:${hotspot.x}%;top:${hotspot.y}%;width:${hotspot.w}%;height:${hotspot.h}%"
          ${dataRoute}
          ${dataEvent}
          ${dataLabel}
        >
          <span class="hotspot-label">${escapeHtml(hotspot.label)}</span>
        </button>
      `;
    })
    .join("");
}

function renderActionCards(screen) {
  return screen.actions
    .map((action) => {
      const className = action.tone === "primary" ? "action-card primary" : "action-card";
      const dataRoute = action.type === "route" ? `data-route="${action.target}"` : "";
      const dataEvent = action.type === "event" ? `data-event="${action.event}"` : "";
      const targetText = action.type === "route" && action.target ? screenMap[action.target].title : action.hint;
      return `
        <button class="${className}" ${dataRoute} ${dataEvent} data-label="${escapeHtml(action.label)}">
          <strong>${escapeHtml(action.label)}</strong>
          <span>${escapeHtml(targetText)}</span>
        </button>
      `;
    })
    .join("");
}

function renderFlowSteps(screen) {
  return screen.flow
    .map((slug) => {
      const item = screenMap[slug];
      if (!item) {
        return "";
      }

      const activeClass = slug === screen.slug ? "flow-step active" : "flow-step";
      return `<button class="${activeClass}" data-screen="${slug}">${escapeHtml(item.shortTitle)}</button>`;
    })
    .join("");
}

function renderMiniActions(screen) {
  return screen.actions
    .map((action) => {
      const dataRoute = action.type === "route" ? `data-route="${action.target}"` : "";
      const dataEvent = action.type === "event" ? `data-event="${action.event}"` : "";
      return `
        <button ${dataRoute} ${dataEvent} data-label="${escapeHtml(action.label)}">
          <strong>${escapeHtml(action.label)}</strong>
          <span>${escapeHtml(action.hint)}</span>
        </button>
      `;
    })
    .join("");
}

function renderMobileDrawer() {
  if (!state.mobileMenuOpen) {
    return "";
  }

  return `
    <div class="drawer-backdrop" data-close-drawer></div>
    <aside class="mobile-drawer">
      <div class="mobile-drawer-header">
        <div>
          <strong>全部界面</strong>
          <span>13 个页面均可直接跳转</span>
        </div>
        <button data-close-drawer>关闭</button>
      </div>
      <div class="mobile-drawer-body">
        ${renderScreenList()}
      </div>
    </aside>
  `;
}

function renderApp() {
  const app = document.getElementById("app");
  const screen = getCurrentScreen();
  const prevScreen = getPrevScreen();
  const nextScreen = getNextScreen();
  const currentIndex = getScreenIndex(screen.slug) + 1;

  app.innerHTML = `
    <div class="prototype-shell">
      <aside class="sidebar">
        <div class="sidebar-hero">
          <span class="eyebrow">FIGMA TO PROTOTYPE</span>
          <h1>货运全流程原型</h1>
          <p>已把这套物流/货运相关的 13 个界面整理成一个可跳转的多界面原型，支持热区点击、流程切换和外部按钮接口挂载。</p>
        </div>

        <div class="sidebar-summary">
          <div class="summary-card">
            <strong>13</strong>
            <span>已接入界面</span>
          </div>
          <div class="summary-card">
            <strong>3</strong>
            <span>主流程链路</span>
          </div>
        </div>

        <div class="toggle-row">
          <div class="toggle-copy">
            <strong>显示热区</strong>
            <span>查看按钮跳转接口覆盖位置</span>
          </div>
          <label class="switch">
            <input type="checkbox" data-toggle-guides ${state.showHotspots ? "checked" : ""} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="group-list">${renderScreenList()}</div>

        <div class="sidebar-footer">
          <span>当前：${currentIndex} / ${screenCatalog.length}</span>
          <span>Hash 路由：#${escapeHtml(screen.slug)}</span>
        </div>
      </aside>

      <main class="content-grid">
        <section class="workspace-panel">
          <div class="mobile-header">
            <button data-open-drawer>全部界面</button>
            <button data-toggle-guides>${state.showHotspots ? "隐藏热区" : "显示热区"}</button>
          </div>

          <div class="workspace-toolbar">
            <div class="toolbar-copy">
              <h2>${escapeHtml(screen.title)}</h2>
              <p>${escapeHtml(screen.description)}</p>
            </div>

            <div class="toolbar-controls">
              <button class="chip-button ghost" data-prev ${prevScreen ? "" : "disabled"}>
                上一页
              </button>
              <button class="chip-button ghost" data-next ${nextScreen ? "" : "disabled"}>
                下一页
              </button>
              <button class="chip-button primary" data-route="home" data-label="回到首页">
                回到首页
              </button>
            </div>
          </div>

          <div class="preview-layout">
            <div class="phone-stage">
              <div class="preview-card">
                <div class="screen-shell">
                  <div class="screen-viewport">
                    <div class="screen-canvas">
                      <img class="screen-image" src="${escapeHtml(screen.image)}" alt="${escapeHtml(screen.title)}" />
                      ${renderHotspots(screen)}
                    </div>
                  </div>
                </div>
              </div>

              <div class="action-bar">
                <div class="action-bar-header">
                  <h3>当前页按钮跳转</h3>
                  <span>${screen.actions.length} 个接口已挂载</span>
                </div>
                <div class="action-grid">
                  ${renderActionCards(screen)}
                </div>
              </div>
            </div>

            <aside class="detail-card">
              <h3>本页概况</h3>
              <div class="meta-grid">
                <div class="meta-item">
                  <span>Figma 节点</span>
                  <strong>${escapeHtml(screen.figmaId)}</strong>
                </div>
                <div class="meta-item">
                  <span>页面阶段</span>
                  <strong>${escapeHtml(screen.stage)}</strong>
                </div>
                <div class="meta-item">
                  <span>页面状态</span>
                  <strong>${escapeHtml(screen.status)}</strong>
                </div>
                <div class="meta-item">
                  <span>当前顺序</span>
                  <strong>${currentIndex} / ${screenCatalog.length}</strong>
                </div>
              </div>

              <div class="legend">
                <span><i></i> 红色热区代表已接入跳转按钮</span>
              </div>

              <div class="mini-actions">
                ${renderMiniActions(screen)}
              </div>
            </aside>
          </div>

          <div class="flow-strip">
            <h3>当前流程</h3>
            <div class="flow-steps">
              ${renderFlowSteps(screen)}
            </div>
          </div>
        </section>

        <aside class="detail-panel">
          <section class="detail-card">
            <h3>界面说明</h3>
            <p>${escapeHtml(screen.description)}</p>
            <p>这一版为了保证 13 个页面全部可访问，采用了高保真界面图 + 代码热区 + 统一路由的方式实现。你后续如果要继续开发成真实业务页面，可以直接替换单个界面的截图为真实组件。</p>
          </section>

          <section class="detail-card code-card">
            <h4>页面跳转接口</h4>
            <pre>window.logisticsPrototype.navigateTo("${escapeHtml(screen.slug)}")
window.logisticsPrototype.next()
window.logisticsPrototype.previous()
window.logisticsPrototype.getCurrentScreen()</pre>
          </section>

          <section class="detail-card code-card">
            <h4>挂载业务按钮逻辑</h4>
            <pre>window.logisticsPrototype.registerActionHandler("invoice", (ctx) =&gt; {
  console.log("开发票按钮", ctx.currentScreen.slug);
});</pre>
          </section>

          <section class="detail-card">
            <h4>本页可扩展动作</h4>
            <div class="mini-actions">
              ${renderMiniActions(screen)}
            </div>
          </section>
        </aside>
      </main>
    </div>

    <div class="toast ${state.toast ? "show" : ""}">${escapeHtml(state.toast || "")}</div>
    ${renderMobileDrawer()}
  `;
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest(
    "[data-screen], [data-route], [data-event], [data-prev], [data-next], [data-open-drawer], [data-close-drawer], button[data-toggle-guides]"
  );

  if (!trigger) {
    return;
  }

  if (trigger.dataset.openDrawer !== undefined) {
    state.mobileMenuOpen = true;
    renderApp();
    return;
  }

  if (trigger.dataset.closeDrawer !== undefined) {
    state.mobileMenuOpen = false;
    renderApp();
    return;
  }

  if (trigger.dataset.prev !== undefined) {
    navigateRelative(-1);
    return;
  }

  if (trigger.dataset.next !== undefined) {
    navigateRelative(1);
    return;
  }

  if (trigger.dataset.toggleGuides !== undefined && trigger.tagName === "BUTTON") {
    state.showHotspots = !state.showHotspots;
    renderApp();
    return;
  }

  if (trigger.dataset.screen) {
    navigateTo(trigger.dataset.screen);
    return;
  }

  runAction(findActionFromDataset(trigger.dataset));
});

document.addEventListener("change", (event) => {
  const toggle = event.target.closest("[data-toggle-guides]");
  if (!toggle) {
    return;
  }

  state.showHotspots = toggle.checked;
  renderApp();
});

function syncFromHash() {
  const slug = window.location.hash.replace(/^#/, "");
  if (slug && screenMap[slug]) {
    state.current = slug;
  }
  renderApp();
}

window.addEventListener("hashchange", syncFromHash);

window.logisticsPrototype = {
  screens: screenCatalog,
  navigateTo,
  next: () => navigateRelative(1),
  previous: () => navigateRelative(-1),
  getCurrentScreen,
  registerActionHandler(eventName, handler) {
    actionHandlers.set(eventName, handler);
  },
};

syncFromHash();

/* 目录页 5 个可运行 Vue 库的真实预览：每个卡片一个独立小 Vue 应用，自动循环，无按钮。
   通过页面里的 importmap + 动态 import 加载依赖；由 index.html 用 IntersectionObserver 懒挂载。 */
(function () {
  "use strict";

  var URLS = {
    motionV: "https://esm.sh/motion-v@2.15.0?external=vue",
    vueuseMotion: "https://esm.sh/@vueuse/motion@3.0.3?external=vue",
    autoAnimate: "https://esm.sh/@formkit/auto-animate@0.11.0?external=vue",
    anime: "https://esm.sh/animejs@5.1.0",
    wave: "https://esm.sh/v-wave@3.1.1?external=vue",
  };

  var cache = {};
  function load(key, url) {
    if (!cache[key]) cache[key] = import(url);
    return cache[key];
  }
  function vueModule() {
    return load("vue", "vue");
  }

  function makeReport(container) {
    return function (state) {
      var text = String(state);
      container.dataset.previewState = text;
      container.dataset.previewTick = String((Number(container.dataset.previewTick) || 0) + 1);
      container.dataset.previewReady = "1";
      container.dataset.previewStatus = "mounted";
    };
  }

  /* ---------- motion-v：弹簧卡片切换 ---------- */
  async function createMotionV(container, report, reduced) {
    var vue = await vueModule();
    var mv = await load("motionV", URLS.motionV);
    var createApp = vue.createApp;
    var ref = vue.ref;
    var onMounted = vue.onMounted;
    var onUnmounted = vue.onUnmounted;
    var MotionDiv = mv.motion.div;

    var app = createApp({
      components: { MotionDiv: MotionDiv },
      setup: function () {
        var on = ref(true);
        var timer = 0;
        var tick = 0;
        function reportState() {
          report("motion-v:" + tick + ":" + (on.value ? "active" : "idle") + (reduced ? "-static" : ""));
        }
        onMounted(function () {
          reportState();
          if (reduced) return;
          timer = window.setInterval(function () {
            tick += 1;
            on.value = !on.value;
            reportState();
          }, 1800);
        });
        onUnmounted(function () {
          window.clearInterval(timer);
        });
        return { on: on };
      },
      template:
        '<div class="vp-wrap vp-motion">' +
        '  <motion-div class="vp-risk" :animate="{ scale: on ? 1.06 : 1, x: on ? 10 : 0 }" :transition="{ type: \'spring\', stiffness: 300, damping: 14 }">' +
        '    <span class="vp-dot"></span>' +
        '    <span class="vp-risk-text">{{ on ? \'风险项 · 已置顶，跟踪中\' : \'风险项 · 待确认\' }}</span>' +
        '  </motion-div>' +
        '  <div class="vp-caption">motion-v · spring</div>' +
        '</div>',
    });
    app.mount(container);
    return { destroy: function () { app.unmount(); } };
  }

  /* ---------- @vueuse/motion：指标卡进入弹簧动画循环重播 ---------- */
  async function createVueuseMotion(container, report, reduced) {
    var vue = await vueModule();
    var mod = await load("vueuseMotion", URLS.vueuseMotion);
    var createApp = vue.createApp;
    var ref = vue.ref;
    var onMounted = vue.onMounted;
    var onUnmounted = vue.onUnmounted;

    var app = createApp({
      setup: function () {
        var metricKey = ref(0);
        var rates = [86, 74, 92];
        var rate = ref(86);
        var timer = 0;
        function reportState() {
          report("vueuse-motion:cycle-" + metricKey.value + ":" + rate.value + (reduced ? "-static" : ""));
        }
        onMounted(function () {
          reportState();
          if (reduced) return;
          timer = window.setInterval(function () {
            metricKey.value += 1;
            rate.value = rates[metricKey.value % rates.length];
            reportState();
          }, 2400);
        });
        onUnmounted(function () {
          window.clearInterval(timer);
        });
        return { metricKey: metricKey, rate: rate };
      },
      template:
        '<div class="vp-wrap vp-vueuse">' +
        '  <div class="vp-metrics" :key="metricKey">' +
        '    <div class="vp-metric" v-motion :initial="{ opacity: 0, y: 16 }" :enter="{ opacity: 1, y: 0 }" :transition="{ type: \'spring\', stiffness: 240, damping: 20, delay: 0 }">' +
        '      <span class="vp-metric-label">完成率</span><span class="vp-metric-value">{{ rate }}%</span>' +
        '    </div>' +
        '    <div class="vp-metric" v-motion :initial="{ opacity: 0, y: 16 }" :enter="{ opacity: 1, y: 0 }" :transition="{ type: \'spring\', stiffness: 240, damping: 20, delay: 80 }">' +
        '      <span class="vp-metric-label">本周到期</span><span class="vp-metric-value">12</span>' +
        '    </div>' +
        '    <div class="vp-metric" v-motion :initial="{ opacity: 0, y: 16 }" :enter="{ opacity: 1, y: 0 }" :transition="{ type: \'spring\', stiffness: 240, damping: 20, delay: 160 }">' +
        '      <span class="vp-metric-label">逾期未完成</span><span class="vp-metric-value">3</span>' +
        '    </div>' +
        '  </div>' +
        '  <div class="vp-caption">@vueuse/motion · enter spring</div>' +
        '</div>',
    });
    if (mod.MotionPlugin) app.use(mod.MotionPlugin);
    app.mount(container);
    return { destroy: function () { app.unmount(); } };
  }

  /* ---------- @formkit/auto-animate：任务列表增删重排 ---------- */
  async function createAutoAnimate(container, report, reduced) {
    var vue = await vueModule();
    var mod = await load("autoAnimate", URLS.autoAnimate);
    var autoAnimate = mod.autoAnimate || mod.default;
    var createApp = vue.createApp;
    var ref = vue.ref;
    var onMounted = vue.onMounted;
    var onUnmounted = vue.onUnmounted;

    var app = createApp({
      setup: function () {
        var tasks = ref([
          { id: 1, name: "年度计划编制与发布", owner: "责任人 A" },
          { id: 2, name: "数据标准贯标检查", owner: "责任人 B" },
          { id: 3, name: "系统建设立项材料", owner: "责任人 C" },
        ]);
        var listEl = ref(null);
        var timer = 0;
        var step = 0;
        var seq = 3;
        function mutate() {
          // 让 auto-animate 内部记住当前真实滚动位置，避免它在页面已滚动时把窗口拉回顶部。
          window.dispatchEvent(new Event("scroll"));
          step += 1;
          var mode = step % 3;
          if (mode === 1) {
            seq += 1;
            tasks.value.unshift({ id: seq, name: "新增任务 " + seq, owner: "责任人 D" });
            if (tasks.value.length > 3) tasks.value.pop();
          } else if (mode === 2) {
            if (tasks.value.length > 2) tasks.value.splice(1, 1);
          } else {
            tasks.value = tasks.value.slice().reverse();
          }
          report("auto-animate:step-" + step + ":" + tasks.value.map(function (t) { return t.id; }).join(">"));
        }
        onMounted(function () {
          if (reduced) {
            report("auto-animate:static");
            return;
          }
          if (listEl.value && typeof autoAnimate === "function") autoAnimate(listEl.value);
          window.dispatchEvent(new Event("scroll"));
          report("auto-animate:init");
          timer = window.setInterval(mutate, 2200);
        });
        onUnmounted(function () {
          window.clearInterval(timer);
        });
        return { tasks: tasks, listEl: listEl };
      },
      template:
        '<div class="vp-wrap vp-autoanimate">' +
        '  <div class="vp-panel">' +
        '    <div class="vp-panel-title">任务清单</div>' +
        '    <div class="vp-list" ref="listEl">' +
        '      <div class="vp-row" v-for="t in tasks" :key="t.id">' +
        '        <span class="vp-row-main">{{ t.name }}</span>' +
        '        <span class="vp-chip">{{ t.owner }}</span>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="vp-caption">@formkit/auto-animate · 列表重排</div>' +
        '</div>',
    });
    app.mount(container);
    return { destroy: function () { app.unmount(); } };
  }

  /* ---------- animejs：柱状图 stagger + 完成率数字滚动 ---------- */
  async function createAnime(container, report, reduced) {
    var vue = await vueModule();
    var anime = await load("anime", URLS.anime);
    var createApp = vue.createApp;
    var ref = vue.ref;
    var onMounted = vue.onMounted;
    var onUnmounted = vue.onUnmounted;
    var animate = anime.animate;

    var app = createApp({
      setup: function () {
        var bars = [52, 78, 64, 90, 46, 72];
        var rate = ref(reduced ? 86 : 0);
        var barEl = ref(null);
        var barsTimer = 0;
        var rateTimer = 0;
        var barCycle = 0;
        var rateCycle = 0;

        function playBars() {
          if (!barEl.value || typeof animate !== "function") return;
          var nodes = Array.prototype.slice.call(barEl.value.querySelectorAll(".vp-bar"));
          if (!nodes.length) return;
          barCycle += 1;
          report("animejs:bars-" + barCycle);
          animate(nodes, {
            scaleY: [0.15, 1],
            delay: anime.stagger ? anime.stagger(60) : 0,
            duration: 620,
            ease: "outBack",
          });
        }
        function countRate() {
          rateCycle += 1;
          if (typeof animate !== "function") {
            rate.value = 86;
            report("animejs:cycle-" + rateCycle + ":rate-86");
            return;
          }
          var box = { v: 0 };
          animate(box, {
            v: 86,
            duration: 900,
            ease: "outCubic",
            onUpdate: function () {
              var next = Math.round(box.v);
              rate.value = next;
              report("animejs:cycle-" + rateCycle + ":rate-" + next);
            },
          });
        }
        onMounted(function () {
          if (reduced) {
            rate.value = 86;
            report("animejs:static");
            return;
          }
          playBars();
          countRate();
          barsTimer = window.setInterval(playBars, 2700);
          rateTimer = window.setInterval(countRate, 2700);
        });
        onUnmounted(function () {
          window.clearInterval(barsTimer);
          window.clearInterval(rateTimer);
        });
        return { bars: bars, rate: rate, barEl: barEl };
      },
      template:
        '<div class="vp-wrap vp-anime">' +
        '  <div class="vp-anime-top"><span class="vp-panel-title">计划构成</span><span class="vp-anime-rate">{{ rate }}%</span></div>' +
        '  <div class="vp-bars" ref="barEl">' +
        '    <div class="vp-bar" v-for="(h, i) in bars" :key="i" :style="{ height: h + \'%\' }"></div>' +
        '  </div>' +
        '  <div class="vp-caption">animejs · stagger bars</div>' +
        '</div>',
    });
    app.mount(container);
    return { destroy: function () { app.unmount(); } };
  }

  /* ---------- v-wave：点击涟漪自动触发 ---------- */
  async function createWave(container, report, reduced) {
    var vue = await vueModule();
    var mod = await load("wave", URLS.wave);
    var VWave = mod.default || mod;
    var createApp = vue.createApp;
    var onMounted = vue.onMounted;
    var onUnmounted = vue.onUnmounted;

    var app = createApp({
      setup: function () {
        var tasks = [
          { name: "年度综合计划编制与发布", owner: "责任人 A" },
          { name: "数据标准贯标检查", owner: "责任人 B" },
          { name: "系统建设立项材料", owner: "责任人 C" },
        ];
        var timer = 0;
        var cursor = 0;
        function ripple() {
          var rows = container.querySelectorAll(".vp-wave-row");
          if (!rows.length) return;
          var row = rows[cursor % rows.length];
          cursor += 1;
          try {
            row.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
            row.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
            row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
          } catch (error) {
            /* 合成事件不可用时保持静态 */
          }
          report("v-wave:ripple-" + cursor);
        }
        onMounted(function () {
          report(reduced ? "v-wave:static" : "v-wave:init");
          if (reduced) return;
          timer = window.setInterval(ripple, 1500);
        });
        onUnmounted(function () {
          window.clearInterval(timer);
        });
        return { tasks: tasks };
      },
      template:
        '<div class="vp-wrap vp-wave">' +
        '  <div class="vp-list">' +
        '    <div class="vp-row vp-wave-row" v-for="(t, i) in tasks" :key="i" v-wave>' +
        '      <span class="vp-row-main">{{ t.name }}</span>' +
        '      <span class="vp-chip">{{ t.owner }}</span>' +
        '    </div>' +
        '  </div>' +
        '  <div class="vp-caption">v-wave · click ripple</div>' +
        '</div>',
    });
    if (VWave) app.use(VWave);
    app.mount(container);
    return { destroy: function () { app.unmount(); } };
  }

  var factories = {
    "vue-motion-v": createMotionV,
    "vue-vueuse-motion": createVueuseMotion,
    "vue-formkit-auto-animate": createAutoAnimate,
    "vue-animejs": createAnime,
    "vue-v-wave": createWave,
  };

  function has(id) {
    return Object.prototype.hasOwnProperty.call(factories, id);
  }

  function mount(id, container) {
    var factory = factories[id];
    if (!factory) return function () {};
    var destroyed = false;
    var instance = null;
    container.dataset.previewMounted = "1";
    var report = makeReport(container);
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    factory(container, report, reduced)
      .then(function (result) {
        if (destroyed) {
          try { result.destroy(); } catch (error) { /* ignore */ }
          return;
        }
        instance = result;
      })
      .catch(function () {
        if (destroyed) return;
        container.textContent = "预览加载失败";
        container.dataset.previewError = "1";
      });
    return function () {
      destroyed = true;
      if (instance) {
        try { instance.destroy(); } catch (error) { /* ignore */ }
        instance = null;
      }
    };
  }

  window.__VUE_PREVIEWS = { has: has, mount: mount };
})();

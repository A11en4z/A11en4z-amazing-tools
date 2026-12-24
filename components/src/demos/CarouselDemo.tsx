import { Carousel } from "../components";

const slides = [
  {
    kicker: "01 / 发现",
    title: "先把问题看全",
    text: "从真实入口出发，记录用户要完成的每一步任务。",
    tone: "a",
  },
  {
    kicker: "02 / 结构",
    title: "让秩序自己说话",
    text: "层级、间距和对比度，决定第一眼能不能读懂。",
    tone: "b",
  },
  {
    kicker: "03 / 反馈",
    title: "每个动作都有回应",
    text: "加载、空数据、错误和成功状态，都值得认真设计。",
    tone: "c",
  },
  {
    kicker: "04 / 可达",
    title: "键盘也能走得通",
    text: "焦点可见，标签明确，动效可以随时停下来。",
    tone: "d",
  },
  {
    kicker: "05 / 交付",
    title: "用实据收尾",
    text: "在真实设备上走一遍关键流程，再写下交付说明。",
    tone: "e",
  },
];

export function CarouselDemo() {
  return (
    <div className="demo-carousel">
      <Carousel
        label="设计流程"
        slides={slides.map((slide) => (
          <article key={slide.kicker} className={`carousel-slide carousel-slide--${slide.tone}`}>
            <span className="carousel-slide-kicker">{slide.kicker}</span>
            <h3>{slide.title}</h3>
            <p>{slide.text}</p>
          </article>
        ))}
      />
      <p className="demo-caption demo-caption--center">拖拽卡片，或点击箭头和圆点切换</p>
    </div>
  );
}

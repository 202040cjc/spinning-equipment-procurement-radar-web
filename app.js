const records = [
  { title:"山东某纺织集团环锭细纱机采购项目", region:"山东", type:"招标", equipment:"细纱", date:"2026-11-29", amount:"预算约 280 万元", detail:"采购环锭细纱机 6 台套，包含安装调试、验收及售后服务。" },
  { title:"河南地区智能并条与粗纱成套设备采购意向", region:"河南", type:"采购意向", equipment:"并条", date:"2026-11-27", amount:"金额待公开", detail:"拟采购并条机、粗纱机及除尘配套设备，项目尚未正式发标。" },
  { title:"江苏某纺织厂梳棉生产线中标公告", region:"江苏", type:"中标", equipment:"梳棉", date:"2026-11-25", amount:"中标金额 156 万元", detail:"梳棉生产线及辅助设备中标，重点核验机型数量、产能和售后条款。" },
  { title:"浙江新建纺纱项目络筒设备招标", region:"浙江", type:"招标", equipment:"络筒", date:"2026-11-22", amount:"预算约 420 万元", detail:"采购自动络筒设备及配套物流改造，要求兼容现有纱线规格。" },
  { title:"安徽纺织园区清梳联成套生产线采购意向", region:"安徽", type:"采购意向", equipment:"成套生产线", date:"2026-11-20", amount:"金额待公开", detail:"规划清梳联成套生产线，包括清棉、梳棉、除尘和自动化配套。" },
  { title:"河北纺织企业清棉设备维保备件中标公告", region:"河北", type:"中标", equipment:"清棉", date:"2026-11-18", amount:"中标金额 68 万元", detail:"清棉机专件、辅机及维保备件采购项目已完成中标公示。" }
];

const $ = (id) => document.getElementById(id);

function render(items) {
  $("results").innerHTML = items.length ? items.map((item) => `
    <article class="card">
      <div class="card-head">
        <h2>${item.title}</h2>
        <span class="tag">${item.type}</span>
      </div>
      <div class="meta">
        <span>${item.region}</span><span>${item.equipment}</span>
        <span>${item.date}</span><span>${item.amount}</span>
      </div>
      <p>${item.detail}</p>
    </article>
  `).join("") : '<div class="empty">没有找到符合条件的项目</div>';

  $("totalCount").textContent = items.length;
  $("tenderCount").textContent = items.filter(x => x.type === "招标").length;
  $("intentCount").textContent = items.filter(x => x.type === "采购意向").length;
  $("awardCount").textContent = items.filter(x => x.type === "中标").length;
}

function search() {
  const keyword = $("keyword").value.trim().toLowerCase();
  const region = $("region").value;
  const type = $("type").value;
  const equipment = $("equipment").value;

  render(records.filter((item) => {
    const text = `${item.title} ${item.region} ${item.equipment} ${item.detail}`.toLowerCase();
    return (!keyword || text.includes(keyword)) &&
      (!region || item.region === region) &&
      (!type || item.type === type) &&
      (!equipment || item.equipment === equipment);
  }));
}

$("searchButton").addEventListener("click", search);
$("keyword").addEventListener("keydown", (event) => { if (event.key === "Enter") search(); });
$("region").addEventListener("change", search);
$("type").addEventListener("change", search);
$("equipment").addEventListener("change", search);
render(records);

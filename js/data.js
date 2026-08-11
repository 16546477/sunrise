/**
 * 页面数据配置
 * 对应小米官网的 data/*.json 数据文件
 * 这里合并到 JS 中以避免本地文件 CORS 问题
 */

// Banner 轮播图数据
var bannerData = [
    { id: 1001, img: "./images/002.png", title: "日上集团 - 汽车车轮" },
    { id: 1002, img: "./images/004.png", title: "日上集团 - 钢结构工程" },
    { id: 1003, img: "./images/011.png", title: "日上集团 - 锻造铝合金轮毂" },
    { id: 1004, img: "./images/008.jpg", title: "日上集团 - 智能制造" },
    { id: 1005, img: "./images/018.jpg", title: "日上集团 - 全球布局" }
];

// 侧边栏导航数据
var navData = [
    {
        id: 1001,
        title: "汽车车轮",
        list: [
            { name: "型钢钢轮", img: "./images/016.jpg" },
            { name: "无内胎钢轮", img: "./images/017.png" },
            { name: "锻造铝合金轮毂", img: "./images/010.jpg" },
            { name: "5°DC系列", img: "./images/013.jpg" },
            { name: "FB系列钢轮", img: "./images/014.jpg" }
        ]
    },
    {
        id: 1002,
        title: "钢结构",
        list: [
            { name: "建筑钢结构", img: "./images/034.jpg" },
            { name: "设备钢结构", img: "./images/035.jpg" },
            { name: "桥梁钢结构", img: "./images/036.jpg" },
            { name: "海外工程", img: "./images/022.jpg" }
        ]
    },
    { id: 1003, title: "锻造铝轮", list: [] },
    { id: 1004, title: "车轮配件", list: [] },
    { id: 1005, title: "技术支持", list: [] },
    { id: 1006, title: "质量认证", list: [] },
    { id: 1007, title: "工程案例", list: [] },
    { id: 1008, title: "投资者关系", list: [] },
    { id: 1009, title: "集团荣誉", list: [] },
    { id: 1010, title: "联系我们", list: [] }
];

// 主导航数据
var navListData = [
    {
        name: "汽车车轮",
        list: [
            { title: "型钢钢轮", desc: "轻量化设计｜高强度", img: "./images/003.jpg" },
            { title: "无内胎钢轮", desc: "15°DC系列｜国际认证", img: "./images/005.jpg" },
            { title: "锻造铝合金轮毂", desc: "轻量化｜高强度｜美观", img: "./images/012.jpg" },
            { title: "车轮产品系列", desc: "年产1400万套", img: "./images/013.jpg" },
            { title: "车轮技术研发", desc: "IATF16949认证", img: "./images/014.jpg" },
            { title: "全球市场", desc: "出口150+国家", img: "./images/015.jpg" }
        ]
    },
    {
        name: "钢结构",
        list: [
            { title: "建筑钢结构", desc: "高层｜大跨度建筑", img: "./images/030.jpg" },
            { title: "设备钢结构", desc: "工业设备支撑", img: "./images/031.jpg" },
            { title: "桥梁钢结构", desc: "钢箱梁｜钢桁梁", img: "./images/032.jpg" },
            { title: "工程案例", desc: "国内外重点项目", img: "./images/033.jpg" }
        ]
    },
    { name: "锻造铝轮", list: [] },
    { name: "关于日上", list: [] },
    { name: "投资者关系", list: [] },
    { name: "新闻中心", list: [] },
    { name: "加入我们", list: [] }
];

// 快速通道数据
var channelData = [
    { title: "产品查询", img: "./images/023.jpg" },
    { title: "质量认证", img: "./images/024.jpg" },
    { title: "全球布局", img: "./images/025.jpg" },
    { title: "研发创新", img: "./images/026.jpg" },
    { title: "智能制造", img: "./images/027.jpg" },
    { title: "售后服务", img: "./images/028.jpg" }
];

// 产品数据 - 汽车车轮
var wheelData = {
    cover: "./images/018.jpg",
    list: [
        { title: "型钢钢轮", desc: "高承载｜长寿命｜适用于商用车", img: "./images/003.jpg" },
        { title: "无内胎钢轮", desc: "15°DC系列｜轻量化设计", img: "./images/005.jpg" },
        { title: "锻造铝合金轮毂", desc: "高强度｜轻量化｜美观耐用", img: "./images/012.jpg" },
        { title: "5°DC系列钢轮", desc: "多规格｜适配广泛车型", img: "./images/013.jpg" },
        { title: "FB系列钢轮", desc: "高强度设计｜安全可靠", img: "./images/014.jpg" },
        { title: "WDC系列钢轮", desc: "宽轮辋设计｜提升稳定性", img: "./images/015.jpg" },
        { title: "SDC系列钢轮", desc: "半深槽设计｜经济实用", img: "./images/016.jpg" },
        { title: "定制化车轮解决方案", desc: "专业团队｜按需定制", img: "./images/017.png" }
    ]
};

// 产品数据 - 钢结构
var steelData = {
    covers: [
        { img: "./images/030.jpg", title: "建筑钢结构" },
        { img: "./images/031.jpg", title: "设备钢结构" }
    ],
    list: [
        { title: "桥梁钢结构", desc: "钢箱梁｜钢桁梁｜大跨度桥梁", img: "./images/032.jpg" },
        { title: "高层建筑钢结构", desc: "超高层｜商业综合体｜写字楼", img: "./images/033.jpg" },
        { title: "工业厂房钢结构", desc: "大跨度｜重型厂房设计", img: "./images/034.jpg" },
        { title: "设备钢结构", desc: "工业设备支撑｜重型框架", img: "./images/035.jpg" },
        { title: "空间结构工程", desc: "网架｜网壳｜膜结构", img: "./images/036.jpg" },
        { title: "海外工程项目", desc: "国际化团队｜全球交付", img: "./images/022.jpg" },
        { title: "钢结构设计服务", desc: "BIM技术｜全过程设计", img: "./images/021.jpg" }
    ]
};

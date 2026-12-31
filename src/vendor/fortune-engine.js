var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// ../san-shang-lab/lib/fortune/meta.js
var require_meta = __commonJS({
  "../san-shang-lab/lib/fortune/meta.js"(exports, module) {
    var FORTUNE_SECTION = {
      key: "fortune",
      name: "\u5360\u535C\u4E0E\u672F\u6570",
      sub: "\u6309\u7C7B\u522B\u9009\u62E9\u5360\u95EE\u4E8B\u9879"
    };
    var GROUPS = {
      life: {
        key: "life",
        name: "\u4EBA\u751F\u4E3B\u9898",
        sub: "\u5A5A\u604B \xB7 \u4E8B\u4E1A \xB7 \u8D22\u8FD0"
      },
      relation: {
        key: "relation",
        name: "\u4EBA\u9645\u4E0E\u5173\u7CFB",
        sub: "\u5408\u5A5A \xB7 \u8D35\u7F18 \xB7 \u5408\u4F19 \xB7 \u5B50\u5973"
      },
      matter: {
        key: "matter",
        name: "\u65E5\u5E38\u95EE\u4E8B",
        sub: "\u5BFB\u7269 \xB7 \u51FA\u884C \xB7 \u5B66\u4E1A \xB7 \u62E9\u65E5"
      },
      phase: {
        key: "phase",
        name: "\u8282\u5F8B\u4E0E\u6D41\u5E74",
        sub: "\u6D41\u5E74 \xB7 \u5927\u8FD0"
      },
      form: {
        key: "form",
        name: "\u76F8\u672F\u4E0E\u5C45\u5BB6",
        sub: "\u624B\u76F8 \xB7 \u9633\u5B85"
      },
      farm: {
        key: "farm",
        name: "\u519C\u4E8B\u4E0E\u65F6\u8282",
        sub: "\u8282\u6C14 \xB7 \u6536\u6210"
      },
      play: {
        key: "play",
        name: "\u7384\u5B66\u73A9\u6CD5",
        sub: "\u89E3\u68A6 \xB7 \u6D4B\u5B57 \xB7 \u7B7E\u5366 \xB7 \u5854\u7F57"
      },
      classic: {
        key: "classic",
        name: "\u4F20\u7EDF\u672F\u6570",
        sub: "\u516B\u5B57 \xB7 \u5366\u8C61 \xB7 \u59D3\u540D \xB7 \u661F\u76D8"
      }
    };
    var GROUP_ORDER = ["life", "relation", "matter", "phase", "form", "farm", "play", "classic"];
    var BOUNDARY_DEFAULT = "\u4F20\u7EDF\u6587\u5316\u89C6\u89D2\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002";
    var ITEMS = [
      /* ---------- 人生主题 ---------- */
      {
        id: "marriage",
        group: "life",
        name: "\u59FB\u7F18",
        en: "Marriage & Love",
        code: "MARRIAGE",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B \xB7 \u51FA\u751F\u5730",
        intro: "\u4ECE\u547D\u7406\u7ED3\u6784\u770B\u5A5A\u604B\u503E\u5411\u4E0E\u76F8\u5904\u5173\u6CE8\u70B9\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u592B\u59BB\u661F\u4E0E\u65E5\u652F",
        boundary: "\u4F20\u7EDF\u547D\u7406\u7684\u6587\u5316\u89E3\u8BFB\uFF0C\u4E0D\u6784\u6210\u5A5A\u604B\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/life/life"
      },
      {
        id: "career",
        group: "life",
        name: "\u4E8B\u4E1A",
        en: "Career & Vocation",
        code: "CAREER",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B \xB7 \u51FA\u751F\u5730",
        intro: "\u4ECE\u547D\u7406\u7ED3\u6784\u770B\u804C\u80FD\u503E\u5411\u4E0E\u53D1\u5C55\u8282\u594F\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u5B98\u6740\u4E0E\u5370\u661F",
        boundary: "\u4F20\u7EDF\u547D\u7406\u7684\u6587\u5316\u89E3\u8BFB\uFF0C\u4E0D\u6784\u6210\u804C\u4E1A\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/life/life"
      },
      {
        id: "wealth",
        group: "life",
        name: "\u8D22\u8FD0",
        en: "Wealth & Resources",
        code: "WEALTH",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B \xB7 \u51FA\u751F\u5730",
        intro: "\u4ECE\u547D\u7406\u7ED3\u6784\u770B\u8D44\u6E90\u53D6\u5411\u4E0E\u7528\u8D22\u65B9\u5F0F\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u8D22\u661F",
        boundary: "\u4F20\u7EDF\u547D\u7406\u7684\u6587\u5316\u89E3\u8BFB\uFF0C\u4E0D\u6784\u6210\u4EFB\u4F55\u6295\u8D44\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/life/life"
      },
      /* ---------- 人际与关系 ---------- */
      {
        id: "compat",
        group: "relation",
        name: "\u5408\u5A5A",
        en: "Relationship Match",
        code: "COMPAT",
        tag: "\u53CC\u65B9\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u53CC\u65B9\u51FA\u751F\u5E74\u6708\u65E5 \xB7 \u6027\u522B",
        intro: "\u5BF9\u6BD4\u4E24\u4EBA\u7684\u4E94\u884C\u7ED3\u6784\u4E0E\u76F8\u5904\u6A21\u5F0F\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u4E94\u884C\u4E92\u8865\u4E0E\u65E5\u652F\u5173\u7CFB",
        boundary: "\u4F20\u7EDF\u5408\u5A5A\u8BF4\u6CD5\u7684\u6587\u5316\u5BF9\u6BD4\uFF0C\u4E0D\u6784\u6210\u5A5A\u914D\u5224\u65AD\u3002",
        route: "/packages/fortune/relation/relation"
      },
      {
        id: "helper",
        group: "relation",
        name: "\u8D35\u4EBA\u4E0E\u5C0F\u4EBA",
        en: "Benefactors & Friction",
        code: "HELPER",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B",
        intro: "\u4ECE\u5341\u795E\u7ED3\u6784\u770B\u4EBA\u9645\u4E2D\u7684\u52A9\u529B\u4E0E\u6469\u64E6\u6765\u6E90\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u5370\u6BD4\u4E0E\u5B98\u6740",
        boundary: "\u4F20\u7EDF\u547D\u7406\u7684\u6587\u5316\u89E3\u8BFB\uFF0C\u4E0D\u6784\u6210\u4EBA\u7269\u8BC4\u4EF7\u3002",
        route: "/packages/fortune/relation/relation"
      },
      {
        id: "teamwork",
        group: "relation",
        name: "\u5408\u4F19",
        en: "Partnership",
        code: "TEAMWORK",
        tag: "\u53CC\u65B9\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u53CC\u65B9\u51FA\u751F\u5E74\u6708\u65E5\uFF08\u53EF\u9009\u8865\u5145\u65F6\uFF09",
        intro: "\u770B\u5408\u4F5C\u4E2D\u7684\u5206\u5DE5\u503E\u5411\u4E0E\u53EF\u80FD\u7684\u6469\u64E6\u70B9\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u7ED3\u6784\u4E0E\u4E94\u884C\u5BF9\u6BD4",
        boundary: "\u4F20\u7EDF\u5408\u76D8\u8BF4\u6CD5\u7684\u6587\u5316\u5BF9\u6BD4\uFF0C\u4E0D\u6784\u6210\u5408\u4F5C\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/relation/relation"
      },
      {
        id: "children",
        group: "relation",
        name: "\u5B50\u5973",
        en: "Parent-Child Bond",
        code: "CHILDREN",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B",
        intro: "\u4ECE\u547D\u7406\u7ED3\u6784\u770B\u4E0E\u5B50\u8F88\u76F8\u5904\u7684\u5173\u6CE8\u70B9\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u5B50\u5973\u661F",
        boundary: "\u4F20\u7EDF\u547D\u7406\u7684\u6587\u5316\u89E3\u8BFB\uFF0C\u4E0D\u6784\u6210\u4EFB\u4F55\u751F\u80B2\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/relation/relation"
      },
      /* ---------- 日常问事 ---------- */
      {
        id: "lost",
        group: "matter",
        name: "\u5BFB\u7269",
        en: "Lost & Found",
        code: "LOST",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u6240\u5BFB\u4F55\u7269 \xB7 \u8D77\u5366\u65F6\u95F4",
        intro: "\u6309\u5366\u8C61\u63D0\u793A\u53EF\u80FD\u7684\u65B9\u4F4D\u4E0E\u7EBF\u7D22\u3002",
        computedBy: "\u6885\u82B1\u6613\u6570 \xB7 \u5366\u6570\u65B9\u4F4D",
        boundary: "\u5366\u8C61\u65B9\u4F4D\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/matter/matter?id=lost"
      },
      {
        id: "travel",
        group: "matter",
        name: "\u51FA\u884C",
        en: "Travel",
        code: "TRAVEL",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u51FA\u884C\u65F6\u95F4\u4E0E\u65B9\u5411 \xB7 \u8D77\u5366\u65F6\u95F4",
        intro: "\u6309\u5366\u8C61\u770B\u884C\u7A0B\u4E2D\u9700\u8981\u6CE8\u610F\u7684\u65B9\u9762\u3002",
        computedBy: "\u6885\u82B1\u6613\u6570 \xB7 \u4F53\u7528\u5173\u7CFB",
        boundary: "\u5366\u8C61\u89E3\u8BFB\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\uFF0C\u4E0D\u6784\u6210\u5B89\u5168\u6216\u884C\u7A0B\u5224\u65AD\u3002",
        route: "/packages/fortune/matter/matter?id=travel"
      },
      {
        id: "exam",
        group: "matter",
        name: "\u8003\u8BD5\u5347\u5B66",
        en: "Exams & Study",
        code: "EXAM",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u6240\u95EE\u4E8B\u9879 \xB7 \u8D77\u5366\u65F6\u95F4",
        intro: "\u6309\u5366\u8C61\u770B\u5E94\u8BD5\u72B6\u6001\u4E0E\u5FC3\u6001\u8C03\u6574\u65B9\u5411\u3002",
        computedBy: "\u6885\u82B1\u6613\u6570 \xB7 \u4F53\u7528\u5173\u7CFB",
        boundary: "\u5366\u8C61\u89E3\u8BFB\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\uFF0C\u4E0D\u6784\u6210\u5B66\u4E1A\u5224\u65AD\u3002",
        route: "/packages/fortune/matter/matter?id=exam"
      },
      {
        id: "job",
        group: "matter",
        name: "\u6C42\u804C\u9762\u8BD5",
        en: "Job Hunting",
        code: "JOB",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u6240\u95EE\u4E8B\u9879 \xB7 \u8D77\u5366\u65F6\u95F4",
        intro: "\u6309\u5366\u8C61\u770B\u673A\u4F1A\u8282\u594F\u4E0E\u8868\u8FBE\u4FA7\u91CD\u3002",
        computedBy: "\u6885\u82B1\u6613\u6570 \xB7 \u4F53\u7528\u5173\u7CFB",
        boundary: "\u5366\u8C61\u89E3\u8BFB\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\uFF0C\u4E0D\u6784\u6210\u6C42\u804C\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/matter/matter?id=job"
      },
      {
        id: "dispute",
        group: "matter",
        name: "\u5B98\u53F8\u53E3\u820C",
        en: "Disputes",
        code: "DISPUTE",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u4E8B\u7531\u7B80\u8FF0 \xB7 \u8D77\u5366\u65F6\u95F4",
        intro: "\u6309\u5366\u8C61\u770B\u7EA0\u7EB7\u4E2D\u7684\u7ACB\u573A\u4E0E\u5316\u89E3\u65B9\u5411\u3002",
        computedBy: "\u6885\u82B1\u6613\u6570 \xB7 \u4F53\u7528\u5173\u7CFB",
        boundary: "\u5366\u8C61\u89E3\u8BFB\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\uFF0C\u4E0D\u6784\u6210\u6CD5\u5F8B\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/matter/matter?id=dispute"
      },
      {
        id: "seek",
        group: "matter",
        name: "\u5BFB\u4EBA",
        en: "Missing Person",
        code: "SEEK",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u8D70\u5931\u65F6\u95F4\u4E0E\u65B9\u5411 \xB7 \u8D77\u5366\u65F6\u95F4",
        intro: "\u6309\u5366\u8C61\u63D0\u793A\u53EF\u80FD\u7684\u65B9\u4F4D\u3002",
        computedBy: "\u6885\u82B1\u6613\u6570 \xB7 \u5366\u6570\u65B9\u4F4D",
        boundary: "\u5366\u8C61\u65B9\u4F4D\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\uFF1B\u5BFB\u4EBA\u8BF7\u7B2C\u4E00\u65F6\u95F4\u62A5\u8B66\u3002",
        route: "/packages/fortune/matter/matter?id=seek"
      },
      {
        id: "datepick",
        group: "matter",
        name: "\u62E9\u65E5",
        en: "Auspicious Dates",
        code: "DATEPICK",
        tag: "\u4E8B\u9879\u4E0E\u65E5\u671F",
        status: "ready",
        need: "\u6240\u529E\u4E8B\u9879 \xB7 \u53EF\u9009\u65E5\u671F\u8303\u56F4",
        intro: "\u5728\u7ED9\u5B9A\u65E5\u671F\u8303\u56F4\u5185\u6309\u4F20\u7EDF\u5B9C\u5FCC\u7ED9\u51FA\u53C2\u8003\u3002",
        computedBy: "\u901A\u4E66\u5B9C\u5FCC \xB7 \u5341\u4E8C\u5EFA\u9664",
        boundary: "\u4F20\u7EDF\u62E9\u65E5\u5C5E\u6C11\u4FD7\u6587\u5316\uFF0C\u4E0D\u6784\u6210\u65E5\u671F\u51B3\u7B56\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/matter/matter?id=datepick"
      },
      /* ---------- 节律与流年 ---------- */
      {
        id: "dayun",
        group: "phase",
        name: "\u5927\u8FD0\u6D41\u5E74",
        en: "Luck Cycles",
        code: "DAYUN",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B",
        intro: "\u5728\u56DB\u67F1\u57FA\u7840\u4E0A\u770B\u4EBA\u751F\u9636\u6BB5\u7684\u8282\u5F8B\u53D8\u5316\u3002",
        computedBy: "\u516B\u5B57 \xB7 \u5927\u8FD0\u4E0E\u6D41\u5E74",
        boundary: "\u4F20\u7EDF\u547D\u7406\u7684\u6587\u5316\u89E3\u8BFB\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/dayun/dayun"
      },
      /* ---------- 相术与居家 ---------- */
      {
        id: "palm",
        group: "form",
        name: "\u770B\u624B\u76F8",
        en: "Palm Reading",
        code: "PALM",
        tag: "\u624B\u638C\u7167\u7247",
        status: "ready",
        need: "\u53CC\u624B\u638C\u5FC3\u7167\u7247\uFF08\u81EA\u7136\u5149\u3001\u644A\u5E73\u3001\u542B\u624B\u8155\uFF09",
        intro: "\u6309\u638C\u7EB9\u4E3B\u7EBF\u4E0E\u638C\u578B\u4F5C\u6587\u5316\u89E3\u8BFB\u3002",
        computedBy: "\u624B\u76F8\u672F \xB7 \u4E09\u5927\u4E3B\u7EBF\u4E0E\u638C\u4E18",
        boundary: "\u624B\u76F8\u5C5E\u6C11\u4FD7\u6587\u5316\u89E3\u8BFB\uFF0C\u4EC5\u4F9B\u5A31\u4E50\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4EFB\u4F55\u8BC4\u4EF7\u3002",
        route: "/packages/fortune/face/face?id=palm"
      },
      {
        id: "home",
        group: "form",
        name: "\u770B\u9633\u5B85",
        en: "Home Layout",
        code: "HOME",
        tag: "\u6237\u578B\u56FE",
        status: "ready",
        need: "\u6237\u578B\u56FE \xB7 \u623F\u5C4B\u671D\u5411",
        intro: "\u6309\u6237\u578B\u683C\u5C40\u4E0E\u671D\u5411\u4F5C\u4F20\u7EDF\u5C45\u4F4F\u6587\u5316\u89E3\u8BFB\u3002",
        computedBy: "\u516B\u5B85 \xB7 \u4E5D\u5BAB\u65B9\u4F4D",
        boundary: "\u98CE\u6C34\u5C5E\u6C11\u4FD7\u6587\u5316\u89E3\u8BFB\uFF0C\u4EC5\u4F9B\u5A31\u4E50\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u5C45\u4F4F\u51B3\u7B56\u5EFA\u8BAE\u3002",
        route: "/packages/fortune/face/face?id=home"
      },
      /* ---------- 农事与时节 ---------- */
      {
        id: "solar",
        group: "farm",
        name: "\u8282\u6C14\u519C\u4E8B",
        en: "Solar Terms",
        code: "SOLAR",
        tag: "\u8282\u6C14",
        status: "ready",
        need: "\u5F53\u524D\u8282\u6C14\uFF08\u81EA\u52A8\uFF09",
        intro: "\u6309\u4E8C\u5341\u56DB\u8282\u6C14\u5BF9\u7167\u519C\u4E8B\u4E0E\u7269\u5019\u3002",
        computedBy: "\u8282\u6C14\u8868 \xB7 \u7269\u5019\u8BB0\u8F7D",
        boundary: "\u8282\u6C14\u519C\u4E8B\u5C5E\u4F20\u7EDF\u6587\u5316\u8BB0\u8F7D\uFF0C\u5404\u5730\u6C14\u5019\u5DEE\u5F02\u8F83\u5927\u3002",
        route: "/packages/fortune/farm/farm?id=solar"
      },
      {
        id: "harvest",
        group: "farm",
        name: "\u6536\u6210\u53C2\u8003",
        en: "Harvest Guide",
        code: "HARVEST",
        tag: "\u8282\u6C14",
        status: "ready",
        need: "\u5730\u533A \xB7 \u4F5C\u7269 \xB7 \u5F53\u524D\u8282\u6C14",
        intro: "\u6309\u8282\u6C14\u4E0E\u5730\u57DF\u5BF9\u7167\u4F20\u7EDF\u519C\u8C1A\u3002",
        computedBy: "\u8282\u6C14\u8868 \xB7 \u519C\u8C1A",
        boundary: "\u4F20\u7EDF\u519C\u8C1A\u7684\u5730\u57DF\u6027\u5F3A\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/farm/farm?id=harvest"
      },
      /* ---------- 玄学玩法 ---------- */
      {
        id: "dream",
        group: "play",
        name: "\u89E3\u68A6",
        en: "Dream Interpretation",
        code: "DREAM",
        tag: "\u68A6\u5883\u5185\u5BB9",
        status: "ready",
        need: "\u68A6\u5883\u63CF\u8FF0 \xB7 \u505A\u68A6\u65F6\u7684\u60C5\u7EEA",
        intro: "\u6309\u4F20\u7EDF\u8C61\u5F81\u4E0E\u5E38\u89C1\u5FC3\u7406\u89E3\u8BFB\u4F5C\u5BF9\u7167\u3002",
        computedBy: "\u4F20\u7EDF\u68A6\u8C61 \xB7 \u8C61\u5F81\u6587\u5316",
        boundary: "\u89E3\u68A6\u5C5E\u6C11\u4FD7\u4E0E\u8C61\u5F81\u6587\u5316\uFF0C\u4E0D\u6784\u6210\u5FC3\u7406\u8BCA\u65AD\u3002",
        route: "/packages/fortune/play/play?id=dream"
      },
      {
        id: "glyph",
        group: "play",
        name: "\u6D4B\u5B57",
        en: "Character Reading",
        code: "GLYPH",
        tag: "\u4E00\u4E2A\u5B57",
        status: "ready",
        need: "\u4E00\u4E2A\u5B57 \xB7 \u6240\u95EE\u4E4B\u4E8B",
        intro: "\u6309\u5B57\u5F62\u62C6\u89E3\u4E0E\u4E94\u884C\u5BF9\u5E94\u4F5C\u6587\u5316\u89E3\u8BFB\u3002",
        computedBy: "\u6D4B\u5B57\u672F \xB7 \u62C6\u5B57\u4E0E\u7B14\u753B",
        boundary: "\u6D4B\u5B57\u5C5E\u4F20\u7EDF\u6587\u5B57\u6E38\u620F\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/play/play?id=glyph"
      },
      {
        id: "lot",
        group: "play",
        name: "\u6C42\u7B7E",
        en: "Fortune Sticks",
        code: "LOT",
        tag: "\u7B7E\u53F7",
        status: "ready",
        need: "\u7B7E\u53F7 \xB7 \u6240\u6C42\u4E8B\u9879",
        intro: "\u6309\u7B7E\u8BD7\u4F53\u7CFB\u4F5C\u6587\u5316\u89E3\u8BFB\u3002",
        computedBy: "\u89C2\u97F3\u7B7E \xB7 \u767E\u7B7E\u4F53\u7CFB",
        boundary: "\u7B7E\u8BD7\u5C5E\u6C11\u4FD7\u6587\u5316\u89E3\u8BFB\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/play/play?id=lot"
      },
      {
        id: "jiaobei",
        group: "play",
        name: "\u63B7\u7B4A",
        en: "Moon Blocks",
        code: "JIAOBEI",
        tag: "\u4E09\u63B7\u7ED3\u679C",
        status: "ready",
        need: "\u6240\u95EE\u4E8B\u9879 \xB7 \u4E09\u6B21\u63B7\u676F\u7ED3\u679C",
        intro: "\u6309\u63B7\u676F\u7ED3\u679C\u4F5C\u4F20\u7EDF\u89E3\u8BFB\u3002",
        computedBy: "\u5BAB\u5E99\u63B7\u7B4A \xB7 \u5723\u7B4A\u7B11\u7B4A\u9634\u7B4A",
        boundary: "\u63B7\u7B4A\u5C5E\u6C11\u4FD7\u6587\u5316\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/play/play?id=jiaobei"
      },
      {
        id: "tarot",
        group: "play",
        name: "\u5854\u7F57",
        en: "Tarot",
        code: "TAROT",
        tag: "\u62BD\u724C",
        status: "ready",
        need: "\u6240\u95EE\u4E8B\u9879 \xB7 \u9009\u724C",
        intro: "\u4EE5\u724C\u9762\u8C61\u5F81\u4E0E\u724C\u9635\u4F5C\u6587\u5316\u89E3\u8BFB\u3002",
        computedBy: "\u5854\u7F57 \xB7 78 \u5F20\u724C",
        boundary: "\u5854\u7F57\u724C\u9762\u5C5E\u8C61\u5F81\u6587\u5316\u89E3\u8BFB\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/tarot/tarot"
      },
      /* ---------- 传统术数 ---------- */
      {
        id: "bazi",
        group: "classic",
        name: "\u516B\u5B57",
        en: "Bazi \xB7 Four Pillars",
        code: "BAZI",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B \xB7 \u51FA\u751F\u5730",
        intro: "\u6309\u51FA\u751F\u5E74\u6708\u65E5\u65F6\u6392\u56DB\u67F1\uFF0C\u770B\u4E94\u884C\u7ED3\u6784\u3002",
        computedBy: "\u56DB\u67F1 \xB7 \u4E94\u884C \xB7 \u5341\u795E",
        boundary: "\u4F20\u7EDF\u547D\u7406\u7684\u6587\u5316\u89E3\u8BFB\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/bazi/bazi"
      },
      {
        id: "hexagram",
        group: "classic",
        name: "\u516D\u5341\u56DB\u5366",
        en: "I Ching \xB7 64 Hexagrams",
        code: "HEXAGRAM",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u8D77\u5366\u65F6\u95F4\u6216\u6570\u5B57",
        intro: "\u4EE5\u516D\u5341\u56DB\u5366\u7684\u5366\u8C61\u4E0E\u723B\u8F9E\u4F5C\u6587\u5316\u89E3\u8BFB\u3002",
        computedBy: "\u516D\u5341\u56DB\u5366 \xB7 \u8C61\u8F9E",
        boundary: "\u5366\u8C61\u89E3\u8BFB\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\u89C6\u89D2\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/hexagram/hexagram"
      },
      {
        id: "name",
        group: "classic",
        name: "\u59D3\u540D\u5B66",
        en: "Name Study",
        code: "NAME",
        tag: "\u59D3\u540D",
        status: "ready",
        need: "\u59D3\u540D",
        intro: "\u4ECE\u7B14\u753B\u3001\u4E94\u683C\u4E0E\u4E09\u624D\u770B\u540D\u5B57\u7684\u6587\u5316\u542B\u4E49\u3002",
        computedBy: "\u4E94\u683C \xB7 \u4E09\u624D \xB7 \u5EB7\u7199\u7B14\u753B",
        boundary: "\u59D3\u540D\u5B66\u5C5E\u6C11\u4FD7\u6587\u5316\u8BF4\u6CD5\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/name/name"
      },
      {
        id: "zodiac",
        group: "classic",
        name: "\u661F\u5EA7",
        en: "Zodiac",
        code: "ZODIAC",
        tag: "\u51FA\u751F\u65E5\u671F",
        status: "ready",
        need: "\u51FA\u751F\u6708\u65E5",
        intro: "\u6309\u51FA\u751F\u6708\u65E5\u5BF9\u5E94\u7684\u5341\u4E8C\u661F\u5EA7\u770B\u6027\u683C\u503E\u5411\u3002",
        computedBy: "\u592A\u9633\u661F\u5EA7",
        boundary: "\u897F\u65B9\u5360\u661F\u6587\u5316\u89C6\u89D2\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/zodiac/zodiac"
      },
      {
        id: "natal",
        group: "classic",
        name: "\u661F\u76D8",
        en: "Natal Chart",
        code: "NATAL",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u65E5\u671F\u4E0E\u65F6\u95F4 \xB7 \u51FA\u751F\u5730",
        intro: "\u770B\u592A\u9633\u3001\u6708\u4EAE\u843D\u5EA7\u4E0E\u5143\u7D20\u5206\u5E03\u3002",
        computedBy: "\u592A\u9633 \xB7 \u6708\u4EAE \xB7 \u5143\u7D20",
        boundary: "\u7B80\u6613\u661F\u76D8\uFF0C\u4E0D\u542B\u5BAB\u4F4D\u4E0E\u76F8\u4F4D\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/natal/natal"
      },
      {
        id: "ziwei",
        group: "classic",
        name: "\u7D2B\u5FAE\u6597\u6570",
        en: "Zi Wei Dou Shu",
        code: "ZIWEI",
        tag: "\u51FA\u751F\u4FE1\u606F",
        status: "ready",
        need: "\u51FA\u751F\u5E74\u6708\u65E5\u65F6 \xB7 \u6027\u522B",
        intro: "\u6309\u5341\u4E8C\u5BAB\u661F\u66DC\u4F5C\u4F20\u7EDF\u547D\u7406\u7ED3\u6784\u89E3\u8BFB\u3002",
        computedBy: "\u7D2B\u5FAE\u6597\u6570 \xB7 \u5341\u4E8C\u5BAB",
        boundary: "\u4F20\u7EDF\u547D\u7406\u6587\u5316\u89C6\u89D2\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/ziwei/ziwei"
      },
      {
        id: "meihua",
        group: "classic",
        name: "\u6885\u82B1\u6613\u6570",
        en: "Plum Blossom Divination",
        code: "MEIHUA",
        tag: "\u8D77\u5366",
        status: "ready",
        need: "\u6240\u95EE\u4E8B\u9879 \xB7 \u8D77\u5366\u65F6\u95F4\u6216\u6570\u5B57",
        intro: "\u6309\u65F6\u95F4\u6216\u6570\u5B57\u8D77\u5366\uFF0C\u770B\u4F53\u7528\u5173\u7CFB\u3002",
        computedBy: "\u6885\u82B1\u6613\u6570 \xB7 \u4F53\u7528\u4E92\u53D8",
        boundary: "\u5366\u8C61\u89E3\u8BFB\u5C5E\u4F20\u7EDF\u6587\u5316\u8C61\u5F81\u89C6\u89D2\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/meihua/meihua"
      },
      {
        id: "xiaoliuren",
        group: "classic",
        name: "\u5C0F\u516D\u58EC",
        en: "Xiao Liu Ren",
        code: "XLR",
        tag: "\u8D77\u8BFE",
        status: "ready",
        need: "\u6240\u95EE\u4E8B\u9879 \xB7 \u5F53\u524D\u65F6\u95F4",
        intro: "\u6309\u638C\u8BC0\u516D\u795E\u4F5C\u4F20\u7EDF\u5FEB\u65AD\u89E3\u8BFB\u3002",
        computedBy: "\u5C0F\u516D\u58EC \xB7 \u516D\u795E\u638C\u8BC0",
        boundary: "\u6C11\u4FD7\u5360\u6CD5\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002",
        route: "/packages/fortune/xiaoliuren/xiaoliuren"
      }
    ];
    function listItems(group) {
      return ITEMS.filter(function(it) {
        return !group || it.group === group;
      });
    }
    function getItem(id) {
      return ITEMS.filter(function(it) {
        return it.id === id;
      })[0] || null;
    }
    function listGroups() {
      return GROUP_ORDER.map(function(key) {
        var group = GROUPS[key];
        return {
          key: group.key,
          name: group.name,
          sub: group.sub,
          items: listItems(key)
        };
      }).filter(function(g) {
        return g.items.length > 0;
      });
    }
    module.exports = {
      FORTUNE_SECTION,
      GROUPS,
      GROUP_ORDER,
      ITEMS,
      BOUNDARY_DEFAULT,
      listItems,
      listGroups,
      getItem
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/engine.js
var require_engine = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/engine.js"(exports, module) {
    var ZODIAC_SIGNS = [
      {
        key: "capricorn",
        name: "\u6469\u7FAF\u5EA7",
        cn: "\u6469\u7FAF",
        from: [12, 22],
        to: [1, 19],
        traits: [
          "\u91CD\u89C6\u79E9\u5E8F\u4E0E\u957F\u671F\u76EE\u6807\uFF0C\u505A\u4E8B\u4E60\u60EF\u5148\u8BA1\u5212\u518D\u884C\u52A8\u3002",
          "\u5BF9\u8D23\u4EFB\u770B\u5F97\u91CD\uFF0C\u7B54\u5E94\u7684\u4E8B\u901A\u5E38\u4F1A\u625B\u5230\u5E95\u3002",
          "\u8868\u8FBE\u504F\u514B\u5236\uFF0C\u719F\u6089\u4E4B\u540E\u624D\u4F1A\u9732\u51FA\u677E\u5F1B\u7684\u4E00\u9762\u3002",
          "\u538B\u529B\u5927\u65F6\u5BB9\u6613\u5BF9\u81EA\u5DF1\u8981\u6C42\u8FC7\u9AD8\uFF0C\u8BB0\u5F97\u7559\u70B9\u4F59\u5730\u3002"
        ]
      },
      {
        key: "aquarius",
        name: "\u6C34\u74F6\u5EA7",
        cn: "\u6C34\u74F6",
        from: [1, 20],
        to: [2, 18],
        traits: [
          "\u91CD\u89C6\u72EC\u7ACB\u4E0E\u65B0\u9C9C\u60F3\u6CD5\uFF0C\u4E0D\u592A\u559C\u6B22\u88AB\u5B89\u6392\u3002",
          "\u770B\u95EE\u9898\u4E60\u60EF\u8DF3\u51FA\u5E38\u89C4\uFF0C\u5E38\u80FD\u63D0\u51FA\u4E0D\u540C\u89D2\u5EA6\u3002",
          "\u670B\u53CB\u9762\u5E7F\uFF0C\u4F46\u771F\u6B63\u4EA4\u5FC3\u9700\u8981\u65F6\u95F4\u3002",
          "\u60C5\u7EEA\u4E0A\u504F\u7406\u6027\uFF0C\u5BB9\u6613\u5FFD\u7565\u8EAB\u8FB9\u4EBA\u7684\u611F\u53D7\u3002"
        ]
      },
      {
        key: "pisces",
        name: "\u53CC\u9C7C\u5EA7",
        cn: "\u53CC\u9C7C",
        from: [2, 19],
        to: [3, 20],
        traits: [
          "\u5171\u60C5\u529B\u5F3A\uFF0C\u5BB9\u6613\u611F\u53D7\u5230\u4ED6\u4EBA\u7684\u60C5\u7EEA\u3002",
          "\u60F3\u8C61\u529B\u4E30\u5BCC\uFF0C\u9002\u5408\u521B\u4F5C\u4E0E\u9700\u8981\u611F\u53D7\u529B\u7684\u65B9\u5411\u3002",
          "\u5FC3\u8F6F\uFF0C\u5BB9\u6613\u4E3A\u4E86\u7167\u987E\u522B\u4EBA\u59D4\u5C48\u81EA\u5DF1\u3002",
          "\u9047\u5230\u538B\u529B\u65F6\u503E\u5411\u56DE\u907F\uFF0C\u5148\u7ED9\u81EA\u5DF1\u7559\u51FA\u7F13\u51B2\u3002"
        ]
      },
      {
        key: "aries",
        name: "\u767D\u7F8A\u5EA7",
        cn: "\u767D\u7F8A",
        from: [3, 21],
        to: [4, 19],
        traits: [
          "\u884C\u52A8\u529B\u5F3A\uFF0C\u559C\u6B22\u76F4\u63A5\u8868\u8FBE\u4E0E\u5FEB\u901F\u63A8\u8FDB\u3002",
          "\u4E0D\u6015\u6311\u6218\uFF0C\u9047\u5230\u65B0\u4E8B\u613F\u610F\u7B2C\u4E00\u4E2A\u5C1D\u8BD5\u3002",
          "\u8010\u5FC3\u6709\u9650\uFF0C\u91CD\u590D\u7410\u788E\u7684\u4E8B\u5BB9\u6613\u5931\u53BB\u5174\u8DA3\u3002",
          "\u60C5\u7EEA\u6765\u5F97\u5FEB\u4E5F\u53BB\u5F97\u5FEB\uFF0C\u51B2\u7A81\u540E\u522B\u6025\u7740\u4E0B\u7ED3\u8BBA\u3002"
        ]
      },
      {
        key: "taurus",
        name: "\u91D1\u725B\u5EA7",
        cn: "\u91D1\u725B",
        from: [4, 20],
        to: [5, 20],
        traits: [
          "\u8282\u594F\u7A33\uFF0C\u91CD\u89C6\u786E\u5B9A\u611F\u548C\u5B9E\u9645\u6210\u679C\u3002",
          "\u5BF9\u751F\u6D3B\u54C1\u8D28\u6709\u8981\u6C42\uFF0C\u613F\u610F\u4E3A\u559C\u6B22\u7684\u4E1C\u897F\u6295\u5165\u3002",
          "\u4E0D\u592A\u559C\u6B22\u7A81\u7136\u6539\u53D8\uFF0C\u6362\u73AF\u5883\u9700\u8981\u9002\u5E94\u671F\u3002",
          "\u56FA\u6267\u65F6\u6709\u81EA\u5DF1\u7684\u9053\u7406\uFF0C\u4F46\u4E5F\u8981\u542C\u542C\u4E0D\u540C\u610F\u89C1\u3002"
        ]
      },
      {
        key: "gemini",
        name: "\u53CC\u5B50\u5EA7",
        cn: "\u53CC\u5B50",
        from: [5, 21],
        to: [6, 21],
        traits: [
          "\u597D\u5947\u5FC3\u5F3A\uFF0C\u4FE1\u606F\u5438\u6536\u5FEB\uFF0C\u8BDD\u9898\u5207\u6362\u4E5F\u5FEB\u3002",
          "\u8868\u8FBE\u7075\u6D3B\uFF0C\u9002\u5408\u6C9F\u901A\u3001\u5199\u4F5C\u4E0E\u9700\u8981\u5E94\u53D8\u7684\u65B9\u5411\u3002",
          "\u5174\u8DA3\u9762\u5E7F\uFF0C\u5BB9\u6613\u540C\u65F6\u5F00\u5F88\u591A\u5934\u3002",
          "\u4E13\u6CE8\u529B\u9700\u8981\u523B\u610F\u4FDD\u62A4\uFF0C\u91CD\u8981\u7684\u4E8B\u4E00\u6B21\u53EA\u505A\u4E00\u4EF6\u3002"
        ]
      },
      {
        key: "cancer",
        name: "\u5DE8\u87F9\u5EA7",
        cn: "\u5DE8\u87F9",
        from: [6, 22],
        to: [7, 22],
        traits: [
          "\u91CD\u89C6\u5173\u7CFB\u4E0E\u5B89\u5168\u611F\uFF0C\u5BF9\u719F\u4EBA\u5F88\u6709\u7167\u987E\u5FC3\u3002",
          "\u8BB0\u5FC6\u7EC6\uFF0C\u5BB9\u6613\u8BB0\u4F4F\u522B\u4EBA\u5FFD\u7565\u7684\u5C0F\u4E8B\u3002",
          "\u60C5\u7EEA\u654F\u611F\uFF0C\u522B\u4EBA\u4E00\u53E5\u65E0\u5FC3\u7684\u8BDD\u4E5F\u53EF\u80FD\u653E\u5728\u5FC3\u4E0A\u3002",
          "\u5B66\u4F1A\u628A\u611F\u53D7\u8BF4\u51FA\u6765\uFF0C\u6BD4\u72EC\u81EA\u6D88\u5316\u66F4\u6709\u6548\u3002"
        ]
      },
      {
        key: "leo",
        name: "\u72EE\u5B50\u5EA7",
        cn: "\u72EE\u5B50",
        from: [7, 23],
        to: [8, 22],
        traits: [
          "\u81EA\u4FE1\u3001\u6709\u8868\u73B0\u529B\uFF0C\u559C\u6B22\u628A\u4E8B\u505A\u5F97\u6F02\u4EAE\u3002",
          "\u5BF9\u8BA4\u53EF\u770B\u5F97\u91CD\uFF0C\u88AB\u80AF\u5B9A\u65F6\u52A8\u529B\u5341\u8DB3\u3002",
          "\u81EA\u5C0A\u5FC3\u5F3A\uFF0C\u4E0D\u5BB9\u6613\u5728\u4EBA\u524D\u793A\u5F31\u3002",
          "\u9886\u5BFC\u529B\u7528\u5728\u6210\u5C31\u56E2\u961F\u65F6\uFF0C\u6BD4\u5355\u6253\u72EC\u6597\u66F4\u6709\u529B\u91CF\u3002"
        ]
      },
      {
        key: "virgo",
        name: "\u5904\u5973\u5EA7",
        cn: "\u5904\u5973",
        from: [8, 23],
        to: [9, 22],
        traits: [
          "\u89C2\u5BDF\u7EC6\uFF0C\u91CD\u89C6\u6807\u51C6\u4E0E\u6761\u7406\u3002",
          "\u505A\u4E8B\u613F\u610F\u6253\u78E8\u7EC6\u8282\uFF0C\u9002\u5408\u9700\u8981\u8010\u5FC3\u7684\u65B9\u5411\u3002",
          "\u5BF9\u81EA\u5DF1\u8981\u6C42\u9AD8\uFF0C\u5BB9\u6613\u5148\u770B\u5230\u4E0D\u8DB3\u3002",
          "\u63D0\u9192\u81EA\u5DF1\u5B8C\u6210\u6BD4\u5B8C\u7F8E\u91CD\u8981\uFF0C\u522B\u88AB\u7EC6\u8282\u62D6\u4F4F\u3002"
        ]
      },
      {
        key: "libra",
        name: "\u5929\u79E4\u5EA7",
        cn: "\u5929\u79E4",
        from: [9, 23],
        to: [10, 23],
        traits: [
          "\u91CD\u89C6\u548C\u8C10\u4E0E\u516C\u5E73\uFF0C\u4E60\u60EF\u5148\u542C\u5404\u65B9\u610F\u89C1\u3002",
          "\u5BA1\u7F8E\u4E0E\u5206\u5BF8\u611F\u4E0D\u9519\uFF0C\u64C5\u957F\u534F\u8C03\u5173\u7CFB\u3002",
          "\u505A\u51B3\u5B9A\u65F6\u5BB9\u6613\u53CD\u590D\u6743\u8861\uFF0C\u6015\u8BA9\u4EBA\u5931\u671B\u3002",
          "\u8BE5\u8868\u6001\u65F6\u660E\u786E\u4E00\u70B9\uFF0C\u5173\u7CFB\u53CD\u800C\u66F4\u8F7B\u677E\u3002"
        ]
      },
      {
        key: "scorpio",
        name: "\u5929\u874E\u5EA7",
        cn: "\u5929\u874E",
        from: [10, 24],
        to: [11, 22],
        traits: [
          "\u611F\u53D7\u6DF1\uFF0C\u91CD\u89C6\u4FE1\u4EFB\u4E0E\u79C1\u5BC6\u8FB9\u754C\u3002",
          "\u770B\u4E8B\u60C5\u5BB9\u6613\u770B\u5230\u5E95\u5C42\u52A8\u673A\uFF0C\u5224\u65AD\u504F\u654F\u9510\u3002",
          "\u4E0D\u8F7B\u6613\u4EA4\u5E95\uFF0C\u4E00\u65E6\u8BA4\u5B9A\u4F1A\u5F88\u6295\u5165\u3002",
          "\u591A\u7591\u65F6\u5148\u6838\u5B9E\uFF0C\u522B\u8BA9\u731C\u6D4B\u6D88\u8017\u5173\u7CFB\u3002"
        ]
      },
      {
        key: "sagittarius",
        name: "\u5C04\u624B\u5EA7",
        cn: "\u5C04\u624B",
        from: [11, 23],
        to: [12, 21],
        traits: [
          "\u559C\u6B22\u63A2\u7D22\u4E0E\u8FDC\u65B9\uFF0C\u5BF9\u65B0\u9C9C\u7ECF\u9A8C\u4FDD\u6301\u70ED\u60C5\u3002",
          "\u4E50\u89C2\u76F4\u7387\uFF0C\u5E38\u80FD\u628A\u6C14\u6C1B\u5E26\u8D77\u6765\u3002",
          "\u4E0D\u559C\u6B22\u88AB\u7EC6\u788E\u89C4\u5219\u675F\u7F1A\uFF0C\u8010\u6027\u6709\u9650\u3002",
          "\u60F3\u6CD5\u591A\u65F6\u6311\u4E00\u4EF6\u843D\u5730\uFF0C\u6BD4\u540C\u65F6\u94FA\u5F00\u66F4\u6709\u6548\u3002"
        ]
      }
    ];
    var DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function isInt(value) {
      return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
    }
    function isLeapYear(year) {
      return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
    }
    function daysInMonth(year, month) {
      if (month === 2 && isLeapYear(year)) return 29;
      return DAYS[month - 1];
    }
    function isValidDate(year, month, day) {
      if (!isInt(year) || !isInt(month) || !isInt(day)) return false;
      if (year < 1900 || year > 2100) return false;
      if (month < 1 || month > 12) return false;
      if (day < 1 || day > daysInMonth(year, month)) return false;
      return true;
    }
    function getZodiac(month, day) {
      if (!isInt(month) || !isInt(day)) return null;
      if (month < 1 || month > 12) return null;
      if (day < 1 || day > daysInMonth(2e3, month)) return null;
      if (month === 12 && day >= 22 || month === 1 && day <= 19) {
        return ZODIAC_SIGNS[0];
      }
      for (var i = 1; i < ZODIAC_SIGNS.length; i += 1) {
        var sign = ZODIAC_SIGNS[i];
        if (month === sign.from[0] && day >= sign.from[1]) return sign;
        if (month === sign.to[0] && day <= sign.to[1]) return sign;
        if (month > sign.from[0] && month < sign.to[0]) return sign;
      }
      return null;
    }
    function computeZodiac(input) {
      if (!input || typeof input !== "object") return null;
      var year = Number(input.year);
      var month = Number(input.month);
      var day = Number(input.day);
      if (!isValidDate(year, month, day)) return null;
      var sign = getZodiac(month, day);
      if (!sign) return null;
      var dayOfYear = Math.floor(
        (Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 1)) / 864e5
      ) + 1;
      return {
        sign: {
          key: sign.key,
          name: sign.name,
          cn: sign.cn,
          from: sign.from.slice(),
          to: sign.to.slice(),
          traits: sign.traits.slice()
        },
        dayOfYear,
        sanity: {
          valid: true,
          year,
          month,
          day,
          leapYear: isLeapYear(year)
        }
      };
    }
    function formatRange(sign) {
      if (!sign || !sign.from || !sign.to) return "";
      return sign.from[0] + "/" + sign.from[1] + " - " + sign.to[0] + "/" + sign.to[1];
    }
    module.exports = {
      ZODIAC_SIGNS,
      getZodiac,
      computeZodiac,
      formatRange,
      isValidDate,
      isLeapYear
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/vendor/solarlunar.js
var require_solarlunar = __commonJS({
  "../san-shang-lab/packages/fortune/lib/vendor/solarlunar.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var lunarInfo = [
      19416,
      19168,
      42352,
      21717,
      53856,
      55632,
      91476,
      22176,
      39632,
      21970,
      //1900-1909
      19168,
      42422,
      42192,
      53840,
      119381,
      46400,
      54944,
      44450,
      38320,
      84343,
      //1910-1919
      18800,
      42160,
      46261,
      27216,
      27968,
      109396,
      11104,
      38256,
      21234,
      18800,
      //1920-1929
      25958,
      54432,
      59984,
      28309,
      23248,
      11104,
      100067,
      37600,
      116951,
      51536,
      //1930-1939
      54432,
      120998,
      46416,
      22176,
      107956,
      9680,
      37584,
      53938,
      43344,
      46423,
      //1940-1949
      27808,
      46416,
      86869,
      19872,
      42416,
      83315,
      21168,
      43432,
      59728,
      27296,
      //1950-1959
      44710,
      43856,
      19296,
      43748,
      42352,
      21088,
      62051,
      55632,
      23383,
      22176,
      //1960-1969
      38608,
      19925,
      19152,
      42192,
      54484,
      53840,
      54616,
      46400,
      46752,
      103846,
      //1970-1979
      38320,
      18864,
      43380,
      42160,
      45690,
      27216,
      27968,
      44870,
      43872,
      38256,
      //1980-1989
      19189,
      18800,
      25776,
      29859,
      59984,
      27480,
      23232,
      43872,
      38613,
      37600,
      //1990-1999
      51552,
      55636,
      54432,
      55888,
      30034,
      22176,
      43959,
      9680,
      37584,
      51893,
      //2000-2009
      43344,
      46240,
      47780,
      44368,
      21977,
      19360,
      42416,
      86390,
      21168,
      43312,
      //2010-2019
      31060,
      27296,
      44368,
      23378,
      19296,
      42726,
      42208,
      53856,
      60005,
      54576,
      //2020-2029
      23200,
      30371,
      38608,
      19195,
      19152,
      42192,
      118966,
      53840,
      54560,
      56645,
      //2030-2039
      46496,
      22224,
      21938,
      18864,
      42359,
      42160,
      43600,
      111189,
      27936,
      44448,
      //2040-2049
      /**Add By JJonline@JJonline.Cn**/
      84835,
      37744,
      18936,
      18800,
      25776,
      92326,
      59984,
      27424,
      108228,
      43744,
      //2050-2059
      37600,
      53987,
      51552,
      54615,
      54432,
      55888,
      23893,
      22176,
      42704,
      21972,
      //2060-2069
      21200,
      43448,
      43344,
      46240,
      46758,
      44368,
      21920,
      43940,
      42416,
      21168,
      //2070-2079
      45683,
      26928,
      29495,
      27296,
      44368,
      84821,
      19296,
      42352,
      21732,
      53600,
      //2080-2089
      59752,
      54560,
      55968,
      92838,
      22224,
      19168,
      43476,
      42192,
      53584,
      62034,
      //2090-2099
      54560
    ];
    var solarMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var gan = [
      "\u7532",
      "\u4E59",
      "\u4E19",
      "\u4E01",
      "\u620A",
      "\u5DF1",
      "\u5E9A",
      "\u8F9B",
      "\u58EC",
      "\u7678"
    ];
    var zhi = [
      "\u5B50",
      "\u4E11",
      "\u5BC5",
      "\u536F",
      "\u8FB0",
      "\u5DF3",
      "\u5348",
      "\u672A",
      "\u7533",
      "\u9149",
      "\u620C",
      "\u4EA5"
    ];
    var animals = [
      "\u9F20",
      "\u725B",
      "\u864E",
      "\u5154",
      "\u9F99",
      "\u86C7",
      "\u9A6C",
      "\u7F8A",
      "\u7334",
      "\u9E21",
      "\u72D7",
      "\u732A"
    ];
    var lunarTerm = [
      "\u5C0F\u5BD2",
      "\u5927\u5BD2",
      "\u7ACB\u6625",
      "\u96E8\u6C34",
      "\u60CA\u86F0",
      "\u6625\u5206",
      "\u6E05\u660E",
      "\u8C37\u96E8",
      "\u7ACB\u590F",
      "\u5C0F\u6EE1",
      "\u8292\u79CD",
      "\u590F\u81F3",
      "\u5C0F\u6691",
      "\u5927\u6691",
      "\u7ACB\u79CB",
      "\u5904\u6691",
      "\u767D\u9732",
      "\u79CB\u5206",
      "\u5BD2\u9732",
      "\u971C\u964D",
      "\u7ACB\u51AC",
      "\u5C0F\u96EA",
      "\u5927\u96EA",
      "\u51AC\u81F3"
    ];
    var lTermInfo = [
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c3598082c95f8c965cc920f",
      "97bd0b06bdb0722c965ce1cfcc920f",
      "b027097bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd0b06bdb0722c965ce1cfcc920f",
      "b027097bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd0b06bdb0722c965ce1cfcc920f",
      "b027097bd097c36b0b6fc9274c91aa",
      "9778397bd19801ec9210c965cc920e",
      "97b6b97bd19801ec95f8c965cc920f",
      "97bd09801d98082c95f8e1cfcc920f",
      "97bd097bd097c36b0b6fc9210c8dc2",
      "9778397bd197c36c9210c9274c91aa",
      "97b6b97bd19801ec95f8c965cc920e",
      "97bd09801d98082c95f8e1cfcc920f",
      "97bd097bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c91aa",
      "97b6b97bd19801ec95f8c965cc920e",
      "97bcf97c3598082c95f8e1cfcc920f",
      "97bd097bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c3598082c95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c3598082c95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd097bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf97c359801ec95f8c965cc920f",
      "97bd097bd07f595b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9210c8dc2",
      "9778397bd19801ec9210c9274c920e",
      "97b6b97bd19801ec95f8c965cc920f",
      "97bd07f5307f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c920e",
      "97b6b97bd19801ec95f8c965cc920f",
      "97bd07f5307f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bd07f1487f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c965cc920e",
      "97bcf7f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b97bd19801ec9210c9274c920e",
      "97bcf7f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c91aa",
      "97b6b97bd197c36c9210c9274c920e",
      "97bcf7f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36c9210c9274c920e",
      "97b6b7f0e47f531b0723b0b6fb0722",
      "7f0e37f5307f595b0b0bc920fb0722",
      "7f0e397bd097c36b0b6fc9210c8dc2",
      "9778397bd097c36b0b70c9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e37f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc9210c8dc2",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9274c91aa",
      "97b6b7f0e47f531b0723b0787b0721",
      "7f0e27f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c91aa",
      "97b6b7f0e47f149b0723b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "9778397bd097c36b0b6fc9210c8dc2",
      "977837f0e37f149b0723b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e37f5307f595b0b0bc920fb0722",
      "7f0e397bd097c35b0b6fc9210c8dc2",
      "977837f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e37f1487f595b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc9210c8dc2",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd097c35b0b6fc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14998082b0787b06bd",
      "7f07e7f0e47f149b0723b0787b0721",
      "7f0e27f0e47f531b0b0bb0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14998082b0723b06bd",
      "7f07e7f0e37f149b0723b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e397bd07f595b0b0bc920fb0722",
      "977837f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e37f1487f595b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e37f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e37f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e37f14898082b072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f149b0723b0787b0721",
      "7f0e27f1487f531b0b0bb0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14998082b0723b06bd",
      "7f07e7f0e47f149b0723b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14998082b0723b06bd",
      "7f07e7f0e37f14998083b0787b0721",
      "7f0e27f0e47f531b0723b0b6fb0722",
      "7f0e37f0e366aa89801eb072297c35",
      "7ec967f0e37f14898082b0723b02d5",
      "7f07e7f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e36665b66aa89801e9808297c35",
      "665f67f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b0721",
      "7f07e7f0e47f531b0723b0b6fb0722",
      "7f0e36665b66a449801e9808297c35",
      "665f67f0e37f14898082b0723b02d5",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e36665b66a449801e9808297c35",
      "665f67f0e37f14898082b072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e26665b66a449801e9808297c35",
      "665f67f0e37f1489801eb072297c35",
      "7ec967f0e37f14998082b0787b06bd",
      "7f07e7f0e47f531b0723b0b6fb0721",
      "7f0e27f1487f531b0b0bb0b6fb0722"
    ];
    var nStr1 = [
      "\u65E5",
      "\u4E00",
      "\u4E8C",
      "\u4E09",
      "\u56DB",
      "\u4E94",
      "\u516D",
      "\u4E03",
      "\u516B",
      "\u4E5D",
      "\u5341"
    ];
    var nStr2 = ["\u521D", "\u5341", "\u5EFF", "\u5345"];
    var nStr3 = [
      "\u6B63",
      "\u4E8C",
      "\u4E09",
      "\u56DB",
      "\u4E94",
      "\u516D",
      "\u4E03",
      "\u516B",
      "\u4E5D",
      "\u5341",
      "\u51AC",
      "\u814A"
    ];
    var nStr4 = [
      "\u96F6",
      "\u4E00",
      "\u4E8C",
      "\u4E09",
      "\u56DB",
      "\u4E94",
      "\u516D",
      "\u4E03",
      "\u516B",
      "\u4E5D",
      "\u5341"
    ];
    var solarLunar = {
      lunarInfo,
      solarMonth,
      gan,
      zhi,
      animals,
      lunarTerm,
      lTermInfo,
      nStr1,
      nStr2,
      nStr3,
      nStr4,
      /**
       * 返回农历y年一整年的总天数
       * @param {number} y - lunar Year
       * @returns {number}
       * @eg:var count = solarLunar.lYearDays(1987) ;//count=387
       */
      lYearDays(y) {
        let sum = 348;
        const info = lunarInfo[y - 1900];
        sum += info & 32768 ? 1 : 0;
        sum += info & 16384 ? 1 : 0;
        sum += info & 8192 ? 1 : 0;
        sum += info & 4096 ? 1 : 0;
        sum += info & 2048 ? 1 : 0;
        sum += info & 1024 ? 1 : 0;
        sum += info & 512 ? 1 : 0;
        sum += info & 256 ? 1 : 0;
        sum += info & 128 ? 1 : 0;
        sum += info & 64 ? 1 : 0;
        sum += info & 32 ? 1 : 0;
        sum += info & 16 ? 1 : 0;
        return sum + solarLunar.leapDays(y);
      },
      /**
       * 返回农历y年闰月是哪个月；若y年没有闰月 则返回0
       * @param {number} y - lunar Year
       * @returns {number} (0-12)
       * @eg:var leapMonth = solarLunar.leapMonth(1987) ;//leapMonth=6
       */
      leapMonth(y) {
        return lunarInfo[y - 1900] & 15;
      },
      /**
       * 返回农历y年闰月的天数 若该年没有闰月则返回0
       * @param {number} y - lunar Year
       * @returns {number} (0、29、30)
       * @eg:var leapMonthDay = solarLunar.leapDays(1987) ;//leapMonthDay=29
       */
      leapDays(y) {
        if (solarLunar.leapMonth(y)) {
          return lunarInfo[y - 1900] & 65536 ? 30 : 29;
        }
        return 0;
      },
      /**
       * 返回农历 y 年 m 月（非闰月）的总天数，计算 m 为闰月时的天数请使用 leapDays 方法
       * @param {number} y - lunar Year
       * @param {number} m - lunar Month
       * @returns {number} (-1、29、30)
       * @eg:var MonthDay = solarLunar.monthDays(1987,9) ;//MonthDay=29
       */
      monthDays(y, m) {
        if (m > 12 || m < 1) {
          return -1;
        }
        return lunarInfo[y - 1900] & 65536 >> m ? 30 : 29;
      },
      /**
       * 获取时辰干支
       * @param {number} h - 公历小时 (0-23)
       * @param {number} dayGanIndex - 日干索引 (0-9)，0=甲，1=乙，...，9=癸
       * @returns {string} 时辰干支，如 "甲子"
       * @eg:var shichen = solarLunar.getShiChen(23, 0); // 23:00 的子时，日干为甲时
       */
      getShiChen(h, dayGanIndex) {
        const hourZhiIndex = (h + 1) / 2 >= 24 ? 0 : Math.floor((h + 1) / 2) % 12;
        const hourGanIndex = (dayGanIndex * 2 + hourZhiIndex) % 10;
        return gan[hourGanIndex] + zhi[hourZhiIndex];
      },
      /**
       * 返回公历(!)y年m月的天数
       * @param {number} y - solar Year
       * @param {number} m - solar Month
       * @returns {number} (-1、28、29、30、31)
       * @eg:var solarMonthDay = solarLunar.solarDays(1987) ;//solarMonthDay=30
       */
      solarDays(y, m) {
        if (m > 12 || m < 1) {
          return -1;
        }
        const ms = m - 1;
        if (ms === 1) {
          return y % 4 === 0 && y % 100 !== 0 || y % 400 === 0 ? 29 : 28;
        } else {
          return solarMonth[ms];
        }
      },
      /**
       * 传入offset偏移量返回干支
       * @param {number} offset - 相对甲子的偏移量
       * @returns {string} Cn string
       */
      toGanZhi(offset) {
        return gan[offset % 10] + zhi[offset % 12];
      },
      /**
       * 传入公历(!) y 年获得该年第 n 个节气的公历日期
       * @param {number} y - 公历年(1900-2100)；n二十四节气中的第几个节气(1~24)；从n=1(小寒)算起
       * @param {number} n - 二十四节气中的第几个节气(1~24)
       * @returns {number}
       * @eg:var _24 = solarLunar.getTerm(1987,3) ;//_24=4;意即1987年2月4日立春
       */
      getTerm(y, n) {
        if (y < 1900 || y > 2100) {
          return -1;
        }
        if (n < 1 || n > 24) {
          return -1;
        }
        const _table = lTermInfo[y - 1900];
        const _info = [
          parseInt("0x" + _table.substr(0, 5)).toString(),
          parseInt("0x" + _table.substr(5, 5)).toString(),
          parseInt("0x" + _table.substr(10, 5)).toString(),
          parseInt("0x" + _table.substr(15, 5)).toString(),
          parseInt("0x" + _table.substr(20, 5)).toString(),
          parseInt("0x" + _table.substr(25, 5)).toString()
        ];
        const _calDay = [
          _info[0].substr(0, 1),
          _info[0].substr(1, 2),
          _info[0].substr(3, 1),
          _info[0].substr(4, 2),
          _info[1].substr(0, 1),
          _info[1].substr(1, 2),
          _info[1].substr(3, 1),
          _info[1].substr(4, 2),
          _info[2].substr(0, 1),
          _info[2].substr(1, 2),
          _info[2].substr(3, 1),
          _info[2].substr(4, 2),
          _info[3].substr(0, 1),
          _info[3].substr(1, 2),
          _info[3].substr(3, 1),
          _info[3].substr(4, 2),
          _info[4].substr(0, 1),
          _info[4].substr(1, 2),
          _info[4].substr(3, 1),
          _info[4].substr(4, 2),
          _info[5].substr(0, 1),
          _info[5].substr(1, 2),
          _info[5].substr(3, 1),
          _info[5].substr(4, 2)
        ];
        return parseInt(_calDay[n - 1]);
      },
      /**
       * 传入农历年份数字返回汉语通俗表示法
       * @param {number} y - lunar year
       * @returns {string}
       * @eg:
       */
      toChinaYear(y) {
        const oxxx = Math.floor(y / 1e3);
        const xoxx = Math.floor(y % 1e3 / 100);
        const xxox = Math.floor(y % 100 / 10);
        const xxxo = y % 10;
        return nStr4[oxxx] + nStr4[xoxx] + nStr4[xxox] + nStr4[xxxo] + "\u5E74";
      },
      /**
       * 传入农历数字月份返回汉语通俗表示法
       * @param {number} m - lunar month
       * @returns {string}
       * @eg:var cnMonth = solarLunar.toChinaMonth(12) ;//cnMonth='腊月'
       */
      toChinaMonth(m) {
        if (m > 12 || m < 1) {
          return -1;
        }
        let s = nStr3[m - 1];
        s += "\u6708";
        return s;
      },
      /**
       * 传入农历日期数字返回汉字表示法
       * @param {number} d - lunar day
       * @returns {string} Cn string
       * @eg:var cnDay = solarLunar.toChinaDay(21) ;//cnMonth='廿一'
       */
      toChinaDay(d) {
        let s = "";
        switch (d) {
          case 10:
            s = "\u521D\u5341";
            break;
          case 20:
            s = "\u4E8C\u5341";
            break;
          case 30:
            s = "\u4E09\u5341";
            break;
          default:
            s = nStr2[Math.floor(d / 10)];
            s += nStr1[d % 10];
        }
        return s;
      },
      /**
       * 年份转生肖 => 精确划分生肖分界线是"立春"
       * @param {number} y - year
       * @param {number} [m] - month (可选，用于精确计算)
       * @param {number} [d] - day (可选，用于精确计算)
       * @returns {string} Cn string
       * @eg:var animal = solarLunar.getAnimal(1987) ;//animal='兔'
       */
      getAnimal(y, m, d) {
        if (m !== void 0 && d !== void 0) {
          const term3 = solarLunar.getTerm(y, 3);
          if (m < 2 || m === 2 && d < term3) {
            y = y - 1;
          }
        }
        return animals[(y - 4) % 12];
      },
      /**
       * 传入公历年月日获得详细的公历、农历object信息 <=>JSON
       * @param {number} y - solar year
       * @param {number} m - solar month
       * @param {number} d - solar day
       * @returns {object} JSON object
       * @eg:console.log(solarLunar.solar2lunar(1987,11,01));
       */
      solar2lunar(y, m, d) {
        if (y == null || m == null || d == null) {
          const objDate2 = /* @__PURE__ */ new Date();
          y = objDate2.getFullYear();
          m = objDate2.getMonth() + 1;
          d = objDate2.getDate();
        }
        y = Number(y);
        m = Number(m);
        d = Number(d);
        if (isNaN(y) || isNaN(m) || isNaN(d)) {
          return -1;
        }
        if (y < 1900 || y > 2100) {
          return -1;
        }
        if (y === 1900 && m === 1 && d < 31) {
          return -1;
        }
        if (m < 1 || m > 12) {
          return -1;
        }
        const maxDay = solarLunar.solarDays(y, m);
        if (d < 1 || d > maxDay) {
          return -1;
        }
        const objDate = new Date(y, parseInt(m) - 1, d);
        let i, temp = 0;
        y = objDate.getFullYear();
        m = objDate.getMonth() + 1;
        d = objDate.getDate();
        let offset = (Date.UTC(objDate.getFullYear(), objDate.getMonth(), objDate.getDate()) - Date.UTC(1900, 0, 31)) / 864e5;
        temp = 0;
        for (i = 1900; i < 2101 && offset > 0; i++) {
          temp = solarLunar.lYearDays(i);
          offset -= temp;
        }
        if (offset < 0) {
          offset += temp;
          i--;
        }
        const finalYear = i;
        const isTodayObj = /* @__PURE__ */ new Date();
        let isToday = false;
        if (isTodayObj.getFullYear() === y && isTodayObj.getMonth() + 1 === m && isTodayObj.getDate() === d) {
          isToday = true;
        }
        const nWeek = objDate.getDay();
        const cWeek = nStr1[nWeek];
        const nWeekAdjusted = nWeek === 0 ? 7 : nWeek;
        const year = finalYear;
        const leapMonth = solarLunar.leapMonth(finalYear);
        let isLeap = false;
        for (i = 1; i < 13 && offset > 0; i++) {
          if (leapMonth > 0 && i === leapMonth + 1 && isLeap === false) {
            --i;
            isLeap = true;
            temp = solarLunar.leapDays(year);
          } else {
            temp = solarLunar.monthDays(year, i);
          }
          if (isLeap === true && i === leapMonth + 1) {
            isLeap = false;
          }
          offset -= temp;
        }
        if (offset === 0 && leapMonth > 0 && i === leapMonth + 1) {
          if (isLeap) {
            isLeap = false;
          } else {
            isLeap = true;
            --i;
          }
        }
        if (offset < 0) {
          offset += temp;
          --i;
        }
        const month = i;
        const day = offset + 1;
        const sm = m - 1;
        const term3 = solarLunar.getTerm(y, 3);
        let gzY = solarLunar.toGanZhi(y - 4);
        if (m < 2 || m === 2 && d < term3) {
          gzY = solarLunar.toGanZhi(y - 1 - 4);
        }
        const firstNode = solarLunar.getTerm(y, m * 2 - 1);
        const secondNode = solarLunar.getTerm(y, m * 2);
        let gzM = solarLunar.toGanZhi((y - 1900) * 12 + m + 11);
        if (d >= firstNode) {
          gzM = solarLunar.toGanZhi((y - 1900) * 12 + m + 12);
        }
        let isTerm = false;
        let term = "";
        if (firstNode === d) {
          isTerm = true;
          term = lunarTerm[m * 2 - 2];
        }
        if (secondNode === d) {
          isTerm = true;
          term = lunarTerm[m * 2 - 1];
        }
        const dayCyclical = Date.UTC(y, sm, 1, 0, 0, 0, 0) / 864e5 + 25567 + 10;
        const gzD = solarLunar.toGanZhi(dayCyclical + d - 1);
        return {
          lYear: year,
          lMonth: month,
          lDay: day,
          animal: solarLunar.getAnimal(year),
          yearCn: solarLunar.toChinaYear(year),
          monthCn: (isLeap && leapMonth === month ? "\u95F0" : "") + solarLunar.toChinaMonth(month),
          dayCn: solarLunar.toChinaDay(day),
          cYear: y,
          cMonth: m,
          cDay: d,
          gzYear: gzY,
          gzMonth: gzM,
          gzDay: gzD,
          isToday,
          isLeap,
          nWeek: nWeekAdjusted,
          //数字表示周几顺应天朝周一开始的惯例
          ncWeek: "\u661F\u671F" + cWeek,
          isTerm,
          term
        };
      },
      /**
       * 传入公历年月日以及传入的月份是否闰月获得详细的公历、农历object信息 <=>JSON
       * @param {number} y - lunar year
       * @param {number} m - lunar month
       * @param {number} d - lunar day
       * @param {boolean} isLeapMonth - lunar month is leap or not.
       * @returns {object} JSON object
       * @eg:console.log(solarLunar.lunar2solar(1987,9,10));
       */
      lunar2solar(y, m, d, isLeapMonth) {
        y = Number(y);
        m = Number(m);
        d = Number(d);
        isLeapMonth = Boolean(isLeapMonth);
        if (isNaN(y) || isNaN(m) || isNaN(d)) {
          return -1;
        }
        const leapMonth = solarLunar.leapMonth(y);
        if (isLeapMonth && leapMonth !== m) {
          return -1;
        }
        if (y === 2100 && m === 12 && d > 1 || y === 1900 && m === 1 && d < 31) {
          return -1;
        }
        const day = solarLunar.monthDays(y, m);
        if (y < 1900 || y > 2100 || d > day) {
          return -1;
        }
        let offset = 0;
        for (let i = 1900; i < y; i++) {
          offset += solarLunar.lYearDays(i);
        }
        let leap = 0, isAdd = false;
        for (let i = 1; i < m; i++) {
          leap = solarLunar.leapMonth(y);
          if (!isAdd) {
            if (leap <= i && leap > 0) {
              offset += solarLunar.leapDays(y);
              isAdd = true;
            }
          }
          offset += solarLunar.monthDays(y, i);
        }
        if (isLeapMonth) {
          offset += day;
        }
        const stmap = Date.UTC(1900, 1, 30, 0, 0, 0);
        const calObj = new Date((offset + d - 31) * 864e5 + stmap);
        const cY = calObj.getUTCFullYear();
        const cM = calObj.getUTCMonth() + 1;
        const cD = calObj.getUTCDate();
        return solarLunar.solar2lunar(cY, cM, cD);
      },
      /**
       * 获取指定日期的传统节日
       * @param {number} year - 公历年
       * @param {number} month - 公历月
       * @param {number} day - 公历日
       * @returns {string[]} 传统节日数组
       */
      getFestivals(year, month, day) {
        const festivals = [];
        const lunar = solarLunar.solar2lunar(year, month, day);
        if (lunar === -1) return festivals;
        const { lMonth, lDay } = lunar;
        const fixedFestivals = {
          "1-1": "\u6625\u8282",
          "1-15": "\u5143\u5BB5\u8282",
          "5-5": "\u7AEF\u5348\u8282",
          "7-7": "\u4E03\u5915\u8282",
          "8-15": "\u4E2D\u79CB\u8282",
          "9-9": "\u91CD\u9633\u8282",
          "12-8": "\u814A\u516B\u8282",
          "12-23": "\u5C0F\u5E74"
        };
        const key = `${lMonth}-${lDay}`;
        if (fixedFestivals[key]) {
          festivals.push(fixedFestivals[key]);
        }
        if (lMonth === 1 && lDay === 1) {
          festivals.push("\u519C\u5386\u65B0\u5E74");
        }
        if (solarLunar.customFestivals) {
          solarLunar.customFestivals.forEach((f) => {
            if (f.month === lMonth && f.day === lDay) {
              festivals.push(f.name);
            }
          });
        }
        return festivals;
      },
      /**
       * 添加自定义农历节日
       * @param {string} name - 节日名称
       * @param {number} month - 农历月
       * @param {number} day - 农历日
       */
      addFestival(name, month, day) {
        if (!solarLunar.customFestivals) {
          solarLunar.customFestivals = [];
        }
        solarLunar.customFestivals.push({ name, month, day });
      },
      /**
       * 清除所有自定义节日
       */
      clearFestivals() {
        solarLunar.customFestivals = [];
      }
    };
    exports.default = solarLunar;
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/hexagram/data.js
var require_data = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/hexagram/data.js"(exports, module) {
    var TRIGRAMS = [
      {
        "key": "qian",
        "name": "\u4E7E",
        "bits": "111",
        "nature": "\u5929",
        "quality": "\u5065",
        "element": "\u91D1"
      },
      {
        "key": "dui",
        "name": "\u5151",
        "bits": "110",
        "nature": "\u6CFD",
        "quality": "\u60A6",
        "element": "\u91D1"
      },
      {
        "key": "li",
        "name": "\u79BB",
        "bits": "101",
        "nature": "\u706B",
        "quality": "\u660E",
        "element": "\u706B"
      },
      {
        "key": "zhen",
        "name": "\u9707",
        "bits": "100",
        "nature": "\u96F7",
        "quality": "\u52A8",
        "element": "\u6728"
      },
      {
        "key": "xun",
        "name": "\u5DFD",
        "bits": "011",
        "nature": "\u98CE",
        "quality": "\u5165",
        "element": "\u6728"
      },
      {
        "key": "kan",
        "name": "\u574E",
        "bits": "010",
        "nature": "\u6C34",
        "quality": "\u9677",
        "element": "\u6C34"
      },
      {
        "key": "gen",
        "name": "\u826E",
        "bits": "001",
        "nature": "\u5C71",
        "quality": "\u6B62",
        "element": "\u571F"
      },
      {
        "key": "kun",
        "name": "\u5764",
        "bits": "000",
        "nature": "\u5730",
        "quality": "\u987A",
        "element": "\u571F"
      }
    ];
    var HEXAGRAMS = [
      {
        "key": "qian",
        "name": "\u4E7E",
        "fullName": "\u4E7E\u4E3A\u5929",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111111",
        "image": "\u5929\u884C\u5065\uFF0C\u541B\u5B50\u4EE5\u81EA\u5F3A\u4E0D\u606F",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "kun",
        "name": "\u5764",
        "fullName": "\u5764\u4E3A\u5730",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000000",
        "image": "\u5730\u52BF\u5764\uFF0C\u541B\u5B50\u4EE5\u539A\u5FB7\u8F7D\u7269",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "zhun",
        "name": "\u5C6F",
        "fullName": "\u6C34\u96F7\u5C6F",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100010",
        "image": "\u4E91\u96F7\uFF0C\u5C6F\uFF1B\u541B\u5B50\u4EE5\u7ECF\u7EB6",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "meng",
        "name": "\u8499",
        "fullName": "\u5C71\u6C34\u8499",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010001",
        "image": "\u5C71\u4E0B\u51FA\u6CC9\uFF0C\u8499\uFF1B\u541B\u5B50\u4EE5\u679C\u884C\u80B2\u5FB7",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "xu",
        "name": "\u9700",
        "fullName": "\u6C34\u5929\u9700",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111010",
        "image": "\u4E91\u4E0A\u4E8E\u5929\uFF0C\u9700\uFF1B\u541B\u5B50\u4EE5\u996E\u98DF\u5BB4\u4E50",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "song",
        "name": "\u8BBC",
        "fullName": "\u5929\u6C34\u8BBC",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010111",
        "image": "\u5929\u4E0E\u6C34\u8FDD\u884C\uFF0C\u8BBC\uFF1B\u541B\u5B50\u4EE5\u4F5C\u4E8B\u8C0B\u59CB",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "shi",
        "name": "\u5E08",
        "fullName": "\u5730\u6C34\u5E08",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010000",
        "image": "\u5730\u4E2D\u6709\u6C34\uFF0C\u5E08\uFF1B\u541B\u5B50\u4EE5\u5BB9\u6C11\u755C\u4F17",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "bi",
        "name": "\u6BD4",
        "fullName": "\u6C34\u5730\u6BD4",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000010",
        "image": "\u5730\u4E0A\u6709\u6C34\uFF0C\u6BD4\uFF1B\u5148\u738B\u4EE5\u5EFA\u4E07\u56FD\uFF0C\u4EB2\u8BF8\u4FAF",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "xiaoxu",
        "name": "\u5C0F\u755C",
        "fullName": "\u98CE\u5929\u5C0F\u755C",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111011",
        "image": "\u98CE\u884C\u5929\u4E0A\uFF0C\u5C0F\u755C\uFF1B\u541B\u5B50\u4EE5\u61FF\u6587\u5FB7",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "lv",
        "name": "\u5C65",
        "fullName": "\u5929\u6CFD\u5C65",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110111",
        "image": "\u4E0A\u5929\u4E0B\u6CFD\uFF0C\u5C65\uFF1B\u541B\u5B50\u4EE5\u8FA8\u4E0A\u4E0B\uFF0C\u5B9A\u6C11\u5FD7",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "tai",
        "name": "\u6CF0",
        "fullName": "\u5730\u5929\u6CF0",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111000",
        "image": "\u5929\u5730\u4EA4\uFF0C\u6CF0\uFF1B\u540E\u4EE5\u8D22\u6210\u5929\u5730\u4E4B\u9053\uFF0C\u8F85\u76F8\u5929\u5730\u4E4B\u5B9C\uFF0C\u4EE5\u5DE6\u53F3\u6C11",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "pi",
        "name": "\u5426",
        "fullName": "\u5929\u5730\u5426",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000111",
        "image": "\u5929\u5730\u4E0D\u4EA4\uFF0C\u5426\uFF1B\u541B\u5B50\u4EE5\u4FED\u5FB7\u8F9F\u96BE\uFF0C\u4E0D\u53EF\u8363\u4EE5\u7984",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "tongren",
        "name": "\u540C\u4EBA",
        "fullName": "\u5929\u706B\u540C\u4EBA",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101111",
        "image": "\u5929\u4E0E\u706B\uFF0C\u540C\u4EBA\uFF1B\u541B\u5B50\u4EE5\u7C7B\u65CF\u8FA8\u7269",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "dayou",
        "name": "\u5927\u6709",
        "fullName": "\u706B\u5929\u5927\u6709",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111101",
        "image": "\u706B\u5728\u5929\u4E0A\uFF0C\u5927\u6709\uFF1B\u541B\u5B50\u4EE5\u904F\u6076\u626C\u5584\uFF0C\u987A\u5929\u4F11\u547D",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "qian_modesty",
        "name": "\u8C26",
        "fullName": "\u5730\u5C71\u8C26",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001000",
        "image": "\u5730\u4E2D\u6709\u5C71\uFF0C\u8C26\uFF1B\u541B\u5B50\u4EE5\u88D2\u591A\u76CA\u5BE1\uFF0C\u79F0\u7269\u5E73\u65BD",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "yu",
        "name": "\u8C6B",
        "fullName": "\u96F7\u5730\u8C6B",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000100",
        "image": "\u96F7\u51FA\u5730\u594B\uFF0C\u8C6B\uFF1B\u5148\u738B\u4EE5\u4F5C\u4E50\u5D07\u5FB7\uFF0C\u6BB7\u8350\u4E4B\u4E0A\u5E1D\uFF0C\u4EE5\u914D\u7956\u8003",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "sui",
        "name": "\u968F",
        "fullName": "\u6CFD\u96F7\u968F",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100110",
        "image": "\u6CFD\u4E2D\u6709\u96F7\uFF0C\u968F\uFF1B\u541B\u5B50\u4EE5\u5411\u6666\u5165\u5BB4\u606F",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "gu",
        "name": "\u86CA",
        "fullName": "\u5C71\u98CE\u86CA",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011001",
        "image": "\u5C71\u4E0B\u6709\u98CE\uFF0C\u86CA\uFF1B\u541B\u5B50\u4EE5\u632F\u6C11\u80B2\u5FB7",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "lin",
        "name": "\u4E34",
        "fullName": "\u5730\u6CFD\u4E34",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110000",
        "image": "\u6CFD\u4E0A\u6709\u5730\uFF0C\u4E34\uFF1B\u541B\u5B50\u4EE5\u6559\u601D\u65E0\u7A77\uFF0C\u5BB9\u4FDD\u6C11\u65E0\u7586",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "guan",
        "name": "\u89C2",
        "fullName": "\u98CE\u5730\u89C2",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000011",
        "image": "\u98CE\u884C\u5730\u4E0A\uFF0C\u89C2\uFF1B\u5148\u738B\u4EE5\u7701\u65B9\u89C2\u6C11\u8BBE\u6559",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "shike",
        "name": "\u566C\u55D1",
        "fullName": "\u706B\u96F7\u566C\u55D1",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100101",
        "image": "\u96F7\u7535\uFF0C\u566C\u55D1\uFF1B\u5148\u738B\u4EE5\u660E\u7F5A\u6555\u6CD5",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "bi_grace",
        "name": "\u8D32",
        "fullName": "\u5C71\u706B\u8D32",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101001",
        "image": "\u5C71\u4E0B\u6709\u706B\uFF0C\u8D32\uFF1B\u541B\u5B50\u4EE5\u660E\u5EB6\u653F\uFF0C\u65E0\u6562\u6298\u72F1",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "bo",
        "name": "\u5265",
        "fullName": "\u5C71\u5730\u5265",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000001",
        "image": "\u5C71\u9644\u4E8E\u5730\uFF0C\u5265\uFF1B\u4E0A\u4EE5\u539A\u4E0B\u5B89\u5B85",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "fu",
        "name": "\u590D",
        "fullName": "\u5730\u96F7\u590D",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100000",
        "image": "\u96F7\u5728\u5730\u4E2D\uFF0C\u590D\uFF1B\u5148\u738B\u4EE5\u81F3\u65E5\u95ED\u5173\uFF0C\u5546\u65C5\u4E0D\u884C\uFF0C\u540E\u4E0D\u7701\u65B9",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "wuwang",
        "name": "\u65E0\u5984",
        "fullName": "\u5929\u96F7\u65E0\u5984",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100111",
        "image": "\u5929\u4E0B\u96F7\u884C\uFF0C\u7269\u4E0E\u65E0\u5984\uFF1B\u5148\u738B\u4EE5\u8302\u5BF9\u65F6\u80B2\u4E07\u7269",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "daxu",
        "name": "\u5927\u755C",
        "fullName": "\u5C71\u5929\u5927\u755C",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111001",
        "image": "\u5929\u5728\u5C71\u4E2D\uFF0C\u5927\u755C\uFF1B\u541B\u5B50\u4EE5\u591A\u8BC6\u524D\u8A00\u5F80\u884C\uFF0C\u4EE5\u755C\u5176\u5FB7",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "yi",
        "name": "\u9890",
        "fullName": "\u5C71\u96F7\u9890",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100001",
        "image": "\u5C71\u4E0B\u6709\u96F7\uFF0C\u9890\uFF1B\u541B\u5B50\u4EE5\u614E\u8A00\u8BED\uFF0C\u8282\u996E\u98DF",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "daguo",
        "name": "\u5927\u8FC7",
        "fullName": "\u6CFD\u98CE\u5927\u8FC7",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011110",
        "image": "\u6CFD\u706D\u6728\uFF0C\u5927\u8FC7\uFF1B\u541B\u5B50\u4EE5\u72EC\u7ACB\u4E0D\u60E7\uFF0C\u9041\u4E16\u65E0\u95F7",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "kan",
        "name": "\u574E",
        "fullName": "\u574E\u4E3A\u6C34",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010010",
        "image": "\u6C34\u6D0A\u81F3\uFF0C\u4E60\u574E\uFF1B\u541B\u5B50\u4EE5\u5E38\u5FB7\u884C\uFF0C\u4E60\u6559\u4E8B",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "li",
        "name": "\u79BB",
        "fullName": "\u79BB\u4E3A\u706B",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101101",
        "image": "\u660E\u4E24\u4F5C\uFF0C\u79BB\uFF1B\u5927\u4EBA\u4EE5\u7EE7\u660E\u7167\u4E8E\u56DB\u65B9",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "xian",
        "name": "\u54B8",
        "fullName": "\u6CFD\u5C71\u54B8",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001110",
        "image": "\u5C71\u4E0A\u6709\u6CFD\uFF0C\u54B8\uFF1B\u541B\u5B50\u4EE5\u865A\u53D7\u4EBA",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "heng",
        "name": "\u6052",
        "fullName": "\u96F7\u98CE\u6052",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011100",
        "image": "\u96F7\u98CE\uFF0C\u6052\uFF1B\u541B\u5B50\u4EE5\u7ACB\u4E0D\u6613\u65B9",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "dun",
        "name": "\u9041",
        "fullName": "\u5929\u5C71\u9041",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001111",
        "image": "\u5929\u4E0B\u6709\u5C71\uFF0C\u9041\uFF1B\u541B\u5B50\u4EE5\u8FDC\u5C0F\u4EBA\uFF0C\u4E0D\u6076\u800C\u4E25",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "dazhuang",
        "name": "\u5927\u58EE",
        "fullName": "\u96F7\u5929\u5927\u58EE",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111100",
        "image": "\u96F7\u5728\u5929\u4E0A\uFF0C\u5927\u58EE\uFF1B\u541B\u5B50\u4EE5\u975E\u793C\u5F17\u5C65",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "jin",
        "name": "\u664B",
        "fullName": "\u706B\u5730\u664B",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000101",
        "image": "\u660E\u51FA\u5730\u4E0A\uFF0C\u664B\uFF1B\u541B\u5B50\u4EE5\u81EA\u662D\u660E\u5FB7",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "mingyi",
        "name": "\u660E\u5937",
        "fullName": "\u5730\u706B\u660E\u5937",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101000",
        "image": "\u660E\u5165\u5730\u4E2D\uFF0C\u660E\u5937\uFF1B\u541B\u5B50\u4EE5\u8385\u4F17\uFF0C\u7528\u6666\u800C\u660E",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "jiaren",
        "name": "\u5BB6\u4EBA",
        "fullName": "\u98CE\u706B\u5BB6\u4EBA",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101011",
        "image": "\u98CE\u81EA\u706B\u51FA\uFF0C\u5BB6\u4EBA\uFF1B\u541B\u5B50\u4EE5\u8A00\u6709\u7269\u800C\u884C\u6709\u6052",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "kui",
        "name": "\u777D",
        "fullName": "\u706B\u6CFD\u777D",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110101",
        "image": "\u4E0A\u706B\u4E0B\u6CFD\uFF0C\u777D\uFF1B\u541B\u5B50\u4EE5\u540C\u800C\u5F02",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "jian",
        "name": "\u8E47",
        "fullName": "\u6C34\u5C71\u8E47",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001010",
        "image": "\u5C71\u4E0A\u6709\u6C34\uFF0C\u8E47\uFF1B\u541B\u5B50\u4EE5\u53CD\u8EAB\u4FEE\u5FB7",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "xie",
        "name": "\u89E3",
        "fullName": "\u96F7\u6C34\u89E3",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010100",
        "image": "\u96F7\u96E8\u4F5C\uFF0C\u89E3\uFF1B\u541B\u5B50\u4EE5\u8D66\u8FC7\u5BA5\u7F6A",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "sun",
        "name": "\u635F",
        "fullName": "\u5C71\u6CFD\u635F",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110001",
        "image": "\u5C71\u4E0B\u6709\u6CFD\uFF0C\u635F\uFF1B\u541B\u5B50\u4EE5\u60E9\u5FFF\u7A92\u6B32",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "yi_benefit",
        "name": "\u76CA",
        "fullName": "\u98CE\u96F7\u76CA",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100011",
        "image": "\u98CE\u96F7\uFF0C\u76CA\uFF1B\u541B\u5B50\u4EE5\u89C1\u5584\u5219\u8FC1\uFF0C\u6709\u8FC7\u5219\u6539",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "guai",
        "name": "\u592C",
        "fullName": "\u6CFD\u5929\u592C",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "binary": "111110",
        "image": "\u6CFD\u4E0A\u4E8E\u5929\uFF0C\u592C\uFF1B\u541B\u5B50\u4EE5\u65BD\u7984\u53CA\u4E0B\uFF0C\u5C45\u5FB7\u5219\u5FCC",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u4E7E\uFF08\u5065\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "gou",
        "name": "\u59E4",
        "fullName": "\u5929\u98CE\u59E4",
        "upper": {
          "key": "qian",
          "name": "\u4E7E",
          "bits": "111",
          "nature": "\u5929",
          "quality": "\u5065",
          "element": "\u91D1"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011111",
        "image": "\u5929\u4E0B\u6709\u98CE\uFF0C\u59E4\uFF1B\u540E\u4EE5\u65BD\u547D\u8BF0\u56DB\u65B9",
        "reading": "\u5916\u5366\u4E7E\uFF08\u5065\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "cui",
        "name": "\u8403",
        "fullName": "\u6CFD\u5730\u8403",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "binary": "000110",
        "image": "\u6CFD\u4E0A\u4E8E\u5730\uFF0C\u8403\uFF1B\u541B\u5B50\u4EE5\u9664\u620E\u5668\uFF0C\u6212\u4E0D\u865E",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u5764\uFF08\u987A\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "sheng",
        "name": "\u5347",
        "fullName": "\u5730\u98CE\u5347",
        "upper": {
          "key": "kun",
          "name": "\u5764",
          "bits": "000",
          "nature": "\u5730",
          "quality": "\u987A",
          "element": "\u571F"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011000",
        "image": "\u5730\u4E2D\u751F\u6728\uFF0C\u5347\uFF1B\u541B\u5B50\u4EE5\u987A\u5FB7\uFF0C\u79EF\u5C0F\u4EE5\u9AD8\u5927",
        "reading": "\u5916\u5366\u5764\uFF08\u987A\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "kun_trapped",
        "name": "\u56F0",
        "fullName": "\u6CFD\u6C34\u56F0",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010110",
        "image": "\u6CFD\u65E0\u6C34\uFF0C\u56F0\uFF1B\u541B\u5B50\u4EE5\u81F4\u547D\u9042\u5FD7",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "jing",
        "name": "\u4E95",
        "fullName": "\u6C34\u98CE\u4E95",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011010",
        "image": "\u6728\u4E0A\u6709\u6C34\uFF0C\u4E95\uFF1B\u541B\u5B50\u4EE5\u52B3\u6C11\u529D\u76F8",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "ge",
        "name": "\u9769",
        "fullName": "\u6CFD\u706B\u9769",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101110",
        "image": "\u6CFD\u4E2D\u6709\u706B\uFF0C\u9769\uFF1B\u541B\u5B50\u4EE5\u6CBB\u5386\u660E\u65F6",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "ding",
        "name": "\u9F0E",
        "fullName": "\u706B\u98CE\u9F0E",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011101",
        "image": "\u6728\u4E0A\u6709\u706B\uFF0C\u9F0E\uFF1B\u541B\u5B50\u4EE5\u6B63\u4F4D\u51DD\u547D",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "zhen",
        "name": "\u9707",
        "fullName": "\u9707\u4E3A\u96F7",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "binary": "100100",
        "image": "\u6D0A\u96F7\uFF0C\u9707\uFF1B\u541B\u5B50\u4EE5\u6050\u60E7\u4FEE\u7701",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u9707\uFF08\u52A8\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "gen",
        "name": "\u826E",
        "fullName": "\u826E\u4E3A\u5C71",
        "upper": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001001",
        "image": "\u517C\u5C71\uFF0C\u826E\uFF1B\u541B\u5B50\u4EE5\u601D\u4E0D\u51FA\u5176\u4F4D",
        "reading": "\u5916\u5366\u826E\uFF08\u6B62\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "jian_progress",
        "name": "\u6E10",
        "fullName": "\u98CE\u5C71\u6E10",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001011",
        "image": "\u5C71\u4E0A\u6709\u6728\uFF0C\u6E10\uFF1B\u541B\u5B50\u4EE5\u5C45\u8D24\u5FB7\u5584\u4FD7",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "guimei",
        "name": "\u5F52\u59B9",
        "fullName": "\u96F7\u6CFD\u5F52\u59B9",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110100",
        "image": "\u6CFD\u4E0A\u6709\u96F7\uFF0C\u5F52\u59B9\uFF1B\u541B\u5B50\u4EE5\u6C38\u7EC8\u77E5\u655D",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "feng",
        "name": "\u4E30",
        "fullName": "\u96F7\u706B\u4E30",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101100",
        "image": "\u96F7\u7535\u7686\u81F3\uFF0C\u4E30\uFF1B\u541B\u5B50\u4EE5\u6298\u72F1\u81F4\u5211",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "lv_travel",
        "name": "\u65C5",
        "fullName": "\u706B\u5C71\u65C5",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001101",
        "image": "\u5C71\u4E0A\u6709\u706B\uFF0C\u65C5\uFF1B\u541B\u5B50\u4EE5\u660E\u614E\u7528\u5211\uFF0C\u800C\u4E0D\u7559\u72F1",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "xun",
        "name": "\u5DFD",
        "fullName": "\u5DFD\u4E3A\u98CE",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "binary": "011011",
        "image": "\u968F\u98CE\uFF0C\u5DFD\uFF1B\u541B\u5B50\u4EE5\u7533\u547D\u884C\u4E8B",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u5DFD\uFF08\u5165\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "dui",
        "name": "\u5151",
        "fullName": "\u5151\u4E3A\u6CFD",
        "upper": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110110",
        "image": "\u4E3D\u6CFD\uFF0C\u5151\uFF1B\u541B\u5B50\u4EE5\u670B\u53CB\u8BB2\u4E60",
        "reading": "\u5916\u5366\u5151\uFF08\u60A6\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "huan",
        "name": "\u6DA3",
        "fullName": "\u98CE\u6C34\u6DA3",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010011",
        "image": "\u98CE\u884C\u6C34\u4E0A\uFF0C\u6DA3\uFF1B\u5148\u738B\u4EE5\u4EAB\u4E8E\u5E1D\u7ACB\u5E99",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "jie",
        "name": "\u8282",
        "fullName": "\u6C34\u6CFD\u8282",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110010",
        "image": "\u6CFD\u4E0A\u6709\u6C34\uFF0C\u8282\uFF1B\u541B\u5B50\u4EE5\u5236\u6570\u5EA6\uFF0C\u8BAE\u5FB7\u884C",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "zhongfu",
        "name": "\u4E2D\u5B5A",
        "fullName": "\u98CE\u6CFD\u4E2D\u5B5A",
        "upper": {
          "key": "xun",
          "name": "\u5DFD",
          "bits": "011",
          "nature": "\u98CE",
          "quality": "\u5165",
          "element": "\u6728"
        },
        "lower": {
          "key": "dui",
          "name": "\u5151",
          "bits": "110",
          "nature": "\u6CFD",
          "quality": "\u60A6",
          "element": "\u91D1"
        },
        "binary": "110011",
        "image": "\u6CFD\u4E0A\u6709\u98CE\uFF0C\u4E2D\u5B5A\uFF1B\u541B\u5B50\u4EE5\u8BAE\u72F1\u7F13\u6B7B",
        "reading": "\u5916\u5366\u5DFD\uFF08\u5165\uFF09\uFF0C\u5185\u5366\u5151\uFF08\u60A6\uFF09\u3002\u66F4\u9002\u5408\u5148\u89C2\u5BDF\u3001\u79EF\u7D2F\u548C\u6574\u7406\uFF0C\u7B49\u7ED3\u6784\u6E05\u695A\u540E\u518D\u52A8\uFF1B\u6025\u7740\u5B9A\u65B9\u5411\u5BB9\u6613\u53CD\u590D\u3002",
        "tendency": "waiting"
      },
      {
        "key": "xiaoguo",
        "name": "\u5C0F\u8FC7",
        "fullName": "\u96F7\u5C71\u5C0F\u8FC7",
        "upper": {
          "key": "zhen",
          "name": "\u9707",
          "bits": "100",
          "nature": "\u96F7",
          "quality": "\u52A8",
          "element": "\u6728"
        },
        "lower": {
          "key": "gen",
          "name": "\u826E",
          "bits": "001",
          "nature": "\u5C71",
          "quality": "\u6B62",
          "element": "\u571F"
        },
        "binary": "001100",
        "image": "\u5C71\u4E0A\u6709\u96F7\uFF0C\u5C0F\u8FC7\uFF1B\u541B\u5B50\u4EE5\u884C\u8FC7\u4E4E\u606D\uFF0C\u4E27\u8FC7\u4E4E\u54C0\uFF0C\u7528\u8FC7\u4E4E\u4FED",
        "reading": "\u5916\u5366\u9707\uFF08\u52A8\uFF09\uFF0C\u5185\u5366\u826E\uFF08\u6B62\uFF09\u3002\u5916\u90E8\u6761\u4EF6\u66F4\u9002\u5408\u63A8\u8FDB\uFF0C\u5148\u628A\u4E00\u4EF6\u5DF2\u7ECF\u542F\u52A8\u7684\u4E8B\u505A\u6DF1\uFF1B\u522B\u540C\u65F6\u5F00\u592A\u591A\u65B0\u65B9\u5411\u3002",
        "tendency": "active"
      },
      {
        "key": "jiji",
        "name": "\u65E2\u6D4E",
        "fullName": "\u6C34\u706B\u65E2\u6D4E",
        "upper": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "lower": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "binary": "101010",
        "image": "\u6C34\u5728\u706B\u4E0A\uFF0C\u65E2\u6D4E\uFF1B\u541B\u5B50\u4EE5\u601D\u60A3\u800C\u8C6B\u9632\u4E4B",
        "reading": "\u5916\u5366\u574E\uFF08\u9677\uFF09\uFF0C\u5185\u5366\u79BB\uFF08\u660E\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      },
      {
        "key": "weiji",
        "name": "\u672A\u6D4E",
        "fullName": "\u706B\u6C34\u672A\u6D4E",
        "upper": {
          "key": "li",
          "name": "\u79BB",
          "bits": "101",
          "nature": "\u706B",
          "quality": "\u660E",
          "element": "\u706B"
        },
        "lower": {
          "key": "kan",
          "name": "\u574E",
          "bits": "010",
          "nature": "\u6C34",
          "quality": "\u9677",
          "element": "\u6C34"
        },
        "binary": "010101",
        "image": "\u706B\u5728\u6C34\u4E0A\uFF0C\u672A\u6D4E\uFF1B\u541B\u5B50\u4EE5\u614E\u8FA8\u7269\u5C45\u65B9",
        "reading": "\u5916\u5366\u79BB\uFF08\u660E\uFF09\uFF0C\u5185\u5366\u574E\uFF08\u9677\uFF09\u3002\u5F53\u524D\u66F4\u9002\u5408\u6536\u53E3\u4E0E\u9632\u5B88\uFF0C\u5148\u5904\u7406\u5361\u70B9\u3001\u7559\u51FA\u7F13\u51B2\uFF1B\u4E0D\u5B9C\u4E00\u6B21\u6027\u6295\u5165\u8FC7\u591A\u3002",
        "tendency": "caution"
      }
    ];
    var BY_BINARY = {};
    var BY_KEY = {};
    var BY_TRIGRAMS = {};
    HEXAGRAMS.forEach(function(h) {
      BY_BINARY[h.binary] = h;
      BY_KEY[h.key] = h;
      BY_TRIGRAMS[h.upper.key + "-" + h.lower.key] = h;
    });
    function byBinary(binary) {
      return BY_BINARY[binary] || null;
    }
    function byKey(key) {
      return BY_KEY[key] || null;
    }
    function byTrigrams(upperKey, lowerKey) {
      return BY_TRIGRAMS[upperKey + "-" + lowerKey] || null;
    }
    function trigramByKey(key) {
      for (var i = 0; i < TRIGRAMS.length; i += 1) {
        if (TRIGRAMS[i].key === key) return TRIGRAMS[i];
      }
      return null;
    }
    module.exports = {
      TRIGRAMS,
      HEXAGRAMS,
      byBinary,
      byKey,
      byTrigrams,
      trigramByKey
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/hexagram/cast.js
var require_cast = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/hexagram/cast.js"(exports, module) {
    var data = require_data();
    var TRIGRAM_ORDER = ["qian", "dui", "li", "zhen", "xun", "kan", "gen", "kun"];
    function trigramByBits(bits) {
      for (var i = 0; i < data.TRIGRAMS.length; i += 1) {
        if (data.TRIGRAMS[i].bits === bits) return data.TRIGRAMS[i];
      }
      return null;
    }
    function trigramByNumber(n) {
      var index = ((Number(n) - 1) % 8 + 8) % 8;
      return data.trigramByKey(TRIGRAM_ORDER[index]);
    }
    function yearBranchNumber(year) {
      return ((Number(year) - 4) % 12 + 12) % 12 + 1;
    }
    function hourBranchNumber(hour) {
      var h = (Number(hour) % 24 + 24) % 24;
      return Math.floor((h + 1) % 24 / 2) + 1;
    }
    function flipLine(binary, index) {
      var chars = binary.split("");
      chars[index] = chars[index] === "1" ? "0" : "1";
      return chars.join("");
    }
    function makeResult(upper, lower, moving, extra) {
      var ben = data.byTrigrams(upper.key, lower.key);
      if (!ben) return null;
      var dongYao = [];
      if (moving && moving.length) dongYao = moving.slice();
      var binary = ben.binary;
      dongYao.forEach(function(n) {
        binary = flipLine(binary, n - 1);
      });
      var result = {
        ben,
        bian: dongYao.length ? data.byBinary(binary) : null,
        dongYao
      };
      if (extra) {
        Object.keys(extra).forEach(function(key) {
          result[key] = extra[key];
        });
      }
      return result;
    }
    function castByTime(y, m, d, h) {
      var year = Number(y);
      var month = Number(m);
      var day = Number(d);
      var hour = Number(h);
      if (!isFinite(year) || !isFinite(month) || !isFinite(day) || !isFinite(hour)) return null;
      if (month < 1 || month > 12 || day < 1 || day > 31 || hour < 0 || hour > 23) return null;
      var yBranch = yearBranchNumber(year);
      var hBranch = hourBranchNumber(hour);
      var upperNum = (yBranch + month + day) % 8 || 8;
      var lowerNum = (yBranch + month + day + hBranch) % 8 || 8;
      var moving = (yBranch + month + day + hBranch) % 6 || 6;
      return makeResult(trigramByNumber(upperNum), trigramByNumber(lowerNum), [moving], {
        method: "time",
        seed: null
      });
    }
    function castByNumber(n1, n2) {
      var a = Number(n1);
      var b = Number(n2);
      if (!isFinite(a) || !isFinite(b)) return null;
      var upperNum = Math.floor(Math.abs(a)) % 8 || 8;
      var lowerNum = Math.floor(Math.abs(b)) % 8 || 8;
      var moving = (Math.floor(Math.abs(a)) + Math.floor(Math.abs(b))) % 6 || 6;
      return makeResult(trigramByNumber(upperNum), trigramByNumber(lowerNum), [moving], {
        method: "number",
        seed: null
      });
    }
    function nextSeed(seed) {
      return (seed * 1664525 + 1013904223) % 4294967296;
    }
    function castByCoins(seed) {
      var state = Number(seed);
      if (!isFinite(state)) state = 1;
      state = Math.floor(Math.abs(state)) % 4294967296;
      var lines = [];
      var dongYao = [];
      var coinLines = [];
      for (var i = 0; i < 6; i += 1) {
        var sum = 0;
        var coins = [];
        for (var c = 0; c < 3; c += 1) {
          state = nextSeed(state);
          var coin = state % 2 === 0 ? 3 : 2;
          coins.push(coin);
          sum += coin;
        }
        var yang = sum % 2 === 1 ? 1 : 0;
        lines.push(yang);
        coinLines.push({ sum, coins, yang });
        if (sum === 6 || sum === 9) dongYao.push(i + 1);
      }
      var lower = trigramByBits(lines.slice(0, 3).join(""));
      var upper = trigramByBits(lines.slice(3, 6).join(""));
      return makeResult(upper, lower, dongYao, {
        method: "coins",
        seed: state,
        coinLines
      });
    }
    module.exports = {
      TRIGRAM_ORDER,
      castByTime,
      castByNumber,
      castByCoins,
      trigramByNumber,
      trigramByBits,
      yearBranchNumber,
      hourBranchNumber,
      flipLine
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/xiaoliuren/index.js
var require_xiaoliuren = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/xiaoliuren/index.js"(exports, module) {
    var solarlunar = require_solarlunar();
    var cast = require_cast();
    var solarLunar = solarlunar.default || solarlunar;
    var GODS = ["\u5927\u5B89", "\u7559\u8FDE", "\u901F\u559C", "\u8D64\u53E3", "\u5C0F\u5409", "\u7A7A\u4EA1"];
    var GOD_DETAIL = {
      "\u5927\u5B89": {
        element: "\u6728",
        direction: "\u4E1C\u65B9",
        color: "\u9752",
        trait: "\u5B89\u5B9A\u3001\u7A33\u5F53",
        read: "\u4E3B\u9759\u5B88\uFF0C\u4E8B\u60C5\u591A\u6309\u539F\u6837\u63A8\u8FDB\uFF0C\u5B9C\u6309\u65E2\u5B9A\u8282\u594F\u8D70\u3002"
      },
      "\u7559\u8FDE": {
        element: "\u6C34",
        direction: "\u5317\u65B9",
        color: "\u9ED1",
        trait: "\u62D6\u5EF6\u3001\u53CD\u590D",
        read: "\u4E3B\u8FDF\u6EDE\uFF0C\u4E8B\u60C5\u5BB9\u6613\u62D6\u6C93\u53CD\u590D\uFF0C\u5B9C\u7559\u51FA\u7F13\u51B2\u65F6\u95F4\u3002"
      },
      "\u901F\u559C": {
        element: "\u706B",
        direction: "\u5357\u65B9",
        color: "\u8D64",
        trait: "\u5FEB\u901F\u3001\u559C\u5E86",
        read: "\u4E3B\u8FC5\u6377\uFF0C\u6D88\u606F\u6765\u5F97\u5FEB\uFF0C\u4F46\u53BB\u5F97\u4E5F\u5FEB\uFF0C\u5B9C\u53CA\u65F6\u56DE\u5E94\u3002"
      },
      "\u8D64\u53E3": {
        element: "\u91D1",
        direction: "\u897F\u65B9",
        color: "\u767D",
        trait: "\u53E3\u820C\u3001\u4E89\u6267",
        read: "\u4E3B\u53E3\u820C\uFF0C\u5BB9\u6613\u56E0\u8A00\u8BED\u751F\u6469\u64E6\uFF0C\u5B9C\u5C11\u8BF4\u591A\u542C\u3002"
      },
      "\u5C0F\u5409": {
        element: "\u6728",
        direction: "\u4E1C\u65B9",
        color: "\u9752",
        trait: "\u548C\u5408\u3001\u5C0F\u5229",
        read: "\u4E3B\u548C\u5408\uFF0C\u4E8B\u60C5\u6709\u5C0F\u8FDB\u5C55\uFF0C\u5B9C\u987A\u52BF\u800C\u4E3A\u4E0D\u6C42\u5927\u3002"
      },
      "\u7A7A\u4EA1": {
        element: "\u571F",
        direction: "\u4E2D\u592E",
        color: "\u9EC4",
        trait: "\u843D\u7A7A\u3001\u65E0\u679C",
        read: "\u4E3B\u865A\u8017\uFF0C\u6295\u5165\u672A\u5FC5\u6709\u56DE\u62A5\uFF0C\u5B9C\u5148\u89C2\u5BDF\u518D\u51B3\u5B9A\u3002"
      }
    };
    function indexOfPosition(month, day, hour) {
      var m = Math.floor(Number(month));
      var d = Math.floor(Number(day));
      var h = Math.floor(Number(hour));
      if (!isFinite(m) || !isFinite(d) || !isFinite(h)) return -1;
      if (m < 1 || m > 12 || d < 1 || d > 30 || h < 1 || h > 12) return -1;
      var pos = (m - 1) % 6;
      pos = (pos + (d - 1)) % 6;
      pos = (pos + (h - 1)) % 6;
      return pos;
    }
    function castByTime(year, month, day, hour) {
      if (!solarLunar || typeof solarLunar.solar2lunar !== "function") return null;
      var lunar = solarLunar.solar2lunar(Number(year), Number(month), Number(day));
      if (!lunar || lunar === -1) return null;
      var hourBranch = cast.hourBranchNumber(hour);
      var pos = indexOfPosition(lunar.lMonth, lunar.lDay, hourBranch);
      if (pos < 0) return null;
      return build(pos, "time", {
        lunarMonth: lunar.lMonth,
        lunarDay: lunar.lDay,
        hourBranch
      });
    }
    function castByLunar(lunarMonth, lunarDay, hourBranch) {
      var pos = indexOfPosition(lunarMonth, lunarDay, hourBranch);
      if (pos < 0) return null;
      return build(pos, "lunar", {
        lunarMonth: Number(lunarMonth),
        lunarDay: Number(lunarDay),
        hourBranch: Number(hourBranch)
      });
    }
    function build(pos, method, input) {
      var name = GODS[pos];
      var detail = GOD_DETAIL[name];
      return {
        method,
        position: pos,
        god: name,
        detail,
        input,
        steps: [
          { label: "\u6708\u8D77", value: "\u6B63\u6708\u8D77\u5927\u5B89\uFF0C\u987A\u6570\u81F3\u672C\u6708" },
          { label: "\u65E5\u8D77", value: "\u4ECE\u6708\u4F4D\u8D77\u521D\u4E00\uFF0C\u987A\u6570\u81F3\u672C\u65E5" },
          { label: "\u65F6\u8D77", value: "\u4ECE\u65E5\u4F4D\u8D77\u5B50\u65F6\uFF0C\u987A\u6570\u81F3\u672C\u65F6" }
        ],
        read: detail.read
      };
    }
    module.exports = {
      GODS,
      GOD_DETAIL,
      indexOfPosition,
      castByTime,
      castByLunar
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/meihua/cast.js
var require_cast2 = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/meihua/cast.js"(exports, module) {
    var data = require_data();
    var cast = require_cast();
    var solarlunar = require_solarlunar();
    var solarLunar = solarlunar.default || solarlunar;
    var TRIGRAM_ELEMENT = {
      qian: "metal",
      dui: "metal",
      li: "fire",
      zhen: "wood",
      xun: "wood",
      kan: "water",
      gen: "earth",
      kun: "earth"
    };
    var ELEMENT_CN = { metal: "\u91D1", wood: "\u6728", water: "\u6C34", fire: "\u706B", earth: "\u571F" };
    var GENERATES = { wood: "fire", fire: "earth", earth: "metal", metal: "water", water: "wood" };
    var CONTROLS = { wood: "earth", earth: "water", water: "fire", fire: "metal", metal: "wood" };
    var TRIGRAM_IMAGE = {
      qian: { nature: "\u5929", direction: "\u897F\u5317", family: "\u7236", quality: "\u521A\u5065\u679C\u65AD" },
      dui: { nature: "\u6CFD", direction: "\u897F", family: "\u5C11\u5973", quality: "\u559C\u60A6\u6C9F\u901A" },
      li: { nature: "\u706B", direction: "\u5357", family: "\u4E2D\u5973", quality: "\u660E\u5BDF\u5916\u663E" },
      zhen: { nature: "\u96F7", direction: "\u4E1C", family: "\u957F\u7537", quality: "\u884C\u52A8\u542F\u52A8" },
      xun: { nature: "\u98CE", direction: "\u4E1C\u5357", family: "\u957F\u5973", quality: "\u6E17\u900F\u6E10\u8FDB" },
      kan: { nature: "\u6C34", direction: "\u5317", family: "\u4E2D\u7537", quality: "\u9669\u4E2D\u6C42\u901A" },
      gen: { nature: "\u5C71", direction: "\u4E1C\u5317", family: "\u5C11\u7537", quality: "\u6B62\u5B9A\u5B88\u6210" },
      kun: { nature: "\u5730", direction: "\u897F\u5357", family: "\u6BCD", quality: "\u627F\u8F7D\u5305\u5BB9" }
    };
    function yearBranchNumber(year) {
      return cast.yearBranchNumber(year);
    }
    function hourBranchNumber(hour) {
      return cast.hourBranchNumber(hour);
    }
    function modEight(n) {
      var r = n % 8;
      return r === 0 ? 8 : r;
    }
    function modSix(n) {
      var r = n % 6;
      return r === 0 ? 6 : r;
    }
    function elementRelation(bodyElement, useElement) {
      if (bodyElement === useElement) return "same";
      if (GENERATES[useElement] === bodyElement) return "generate";
      if (GENERATES[bodyElement] === useElement) return "drain";
      if (CONTROLS[useElement] === bodyElement) return "control";
      if (CONTROLS[bodyElement] === useElement) return "controlled";
      return "same";
    }
    var RELATION_CN = {
      generate: "\u7528\u751F\u4F53",
      same: "\u4F53\u7528\u6BD4\u548C",
      drain: "\u4F53\u751F\u7528",
      control: "\u7528\u514B\u4F53",
      controlled: "\u4F53\u514B\u7528"
    };
    var RELATION_READ = {
      generate: "\u5916\u90E8\u6761\u4EF6\u5BF9\u4F60\u6709\u5229\uFF0C\u4E8B\u60C5\u5BB9\u6613\u88AB\u63A8\u7740\u5F80\u524D\u8D70\u3002",
      same: "\u4F60\u4E0E\u4E8B\u60C5\u672C\u8EAB\u7684\u8282\u594F\u4E00\u81F4\uFF0C\u987A\u7740\u505A\u5373\u53EF\u3002",
      drain: "\u4F60\u5728\u8FD9\u4EF6\u4E8B\u4E0A\u6295\u5165\u8F83\u591A\uFF0C\u56DE\u62A5\u4E0D\u4F1A\u7ACB\u523B\u663E\u73B0\u3002",
      control: "\u5916\u90E8\u963B\u529B\u660E\u663E\uFF0C\u786C\u63A8\u5BB9\u6613\u6D88\u8017\uFF0C\u5B9C\u5148\u5316\u89E3\u3002",
      controlled: "\u4E3B\u52A8\u6743\u5728\u4F60\u624B\u4E0A\uFF0C\u8282\u594F\u7531\u4F60\u5B9A\uFF0C\u4E0D\u5FC5\u6025\u3002"
    };
    function mutualOf(binary) {
      if (!binary || binary.length !== 6) return null;
      var lower = binary.slice(1, 4);
      var upper = binary.slice(2, 5);
      var lowerTri = cast.trigramByBits(lower);
      var upperTri = cast.trigramByBits(upper);
      if (!lowerTri || !upperTri) return null;
      return data.byTrigrams(upperTri.key, lowerTri.key);
    }
    function castByTime(year, month, day, hour) {
      if (!solarLunar || typeof solarLunar.solar2lunar !== "function") return null;
      var lunar = solarLunar.solar2lunar(Number(year), Number(month), Number(day));
      if (!lunar || lunar === -1) return null;
      var yNum = yearBranchNumber(year);
      var mNum = lunar.lMonth;
      var dNum = lunar.lDay;
      var hNum = hourBranchNumber(hour);
      var upSum = yNum + mNum + dNum;
      var lowSum = upSum + hNum;
      var upper = cast.trigramByNumber(modEight(upSum));
      var lower = cast.trigramByNumber(modEight(lowSum));
      var moving = modSix(lowSum);
      var ben = data.byTrigrams(upper.key, lower.key);
      if (!ben) return null;
      var binary = ben.binary;
      var flipped = cast.flipLine(binary, moving - 1);
      var bian = data.byBinary(flipped);
      var hu = mutualOf(binary);
      return buildResult("time", {
        ben,
        bian,
        hu,
        dongYao: [moving],
        upper,
        lower,
        moving,
        lunar: { year: lunar.lYear, month: lunar.lMonth, day: lunar.lDay, isLeap: lunar.isLeapMonth || false },
        numbers: { year: yNum, month: mNum, day: dNum, hour: hNum }
      });
    }
    function castByNumber(n1, n2) {
      var raw1 = Number(n1);
      var raw2 = Number(n2);
      if (!isFinite(raw1) || !isFinite(raw2) || raw1 <= 0 || raw2 <= 0) return null;
      var a = Math.floor(raw1);
      var b = Math.floor(raw2);
      if (a === 0 || b === 0) return null;
      var upper = cast.trigramByNumber(modEight(a));
      var lower = cast.trigramByNumber(modEight(b));
      var moving = modSix(a + b);
      var ben = data.byTrigrams(upper.key, lower.key);
      if (!ben) return null;
      var binary = ben.binary;
      var bian = data.byBinary(cast.flipLine(binary, moving - 1));
      var hu = mutualOf(binary);
      return buildResult("number", {
        ben,
        bian,
        hu,
        dongYao: [moving],
        upper,
        lower,
        moving,
        numbers: { a, b, sum: a + b }
      });
    }
    function buildResult(method, parts) {
      var moving = parts.moving;
      var movingInLower = moving <= 3;
      var bodyTri = movingInLower ? parts.upper : parts.lower;
      var useTri = movingInLower ? parts.lower : parts.upper;
      var bodyElement = TRIGRAM_ELEMENT[bodyTri.key];
      var useElement = TRIGRAM_ELEMENT[useTri.key];
      var relation = elementRelation(bodyElement, useElement);
      var bianRelation = null;
      if (parts.bian) {
        var bianTri = movingInLower ? parts.bian.upper : parts.bian.lower;
        var bianElement = TRIGRAM_ELEMENT[bianTri.key];
        if (bianElement) bianRelation = elementRelation(bodyElement, bianElement);
      }
      return {
        method,
        ben: parts.ben,
        bian: parts.bian,
        hu: parts.hu,
        dongYao: parts.dongYao,
        moving,
        movingInLower,
        body: {
          key: bodyTri.key,
          name: bodyTri.name,
          element: bodyElement,
          elementName: ELEMENT_CN[bodyElement],
          image: TRIGRAM_IMAGE[bodyTri.key]
        },
        use: {
          key: useTri.key,
          name: useTri.name,
          element: useElement,
          elementName: ELEMENT_CN[useElement],
          image: TRIGRAM_IMAGE[useTri.key]
        },
        relation,
        relationName: RELATION_CN[relation],
        bianRelation,
        bianRelationName: bianRelation ? RELATION_CN[bianRelation] : "",
        lunar: parts.lunar || null,
        numbers: parts.numbers || null
      };
    }
    module.exports = {
      castByTime,
      castByNumber,
      mutualOf,
      elementRelation,
      modEight,
      modSix,
      yearBranchNumber,
      hourBranchNumber,
      TRIGRAM_ELEMENT,
      TRIGRAM_IMAGE,
      ELEMENT_CN,
      RELATION_CN,
      RELATION_READ,
      GENERATES,
      CONTROLS
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/meihua/reading.js
var require_reading = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/meihua/reading.js"(exports, module) {
    var meihua = require_cast2();
    var SUBJECT_READ = {
      lost: {
        title: "\u5BFB\u7269",
        question: "\u6240\u5BFB\u4F55\u7269",
        field: "\u65B9\u4F4D\u63D0\u793A",
        focus: "\u7269\u6240\u5728\u5904\u591A\u4E0E\u7528\u5366\u65B9\u4F4D\u76F8\u5173"
      },
      travel: {
        title: "\u51FA\u884C",
        question: "\u51FA\u884C\u65B9\u5411\u4E0E\u65F6\u95F4",
        field: "\u9014\u4E2D\u5173\u6CE8",
        focus: "\u884C\u7A0B\u8282\u594F\u4E0E\u5916\u90E8\u914D\u5408"
      },
      exam: {
        title: "\u8003\u8BD5\u5347\u5B66",
        question: "\u6240\u95EE\u4E8B\u9879",
        field: "\u72B6\u6001\u63D0\u793A",
        focus: "\u4E34\u573A\u72B6\u6001\u4E0E\u51C6\u5907\u4FA7\u91CD"
      },
      job: {
        title: "\u6C42\u804C\u9762\u8BD5",
        question: "\u6240\u95EE\u4E8B\u9879",
        field: "\u65F6\u673A\u63D0\u793A",
        focus: "\u673A\u4F1A\u8282\u594F\u4E0E\u8868\u8FBE\u4FA7\u91CD"
      },
      dispute: {
        title: "\u5B98\u53F8\u53E3\u820C",
        question: "\u4E8B\u7531\u7B80\u8FF0",
        field: "\u7ACB\u573A\u63D0\u793A",
        focus: "\u5404\u65B9\u5F3A\u5F31\u4E0E\u5316\u89E3\u65B9\u5411"
      },
      seek: {
        title: "\u5BFB\u4EBA",
        question: "\u8D70\u5931\u65F6\u95F4\u4E0E\u65B9\u5411",
        field: "\u65B9\u4F4D\u63D0\u793A",
        focus: "\u8D70\u5931\u8005\u53EF\u80FD\u7684\u65B9\u5411"
      }
    };
    function judgeByRelation(relation, subject) {
      var extra = {
        lost: {
          generate: "\u7269\u54C1\u591A\u5728\u5916\u529B\u5E26\u6765\u4E4B\u5904\uFF0C\u53EF\u5148\u95EE\u8FD1\u671F\u5F80\u6765\u7684\u5730\u65B9\u3002",
          same: "\u7269\u54C1\u4E0E\u4F60\u7684\u65E5\u5E38\u52A8\u7EBF\u6709\u5173\uFF0C\u6CBF\u8FD1\u671F\u8D70\u8FC7\u7684\u8DEF\u5F84\u627E\u3002",
          drain: "\u7269\u54C1\u6D88\u8017\u4E86\u4F60\u4E0D\u5C11\u7CBE\u529B\uFF0C\u53EF\u80FD\u5728\u53CD\u590D\u6574\u7406\u8FC7\u7684\u5730\u65B9\u3002",
          control: "\u7269\u54C1\u591A\u4E0D\u5728\u663E\u773C\u5904\uFF0C\u9700\u8981\u5916\u90E8\u7EBF\u7D22\u624D\u80FD\u5B9A\u4F4D\u3002",
          controlled: "\u7269\u54C1\u5927\u6982\u7387\u8FD8\u5728\u4F60\u80FD\u638C\u63A7\u7684\u8303\u56F4\u5185\uFF0C\u9759\u4E0B\u5FC3\u9010\u4E2A\u7FFB\u627E\u3002"
        },
        travel: {
          generate: "\u5916\u90E8\u6761\u4EF6\u914D\u5408\uFF0C\u6309\u8BA1\u5212\u63A8\u8FDB\u963B\u529B\u8F83\u5C0F\u3002",
          same: "\u884C\u7A0B\u8282\u594F\u4E0E\u4F60\u76F8\u7B26\uFF0C\u4E0D\u5FC5\u523B\u610F\u8C03\u6574\u3002",
          drain: "\u8FD9\u8D9F\u51FA\u884C\u6295\u5165\u7684\u7CBE\u529B\u4F1A\u6BD4\u8F83\u591A\uFF0C\u7559\u51FA\u7F13\u51B2\u65F6\u95F4\u3002",
          control: "\u9014\u4E2D\u53EF\u80FD\u6709\u53D8\u6570\uFF0C\u51FA\u53D1\u524D\u628A\u5173\u952E\u4E8B\u9879\u518D\u786E\u8BA4\u4E00\u904D\u3002",
          controlled: "\u4E3B\u52A8\u6743\u5728\u4F60\uFF0C\u8282\u594F\u53EF\u81EA\u884C\u628A\u63E1\u3002"
        },
        exam: {
          generate: "\u51C6\u5907\u4E0E\u8003\u9898\u7684\u5339\u914D\u5EA6\u8F83\u597D\uFF0C\u6B63\u5E38\u53D1\u6325\u5373\u53EF\u3002",
          same: "\u4F60\u7684\u72B6\u6001\u4E0E\u8003\u6838\u8981\u6C42\u4E00\u81F4\uFF0C\u4FDD\u6301\u5F53\u524D\u8282\u594F\u3002",
          drain: "\u4F60\u9700\u8981\u4ED8\u51FA\u7684\u52AA\u529B\u6BD4\u9884\u671F\u591A\uFF0C\u6CE8\u610F\u5206\u914D\u7CBE\u529B\u3002",
          control: "\u5916\u90E8\u8981\u6C42\u9AD8\u4E8E\u4F60\u7684\u51C6\u5907\uFF0C\u5148\u8865\u6700\u8584\u5F31\u7684\u4E00\u73AF\u3002",
          controlled: "\u4F60\u638C\u63E1\u4E3B\u52A8\uFF0C\u628A\u7CBE\u529B\u653E\u5728\u6700\u786E\u5B9A\u7684\u90E8\u5206\u3002"
        },
        job: {
          generate: "\u673A\u4F1A\u66F4\u5BB9\u6613\u88AB\u5916\u90E8\u63A8\u52A8\u51FA\u73B0\uFF0C\u591A\u7559\u610F\u5F15\u8350\u4E0E\u5185\u63A8\u3002",
          same: "\u4F60\u7684\u8282\u594F\u4E0E\u5C97\u4F4D\u8981\u6C42\u63A5\u8FD1\uFF0C\u76F4\u63A5\u5C55\u793A\u5373\u53EF\u3002",
          drain: "\u6295\u9012\u4E0E\u51C6\u5907\u4F1A\u6301\u7EED\u6D88\u8017\uFF0C\u522B\u4E00\u6B21\u6027\u94FA\u592A\u5F00\u3002",
          control: "\u5BF9\u65B9\u8981\u6C42\u504F\u4E25\uFF0C\u5148\u5F04\u6E05\u695A\u771F\u6B63\u7684\u95E8\u69DB\u3002",
          controlled: "\u9009\u62E9\u6743\u66F4\u591A\u5728\u4F60\u624B\u4E0A\uFF0C\u4E0D\u5FC5\u6025\u4E8E\u8868\u6001\u3002"
        },
        dispute: {
          generate: "\u5916\u90E8\u52A9\u529B\u504F\u5411\u4F60\uFF0C\u53EF\u4E3B\u52A8\u63D0\u51FA\u534F\u5546\u65B9\u6848\u3002",
          same: "\u53CC\u65B9\u7ACB\u573A\u63A5\u8FD1\uFF0C\u6709\u5750\u4E0B\u6765\u8C08\u7684\u7A7A\u95F4\u3002",
          drain: "\u7EE7\u7EED\u7EA0\u7F20\u4F1A\u6301\u7EED\u6D88\u8017\u4F60\uFF0C\u53CA\u65E9\u8BBE\u6B62\u635F\u70B9\u3002",
          control: "\u5BF9\u65B9\u6001\u52BF\u8F83\u5F3A\uFF0C\u5148\u4FDD\u5B58\u8BC1\u636E\u518D\u8BAE\u3002",
          controlled: "\u5C40\u9762\u4E3B\u8981\u7531\u4F60\u638C\u63E1\uFF0C\u7ED9\u5BF9\u65B9\u7559\u51FA\u8F6C\u571C\u4F59\u5730\u3002"
        },
        seek: {
          generate: "\u6709\u5916\u90E8\u7EBF\u7D22\u51FA\u73B0\u7684\u673A\u4F1A\uFF0C\u7559\u610F\u4E3B\u52A8\u8054\u7CFB\u4F60\u7684\u4EBA\u3002",
          same: "\u7EBF\u7D22\u53EF\u80FD\u5C31\u5728\u719F\u6089\u7684\u5708\u5B50\u91CC\uFF0C\u5148\u95EE\u8EAB\u8FB9\u7684\u4EBA\u3002",
          drain: "\u5BFB\u627E\u4F1A\u6D88\u8017\u8F83\u591A\u7CBE\u529B\uFF0C\u6CE8\u610F\u501F\u52A9\u4ED6\u4EBA\u534F\u52A9\u3002",
          control: "\u81EA\u884C\u5BFB\u627E\u96BE\u5EA6\u8F83\u5927\uFF0C\u53CA\u65F6\u501F\u52A9\u6B63\u89C4\u6E20\u9053\u3002",
          controlled: "\u65B9\u5411\u5927\u81F4\u5728\u4F60\u5224\u65AD\u7684\u8303\u56F4\u5185\uFF0C\u6309\u987A\u5E8F\u6392\u67E5\u3002"
        }
      }[subject] || {};
      return extra[relation] || "";
    }
    var SUBJECT_CHANGE_READ = {
      lost: {
        generate: "\u5F80\u540E\u7EBF\u7D22\u53EF\u80FD\u7531\u522B\u4EBA\u5E26\u6765\uFF1A\u7559\u610F\u4EE3\u6536\u3001\u501F\u8FD8\u3001\u5FEB\u9012\u548C\u8FD1\u671F\u53BB\u8FC7\u7684\u5730\u65B9\u3002",
        same: "\u540E\u9762\u4E0D\u4F1A\u6709\u592A\u5927\u53D8\u5316\uFF0C\u4ECD\u6309\u539F\u6765\u7684\u8303\u56F4\u4E0E\u8DEF\u7EBF\u9010\u4E2A\u627E\u3002",
        drain: "\u62D6\u5F97\u8D8A\u4E45\u8D8A\u5BB9\u6613\u5FD8\u7EC6\u8282\uFF1A\u5148\u8BB0\u4E0B\u6700\u540E\u89C1\u5230\u5B83\u7684\u65F6\u95F4\u5730\u70B9\uFF0C\u518D\u6309\u6E05\u5355\u627E\u3002",
        control: "\u5916\u90E8\u60C5\u51B5\u6682\u65F6\u4E0D\u597D\u5B9A\u4F4D\uFF1A\u8BF7\u522B\u4EBA\u4E00\u8D77\u56DE\u5FC6\uFF0C\u6BD4\u81EA\u5DF1\u53CD\u590D\u7FFB\u627E\u66F4\u6709\u6548\u3002",
        controlled: "\u4F60\u4ECD\u638C\u63E1\u7740\u4E3B\u8981\u7EBF\u7D22\uFF1A\u56DE\u5230\u6700\u719F\u6089\u7684\u51E0\u4E2A\u6536\u7EB3\u5904\u518D\u6838\u5BF9\u4E00\u904D\u3002"
      },
      travel: {
        generate: "\u540E\u9762\u884C\u7A0B\u8F83\u987A\uFF0C\u5916\u90E8\u5B89\u6392\u66F4\u5BB9\u6613\u914D\u5408\uFF1B\u6309\u8BA1\u5212\u8D70\uFF0C\u63D0\u524D\u5907\u597D\u8BC1\u4EF6\u3002",
        same: "\u540E\u7EED\u8282\u594F\u4E0E\u73B0\u5728\u4E00\u81F4\uFF0C\u53EF\u6309\u539F\u5B9A\u65F6\u95F4\u51FA\u53D1\u3002",
        drain: "\u5F80\u540E\u5BB9\u6613\u56E0\u7410\u4E8B\u5206\u5FC3\uFF1A\u628A\u6539\u7B7E\u3001\u96C6\u5408\u65F6\u95F4\u518D\u786E\u8BA4\u4E00\u6B21\u3002",
        control: "\u8DEF\u4E0A\u53D8\u6570\u504F\u591A\uFF1A\u7ED9\u4EA4\u901A\u548C\u5929\u6C14\u7559\u51FA\u5907\u9009\u65B9\u6848\u3002",
        controlled: "\u65B9\u5411\u4E0E\u8282\u594F\u4ECD\u7531\u4F60\u51B3\u5B9A\uFF0C\u6309\u65F6\u51FA\u53D1\u5373\u53EF\u3002"
      },
      exam: {
        generate: "\u540E\u9762\u6709\u5916\u63F4\u6216\u597D\u9898\u611F\uFF1A\u53EF\u627E\u8001\u5E08\u540C\u5B66\u5BF9\u4E00\u5BF9\u91CD\u70B9\uFF0C\u4FDD\u6301\u4F5C\u606F\u3002",
        same: "\u540E\u7EED\u72B6\u6001\u8F83\u7A33\uFF1A\u7167\u73B0\u5728\u7684\u590D\u4E60\u8282\u594F\u8D70\uFF0C\u4E0D\u5FC5\u4E34\u65F6\u6362\u65B9\u6CD5\u3002",
        drain: "\u540E\u6BB5\u5BB9\u6613\u75B2\u60EB\uFF1A\u628A\u590D\u4E60\u91CF\u5207\u5C0F\uFF0C\u4F18\u5148\u4FDD\u8BC1\u7761\u7720\u3002",
        control: "\u540E\u9762\u5916\u754C\u8981\u6C42\u504F\u9AD8\uFF1A\u5148\u8865\u6700\u5F31\u7684\u4E00\u79D1\uFF0C\u505A\u4E24\u5957\u9650\u65F6\u7EC3\u4E60\u3002",
        controlled: "\u4F60\u4ECD\u638C\u63E1\u8282\u594F\uFF1A\u7EE7\u7EED\u6309\u81EA\u5DF1\u7684\u8BA1\u5212\u63A8\u8FDB\uFF0C\u7559\u51FA\u68C0\u67E5\u65F6\u95F4\u3002"
      },
      job: {
        generate: "\u540E\u9762\u53EF\u80FD\u6709\u4EBA\u9012\u6765\u673A\u4F1A\uFF1A\u7559\u610F\u5185\u63A8\u3001\u5BA3\u8BB2\u548C\u4E3B\u52A8\u8054\u7CFB\u4F60\u7684\u9762\u8BD5\u5B98\u3002",
        same: "\u540E\u7EED\u8282\u594F\u4E0E\u5C97\u4F4D\u9700\u6C42\u63A5\u8FD1\uFF1A\u76F4\u63A5\u5C55\u793A\u4F60\u7684\u7ECF\u5386\u5373\u53EF\u3002",
        drain: "\u5F80\u540E\u6295\u9012\u4F1A\u6301\u7EED\u6D88\u8017\uFF1A\u96C6\u4E2D\u6295\u5C11\u6570\u5339\u914D\u5C97\u4F4D\uFF0C\u522B\u5E7F\u6492\u3002",
        control: "\u5BF9\u65B9\u8981\u6C42\u53EF\u80FD\u62AC\u9AD8\uFF1A\u5148\u8865\u5C97\u4F4D\u6700\u786C\u7684\u90A3\u9879\u8981\u6C42\u3002",
        controlled: "\u9009\u62E9\u6743\u4ECD\u5728\u4F60\u624B\u91CC\uFF1A\u653E\u6162\u4E00\u70B9\uFF0C\u4E0D\u5FC5\u6025\u7740\u8868\u6001\u3002"
      },
      dispute: {
        generate: "\u540E\u9762\u7684\u8F6C\u673A\u53EF\u80FD\u6765\u81EA\u7B2C\u4E09\u65B9\u6216\u65B0\u7684\u51ED\u8BC1\uFF1A\u53EF\u4EE5\u5148\u7EA6\u4E00\u6B21\u975E\u6B63\u5F0F\u6C9F\u901A\u3002",
        same: "\u540E\u7EED\u53CC\u65B9\u8FD8\u6709\u8C08\u7684\u7A7A\u95F4\uFF1A\u628A\u5171\u540C\u76EE\u6807\u5199\u6E05\u695A\u518D\u8C08\u6761\u4EF6\u3002",
        drain: "\u7EE7\u7EED\u7EA0\u7F20\u6D88\u8017\u66F4\u5927\uFF1A\u5148\u8BBE\u6B62\u635F\u70B9\uFF0C\u628A\u7CBE\u529B\u7559\u7ED9\u4E0B\u4E00\u6B65\u3002",
        control: "\u540E\u9762\u5BF9\u65B9\u59FF\u6001\u4ECD\u5F3A\uFF1A\u4FDD\u7559\u4E66\u9762\u8BB0\u5F55\uFF0C\u5FC5\u8981\u65F6\u518D\u627E\u7B2C\u4E09\u65B9\u3002",
        controlled: "\u5C40\u9762\u8FD8\u7531\u4F60\u638C\u63E1\uFF1A\u7ED9\u5BF9\u65B9\u7559\u53F0\u9636\uFF0C\u6362\u53D6\u66F4\u597D\u7684\u7ED3\u679C\u3002"
      },
      seek: {
        generate: "\u540E\u9762\u53EF\u80FD\u6709\u4EBA\u4E3B\u52A8\u63D0\u4F9B\u7EBF\u7D22\uFF1A\u7559\u610F\u6765\u7535\u3001\u6D88\u606F\u548C\u6700\u8FD1\u6765\u8FC7\u7684\u719F\u4EBA\u3002",
        same: "\u7EBF\u7D22\u53EF\u80FD\u5C31\u5728\u719F\u6089\u7684\u8303\u56F4\u91CC\uFF1A\u5148\u95EE\u5171\u540C\u8BA4\u8BC6\u7684\u4EBA\u3002",
        drain: "\u5BFB\u627E\u4F1A\u62D6\u5F97\u8F83\u4E45\uFF1A\u628A\u4EBA\u529B\u5206\u4E24\u7EC4\uFF0C\u4E00\u7EC4\u8054\u7EDC\u4E00\u7EC4\u6CBF\u8DEF\u7EBF\u627E\u3002",
        control: "\u81EA\u884C\u5BFB\u627E\u96BE\u5EA6\u504F\u5927\uFF1A\u5C3D\u5FEB\u8054\u7CFB\u8B66\u65B9\u548C\u6B63\u89C4\u6E20\u9053\u3002",
        controlled: "\u65B9\u5411\u4ECD\u5927\u81F4\u5728\u4F60\u5224\u65AD\u7684\u8303\u56F4\u5185\uFF1A\u6309\u5148\u524D\u7EBF\u7D22\u9010\u4E00\u6838\u5B9E\u3002"
      }
    };
    function changeByRelation(relation, subject) {
      var map = SUBJECT_CHANGE_READ[subject] || {};
      return map[relation] || "";
    }
    function read(subject, castResult) {
      if (!castResult) return null;
      var meta = SUBJECT_READ[subject] || SUBJECT_READ.travel;
      var bodyImage = castResult.body.image || {};
      var useImage = castResult.use.image || {};
      var sections = [];
      sections.push({
        title: "\u4F53\u7528",
        body: "\u95EE\u300C" + meta.title + "\u300D\uFF1A\u4F53\u5366" + castResult.body.name + "\uFF08" + castResult.body.elementName + "\uFF0C" + (bodyImage.quality || "") + "\uFF09\uFF0C\u7528\u5366" + castResult.use.name + "\uFF08" + castResult.use.elementName + "\uFF0C" + (useImage.quality || "") + "\uFF09\uFF1B" + castResult.relationName + "\u3002",
        evidence: "\u4F53\u5366" + castResult.body.name + "\uFF08" + castResult.body.elementName + "\uFF09\xB7 \u7528\u5366" + castResult.use.name + "\uFF08" + castResult.use.elementName + "\uFF09"
      });
      sections.push({
        title: meta.field,
        body: judgeByRelation(castResult.relation, subject),
        evidence: "\u52A8\u723B\u5728" + (castResult.movingInLower ? "\u4E0B\u5366" : "\u4E0A\u5366") + "\uFF0C\u7B2C" + castResult.moving + "\u723B"
      });
      if (castResult.bianRelationName) {
        sections.push({
          title: "\u540E\u7EED\u53D8\u5316",
          body: castResult.bianRelationName + "\uFF1A" + changeByRelation(castResult.bianRelation, subject),
          evidence: "\u53D8\u5366" + (castResult.bian ? castResult.bian.name : "")
        });
      }
      var movingHint = {
        lost: "\u7EBF\u7D22\u51FA\u73B0\u7684\u5FEB\u6162\uFF1A\u52A8\u723B\u5904\u662F\u53D8\u5316\u70B9\uFF0C\u4F18\u5148\u4ECE\u6700\u8FD1\u53D8\u52A8\u8FC7\u7684\u6536\u7EB3\u4F4D\u7F6E\u627E\u8D77\u3002",
        travel: "\u884C\u7A0B\u8282\u594F\uFF1A\u52A8\u723B\u4F4D\u7F6E\u63D0\u9192\u51FA\u53D1\u524D\u540E\u54EA\u4E9B\u73AF\u8282\u66F4\u5BB9\u6613\u53D1\u751F\u53D8\u5316\u3002",
        exam: "\u4E34\u573A\u8282\u594F\uFF1A\u52A8\u723B\u4F4D\u7F6E\u63D0\u9192\u7B54\u9898\u6216\u590D\u4E60\u4E2D\u5BB9\u6613\u88AB\u6253\u65AD\u7684\u73AF\u8282\u3002",
        job: "\u673A\u4F1A\u8282\u594F\uFF1A\u52A8\u723B\u4F4D\u7F6E\u5BF9\u5E94\u6D88\u606F\u63A8\u8FDB\u6700\u5FEB\u6216\u6700\u5BB9\u6613\u5361\u4F4F\u7684\u4E00\u73AF\u3002",
        dispute: "\u6C9F\u901A\u8282\u594F\uFF1A\u52A8\u723B\u4F4D\u7F6E\u63D0\u9192\u5206\u6B67\u6700\u5BB9\u6613\u6269\u5927\u7684\u90A3\u4E2A\u8BDD\u9898\u3002",
        seek: "\u7EBF\u7D22\u8282\u594F\uFF1A\u52A8\u723B\u4F4D\u7F6E\u63D0\u793A\u4FE1\u606F\u53EF\u80FD\u4ECE\u54EA\u4E2A\u65B9\u5411\u5148\u51FA\u73B0\u3002"
      }[subject] || "";
      sections.push({
        title: "\u65F6\u673A\u8282\u594F",
        body: (castResult.movingInLower ? "\u52A8\u723B\u5728\u4E0B\u5366\uFF0C\u53D8\u5316\u4ECE\u5185\u5728\u6216\u8FD1\u5904\u5F00\u59CB\u3002" : "\u52A8\u723B\u5728\u4E0A\u5366\uFF0C\u53D8\u5316\u66F4\u5BB9\u6613\u4ECE\u5916\u90E8\u6216\u8FDC\u5904\u51FA\u73B0\u3002") + movingHint,
        evidence: "\u7B2C" + castResult.moving + "\u723B\u52A8 \xB7 " + (castResult.movingInLower ? "\u4E0B\u5366" : "\u4E0A\u5366")
      });
      var directionAdvice = {
        lost: "\u53EF\u4F18\u5148\u5F80\u6B64\u65B9\u4F4D\u6216\u5BF9\u5E94\u7A7A\u95F4\u7684\u5E38\u89C1\u6536\u7EB3\u5904\u518D\u627E\u4E00\u904D\u3002",
        travel: "\u51FA\u53D1\u524D\u53EF\u628A\u6B64\u65B9\u4F4D\u4F5C\u4E3A\u5907\u9009\u8DEF\u7EBF\u6216\u76EE\u7684\u5730\u53C2\u8003\u3002",
        exam: "\u590D\u4E60\u65F6\u53EF\u4EE5\u4F18\u5148\u5B89\u6392\u8FD9\u4E2A\u65B9\u5411\u7684\u79D1\u76EE\u6216\u9898\u578B\u6A21\u5757\u3002",
        job: "\u6295\u9012\u4E0E\u6C9F\u901A\u53EF\u591A\u7559\u610F\u8FD9\u4E2A\u65B9\u5411\u7684\u673A\u4F1A\u6765\u6E90\u3002",
        dispute: "\u534F\u5546\u65F6\u53EF\u501F\u52A9\u6B64\u65B9\u5411\u4EE3\u8868\u7684\u7B2C\u4E09\u65B9\u6216\u573A\u5408\u63A8\u52A8\u6C9F\u901A\u3002",
        seek: "\u6392\u67E5\u7EBF\u7D22\u65F6\u53EF\u5148\u4ECE\u6B64\u65B9\u4F4D\u4E0E\u76F8\u5173\u5730\u70B9\u5165\u624B\u3002"
      }[subject] || "";
      sections.push({
        title: "\u53EF\u501F\u529B\u65B9\u4F4D",
        body: "\u4F53\u5366\u65B9\u4F4D\u6307\u5411" + (bodyImage.direction || "\u5185\u6536") + "\uFF0C\u7528\u5366\u65B9\u4F4D\u6307\u5411" + (useImage.direction || "\u5916\u5C55") + "\u3002" + directionAdvice,
        evidence: "\u4F53\u5366\u65B9\u4F4D " + (bodyImage.direction || "") + " \xB7 \u7528\u5366\u65B9\u4F4D " + (useImage.direction || "")
      });
      var actionMap = {
        lost: "\u5217\u51FA\u6700\u540E\u89C1\u5230\u7269\u54C1\u7684\u65F6\u95F4\u5730\u70B9\uFF1B\u6309\u8DEF\u7EBF\u4ECE\u8FD1\u5230\u8FDC\u6392\u67E5\uFF1B\u8BE2\u95EE\u53EF\u80FD\u4EE3\u6536\u6216\u501F\u7528\u7684\u4EBA\u3002",
        travel: "\u786E\u8BA4\u8BC1\u4EF6\u4E0E\u8F66\u7968\u4FE1\u606F\uFF1B\u51C6\u5907\u597D B \u65B9\u6848\uFF1B\u628A\u96C6\u5408\u65F6\u95F4\u63D0\u524D\u540C\u6B65\u540C\u884C\u4EBA\u3002",
        exam: "\u4F18\u5148\u8865\u6700\u5F31\u4E00\u79D1\uFF1B\u6309\u8003\u8BD5\u65F6\u95F4\u505A\u9650\u65F6\u6A21\u62DF\uFF1B\u8003\u524D\u4E00\u665A\u4FDD\u8BC1\u4F5C\u606F\u3002",
        job: "\u628A\u7B80\u5386\u5BF9\u5E94\u5C97\u4F4D\u8981\u6C42\u6539\u4E00\u7248\uFF1B\u51C6\u5907\u4E00\u4E2A\u5177\u4F53\u9879\u76EE\u6848\u4F8B\uFF1B\u9762\u8BD5\u540E\u53CA\u65F6\u590D\u76D8\u8BB0\u5F55\u3002",
        dispute: "\u6574\u7406\u4E66\u9762\u8BB0\u5F55\u4E0E\u51ED\u8BC1\uFF1B\u5148\u660E\u786E\u81EA\u5DF1\u7684\u5E95\u7EBF\uFF1B\u9009\u62E9\u4E00\u4E2A\u4E2D\u7ACB\u573A\u5408\u6C9F\u901A\u3002",
        seek: "\u5148\u8054\u7CFB\u8EAB\u8FB9\u6700\u53EF\u80FD\u77E5\u60C5\u7684\u4EBA\uFF1B\u4FDD\u5B58\u6700\u8FD1\u7167\u7247\u4E0E\u65F6\u95F4\u7EBF\uFF1B\u5FC5\u8981\u65F6\u7B2C\u4E00\u65F6\u95F4\u62A5\u8B66\u6C42\u52A9\u3002"
      }[subject] || "";
      sections.push({
        title: "\u884C\u52A8\u6E05\u5355",
        body: actionMap,
        evidence: "\u4E8B\u9879\uFF1A" + meta.title + " \xB7 \u4F53\u7528\u5173\u7CFB\uFF1A" + castResult.relationName
      });
      var cautionMap = {
        lost: "\u522B\u53EA\u5728\u6700\u663E\u773C\u7684\u4F4D\u7F6E\u53CD\u590D\u627E\uFF0C\u7ED9\u4E0D\u5E38\u52A8\u7684\u5730\u65B9\u7559\u51FA\u68C0\u67E5\u65F6\u95F4\u3002",
        travel: "\u522B\u628A\u884C\u7A0B\u6392\u5F97\u8FC7\u6EE1\uFF0C\u7ED9\u4EA4\u901A\u4E0E\u4E34\u65F6\u53D8\u5316\u7559\u7F13\u51B2\u3002",
        exam: "\u522B\u4E34\u65F6\u6362\u6389\u5DF2\u7ECF\u7A33\u5B9A\u7684\u590D\u4E60\u65B9\u6CD5\uFF0C\u4FDD\u6301\u8282\u594F\u66F4\u91CD\u8981\u3002",
        job: "\u522B\u4E00\u6B21\u6295\u9012\u94FA\u5F97\u592A\u6563\uFF0C\u96C6\u4E2D\u7CBE\u529B\u5728\u5339\u914D\u5EA6\u9AD8\u7684\u673A\u4F1A\u4E0A\u3002",
        dispute: "\u522B\u5728\u60C5\u7EEA\u6700\u6FC0\u52A8\u65F6\u56DE\u5E94\uFF0C\u91CD\u8981\u6C9F\u901A\u7559\u4E66\u9762\u8BB0\u5F55\u3002",
        seek: "\u522B\u72EC\u81EA\u6F2B\u65E0\u76EE\u7684\u5730\u5BFB\u627E\uFF0C\u53CA\u65F6\u8BA9\u5BB6\u4EBA\u4E0E\u6B63\u89C4\u6E20\u9053\u4E00\u8D77\u53C2\u4E0E\u3002"
      }[subject] || "";
      sections.push({
        title: "\u9700\u8981\u7559\u610F",
        body: cautionMap,
        evidence: "\u52A8\u723B\u7B2C" + castResult.moving + "\u723B \xB7 \u53D8\u5366" + (castResult.bian ? castResult.bian.name : "")
      });
      return {
        subject,
        title: meta.title,
        ben: castResult.ben,
        bian: castResult.bian,
        hu: castResult.hu,
        moving: castResult.moving,
        movingInLower: castResult.movingInLower,
        body: castResult.body,
        use: castResult.use,
        relationName: castResult.relationName,
        sections,
        symbols: [
          { label: "\u4F53\u5366\u65B9\u4F4D", value: bodyImage.direction || "" },
          { label: "\u7528\u5366\u65B9\u4F4D", value: useImage.direction || "" },
          { label: "\u4F53\u5366\u8C61\u4E49", value: bodyImage.quality || "" },
          { label: "\u7528\u5366\u8C61\u4E49", value: useImage.quality || "" }
        ],
        lunar: castResult.lunar,
        numbers: castResult.numbers
      };
    }
    module.exports = {
      read,
      SUBJECT_READ,
      judgeByRelation
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/name/strokes-extra.js
var require_strokes_extra = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/name/strokes-extra.js"(exports, module) {
    var CHARS = "\u4E02\u4E04\u4E05\u4E06\u4E0F\u4E12\u4E17\u4E1F\u4E20\u4E21\u4E23\u4E26\u4E29\u4E2C\u4E2E\u4E2F\u4E31\u4E33\u4E35\u4E37\u4E3A\u4E3C\u4E3E\u4E40\u4E41\u4E42\u4E44\u4E46\u4E4A\u4E51\u4E52\u4E53\u4E55\u4E57\u4E5A\u4E5B\u4E61\u4E62\u4E63\u4E64\u4E65\u4E67\u4E68\u4E6A\u4E6B\u4E6C\u4E6D\u4E6E\u4E6F\u4E72\u4E74\u4E75\u4E76\u4E77\u4E78\u4E79\u4E7A\u4E7B\u4E7C\u4E7D\u4E7F\u4E80\u4E81\u4E82\u4E83\u4E84\u4E85\u4E87\u4E8A\u4E90\u4E96\u4E97\u4E99\u4E9C\u4E9D\u4E9E\u4EA0\u4EA3\u4EAA\u4EAF\u4EB0\u4EB1\u4EB4\u4EB6\u4EB7\u4EB8\u4EB9\u4EBB\u4EBC\u4EBD\u4EBE\u4EC8\u4ECC\u4ECF\u4ED0\u4ED2\u4EDA\u4EDB\u4EDC\u4EE0\u4EE2\u4EE6\u4EE7\u4EE8\u4EE9\u4EEB\u4EED\u4EEE\u4EEF\u4EF1\u4EF4\u4EF8\u4EF9\u4EFA\u4EFC\u4EFE\u4F00\u4F02\u4F03\u4F04\u4F05\u4F06\u4F07\u4F08\u4F0B\u4F0C\u4F12\u4F13\u4F14\u4F15\u4F16\u4F19\u4F1C\u4F1D\u4F21\u4F22\u4F23\u4F28\u4F29\u4F2A\u4F2C\u4F2D\u4F2E\u4F31\u4F33\u4F35\u4F37\u4F39\u4F3B\u4F3E\u4F3F\u4F40\u4F41\u4F42\u4F44\u4F45\u4F47\u4F48\u4F49\u4F4A\u4F4B\u4F4C\u4F52\u4F54\u4F56\u4F60\u4F61\u4F62\u4F64\u4F66\u4F67\u4F68\u4F6A\u4F6B\u4F6D\u4F6E\u4F71\u4F72\u4F75\u4F77\u4F78\u4F79\u4F7A\u4F7D\u4F80\u4F81\u4F82\u4F85\u4F86\u4F87\u4F8A\u4F8C\u4F8E\u4F90\u4F92\u4F93\u4F95\u4F96\u4F98\u4F99\u4F9A\u4F9C\u4F9E\u4F9F\u4FA1\u4FA2\u4FA4\u4FAB\u4FAD\u4FB0\u4FB1\u4FB2\u4FB3\u4FB4\u4FB6\u4FB7\u4FB8\u4FB9\u4FBA\u4FBB\u4FBC\u4FBD\u4FBE\u4FC0\u4FC1\u4FC2\u4FC6\u4FC7\u4FC8\u4FC9\u4FCB\u4FCC\u4FCD\u4FD2\u4FD3\u4FD4\u4FD5\u4FD6\u4FD9\u4FDB\u4FE0\u4FE2\u4FE4\u4FE5\u4FE7\u4FEB\u4FEC\u4FF0\u4FF2\u4FF4\u4FF5\u4FF6\u4FF7\u4FF9\u4FFB\u4FFC\u4FFD\u4FFF\u5000\u5001\u5002\u5003\u5004\u5005\u5006\u5007\u5008\u5009\u500A\u500B\u500E\u5010\u5011\u5013\u5015\u5016\u5017\u501B\u501D\u501E\u5020\u5022\u5023\u5024\u5027\u502B\u502F\u5030\u5031\u5032\u5033\u5034\u5035\u5036\u5037\u5038\u5039\u503B\u503C\u503D\u503F\u5040\u5041\u5042\u5044\u5045\u5046\u5049\u504A\u504B\u504D\u5050\u5051\u5052\u5053\u5054\u5056\u5057\u5058\u5059\u505B\u505D\u505E\u505F\u5060\u5061\u5062\u5063\u5064\u5066\u5067\u5068\u5069\u506A\u506B\u506D\u506E\u506F\u5070\u5071\u5072\u5073\u5074\u5075\u5078\u5079\u507A\u507C\u507D\u5081\u5082\u5083\u5084\u5086\u5087\u5089\u508A\u508B\u508C\u508E\u508F\u5090\u5091\u5092\u5093\u5094\u5095\u5096\u5097\u5098\u5099\u509A\u509B\u509C\u509D\u509E\u509F\u50A0\u50A1\u50A2\u50A3\u50A4\u50A6\u50AA\u50AB\u50AD\u50AE\u50AF\u50B0\u50B1\u50B3\u50B4\u50B5\u50B6\u50B7\u50B8\u50B9\u50BC\u50BD\u50BE\u50BF\u50C0\u50C1\u50C2\u50C3\u50C4\u50C5\u50C6\u50C7\u50C8\u50C9\u50CA\u50CB\u50CC\u50CD\u50CE\u50D0\u50D1\u50D2\u50D3\u50D4\u50D5\u50D7\u50D8\u50D9\u50DB\u50DC\u50DD\u50DE\u50DF\u50E0\u50E1\u50E2\u50E3\u50E4\u50E5\u50E8\u50E9\u50EA\u50EB\u50EF\u50F0\u50F1\u50F2\u50F3\u50F4\u50F6\u50F7\u50F8\u50F9\u50FA\u50FC\u50FD\u50FE\u50FF\u5100\u5101\u5102\u5103\u5104\u5105\u5108\u5109\u510A\u510C\u510D\u510E\u510F\u5110\u5111\u5113\u5114\u5115\u5116\u5117\u5118\u5119\u511A\u511B\u511C\u511D\u511E\u511F\u5120\u5122\u5123\u5124\u5125\u5126\u5127\u5128\u5129\u512A\u512B\u512C\u512D\u512E\u512F\u5130\u5131\u5132\u5133\u5134\u5135\u5136\u5137\u5138\u5139\u513A\u513B\u513C\u513D\u513E\u5142\u5147\u514A\u514C\u514E\u514F\u5150\u5152\u5153\u5157\u5158\u5159\u515B\u515D\u515E\u515F\u5160\u5161\u5163\u5164\u5166\u5167\u5169\u516A\u516F\u5172\u517A\u517E\u517F\u5182\u5183\u5184\u5186\u5187\u518A\u518B\u518C\u518E\u518F\u5190\u5191\u5193\u5194\u5196\u5198\u519A\u519D\u519E\u519F\u51A1\u51A3\u51A6\u51A7\u51A8\u51A9\u51AA\u51AB\u51AD\u51AE\u51B4\u51B8\u51B9\u51BA\u51BE\u51BF\u51C1\u51C2\u51C3\u51C5\u51C8\u51CA\u51CD\u51CE\u51D0\u51D2\u51D3\u51D4\u51D5\u51D6\u51D7\u51D8\u51D9\u51DA\u51DC\u51DE\u51DF\u51E2\u51E3\u51E5\u51E6\u51E7\u51E8\u51E9\u51EA\u51EC\u51EE\u51F1\u51F2\u51F4\u51F5\u51F7\u51FC\u51FE\u5202\u5204\u5205\u5209\u520B\u520C\u520F\u5210\u5213\u5214\u5215\u521C\u521E\u521F\u5221\u5222\u5223\u5225\u5226\u5227\u522A\u522C\u522F\u5231\u5232\u5234\u5235\u523C\u523E\u5241\u5244\u5245\u5246\u5247\u5248\u5249\u524B\u524E\u524F\u5252\u5253\u5255\u5257\u5258\u5259\u525A\u525B\u525D\u525F\u5260\u5262\u5263\u5264\u5266\u5268\u526B\u526C\u526D\u526E\u5270\u5271\u5273\u5274\u5275\u5276\u5277\u5278\u5279\u527A\u527B\u527C\u527E\u527F\u5280\u5283\u5284\u5285\u5286\u5287\u5289\u528A\u528B\u528C\u528D\u528E\u528F\u5291\u5292\u5294\u5295\u5296\u5297\u5298\u5299\u529A\u529C\u52A4\u52A5\u52A6\u52A7\u52AE\u52AF\u52B0\u52B4\u52B5\u52B6\u52B7\u52B8\u52B9\u52BA\u52BB\u52BC\u52BD\u52C0\u52C1\u52C2\u52C4\u52C5\u52C6\u52C8\u52CA\u52CC\u52CD\u52CE\u52CF\u52D1\u52D3\u52D4\u52D5\u52D7\u52D9\u52DA\u52DB\u52DC\u52DD\u52DE\u52E0\u52E1\u52E2\u52E3\u52E5\u52E6\u52E7\u52E8\u52E9\u52EA\u52EB\u52EC\u52ED\u52EE\u52EF\u52F1\u52F2\u52F3\u52F4\u52F5\u52F6\u52F7\u52F8\u52F9\u52FB\u52FC\u52FD\u5301\u5302\u5303\u5304\u5306\u5307\u5309\u530A\u530B\u530C\u530E\u5311\u5312\u5313\u5314\u5318\u531A\u531B\u531C\u531E\u531F\u5322\u5324\u5325\u5327\u5328\u5329\u532B\u532C\u532D\u532F\u5330\u5331\u5332\u5333\u5334\u5335\u5336\u5337\u5338\u533C\u533D\u5340\u5342\u5344\u5346\u534B\u534C\u534D\u5350\u5354\u5358\u5359\u535B\u535D\u5365\u5368\u5369\u536A\u536C\u536D\u5372\u5376\u5379\u537B\u537C\u537D\u537E\u5380\u5381\u5383\u5387\u5388\u538A\u538E\u538F\u5390\u5391\u5392\u5393\u5394\u5396\u5397\u5399\u539B\u539C\u539E\u53A0\u53A1\u53A4\u53A7\u53AA\u53AB\u53AC\u53AD\u53AF\u53B0\u53B1\u53B2\u53B3\u53B4\u53B5\u53B7\u53B8\u53B9\u53BA\u53BC\u53BD\u53BE\u53C0\u53C1\u53C3\u53C4\u53C5\u53C6\u53C7\u53CE\u53CF\u53D0\u53D2\u53D3\u53D5\u53DA\u53DC\u53DD\u53DE\u53E1\u53E2\u53E7\u53F4\u53FA\u53FB\u53FC\u53FE\u53FF\u5400\u5402\u5405\u5407\u540B\u5414\u5416\u5418\u5419\u541A\u541C\u5422\u5424\u5425\u542A\u5430\u5433\u5436\u5437\u543A\u543D\u543F\u5441\u5442\u5444\u5445\u5447\u5449\u544A\u544C\u544D\u544E\u544F\u5451\u5454\u545A\u545D\u545E\u545F\u5460\u5461\u5463\u5465\u5467\u5469\u546A\u546B\u546C\u546D\u546E\u546F\u5470\u5474\u5479\u547A\u547E\u547F\u5481\u5483\u5485\u5487\u5488\u5489\u548A\u548D\u5491\u5492\u5493\u5495\u5496\u5497\u5498\u549A\u549C\u549D\u549E\u549F\u54A0\u54A1\u54A2\u54A5\u54AE\u54B0\u54B2\u54B5\u54B6\u54B7\u54B9\u54BA\u54BC\u54BE\u54C3\u54C5\u54CA\u54CB\u54CE\u54CF\u54D0\u54D6\u54D8\u54DA\u54DB\u54DE\u54DF\u54E0\u54E1\u54E2\u54E3\u54E4\u54EB\u54EC\u54EF\u54F0\u54F1\u54F4\u54F5\u54F6\u54F7\u54F8\u54F9\u54FB\u54FE\u5500\u5502\u5503\u5504\u5505\u5508\u550A\u550B\u550C\u550D\u550E\u5512\u5513\u5514\u5515\u5516\u5517\u5518\u5519\u551A\u551B\u551C\u551D\u551E\u551F\u5521\u5522\u5523\u5525\u5526\u5527\u5528\u5529\u552B\u552D\u5532\u5534\u5535\u5536\u5538\u5539\u553A\u553B\u553D\u5540\u5542\u5545\u5547\u5548\u554B\u554C\u554D\u554E\u554F\u5551\u5552\u5553\u5554\u5557\u5558\u5559\u555A\u555B\u555D\u555E\u555F\u5560\u5562\u5563\u5564\u5565\u5566\u5568\u5569\u556A\u556B\u556F\u5570\u5571\u5572\u5573\u5574\u5575\u5576\u5577\u5579\u557A\u557D\u557F\u5585\u5586\u558C\u558D\u558E\u5590\u5592\u5593\u5595\u5596\u5597\u559A\u559B\u559E\u55A0\u55A1\u55A2\u55A3\u55A4\u55A5\u55A6\u55A8\u55A9\u55AA\u55AB\u55AC\u55AD\u55AE\u55AF\u55B0\u55B1\u55B2\u55B3\u55B4\u55B5\u55B6\u55B8\u55B9\u55BA\u55BB\u55BC\u55BF\u55C0\u55C1\u55C2\u55C3\u55C6\u55C7\u55C8\u55CA\u55CB\u55CE\u55CF\u55D0\u55D5\u55D7\u55D8\u55D9\u55DA\u55DB\u55DE\u55E0\u55E2\u55E5\u55E6\u55E7\u55E8\u55E9\u55EA\u55EC\u55ED\u55EE\u55EF\u55F0\u55F1\u55F2\u55F4\u55F5\u55F6\u55F8\u55F9\u55FA\u55FB\u55FC\u55FF\u5602\u5603\u5604\u5605\u5606\u5607\u560A\u560B\u560D\u5610\u5611\u5612\u5613\u5614\u5615\u5616\u5617\u5619\u561A\u561B\u561C\u561D\u561E\u5620\u5621\u5622\u5623\u5625\u5626\u5627\u5628\u5629\u562A\u562B\u562E\u562F\u5630\u5633\u5635\u5637\u5638\u563A\u563C\u563D\u563E\u5640\u5641\u5642\u5643\u5644\u5645\u5646\u5647\u5648\u5649\u564A\u564B\u564F\u5650\u5651\u5652\u5653\u5655\u5656\u5657\u5658\u5659\u565A\u565B\u565D\u565E\u565F\u5660\u5661\u5663\u5665\u5666\u5667\u566D\u566E\u566F\u5670\u5672\u5673\u5674\u5675\u5677\u5678\u5679\u567A\u567B\u567C\u567D\u567E\u567F\u5680\u5681\u5682\u5683\u5684\u5687\u5688\u5689\u568A\u568B\u568C\u568D\u568F\u5690\u5691\u5692\u5693\u5694\u5695\u5696\u5697\u5698\u5699\u569A\u569B\u569C\u569D\u569E\u569F\u56A0\u56A1\u56A2\u56A4\u56A5\u56A6\u56A7\u56A8\u56A9\u56AA\u56AB\u56AC\u56AD\u56AE\u56B0\u56B1\u56B2\u56B3\u56B4\u56B5\u56B6\u56B7\u56B8\u56B9\u56BA\u56BB\u56BD\u56BE\u56BF\u56C0\u56C1\u56C2\u56C3\u56C4\u56C5\u56C6\u56C7\u56C8\u56C9\u56CB\u56CC\u56CD\u56CE\u56CF\u56D0\u56D1\u56D2\u56D3\u56D4\u56D5\u56D6\u56D8\u56D9\u56DC\u56E3\u56E5\u56E6\u56E7\u56E8\u56E9\u56EA\u56EC\u56EE\u56EF\u56F2\u56F3\u56F6\u56F7\u56F8\u56FB\u56FC\u5700\u5701\u5702\u5705\u5707\u570B\u570C\u570D\u570E\u570F\u5710\u5711\u5712\u5713\u5714\u5715\u5716\u5717\u5718\u5719\u571A\u571B\u571D\u571E\u5720\u5721\u5722\u5724\u5725\u5726\u5727\u572B\u572E\u5731\u5732\u5734\u5735\u5736\u5737\u5738\u573C\u573D\u573F\u5741\u5743\u5744\u5745\u5746\u5748\u5749\u574B\u5752\u5753\u5754\u5755\u5756\u5758\u5759\u5762\u5763\u5765\u5767\u576C\u576E\u5770\u5771\u5772\u5774\u5775\u5778\u5779\u577A\u577D\u577E\u577F\u5780\u5781\u5783\u5785\u5787\u5788\u5789\u578A\u578D\u578E\u578F\u5790\u5791\u5794\u5795\u5796\u5797\u5798\u5799\u579A\u579C\u579D\u579E\u579F\u57A5\u57A8\u57AA\u57AC\u57AE\u57AF\u57B0\u57B1\u57B3\u57B4\u57B5\u57B6\u57B7\u57B9\u57BA\u57BB\u57BC\u57BD\u57BE\u57BF\u57C0\u57C1\u57C4\u57C5\u57C6\u57C7\u57C8\u57C9\u57CA\u57CC\u57CD\u57D0\u57D1\u57D3\u57D4\u57D5\u57D6\u57D7\u57DB\u57DC\u57DE\u57E1\u57E2\u57E3\u57E5\u57E6\u57E7\u57E8\u57E9\u57EA\u57EB\u57EC\u57EE\u57F0\u57F1\u57F2\u57F3\u57F5\u57F6\u57F7\u57FB\u57FC\u57FE\u57FF\u5801\u5803\u5804\u5805\u5808\u5809\u580A\u580C\u580D\u580E\u580F\u5810\u5812\u5813\u5814\u5816\u5817\u5818\u581A\u581B\u581C\u581D\u581F\u5822\u5823\u5825\u5826\u5827\u5828\u5829\u582B\u582C\u582D\u582E\u582F\u5831\u5832\u5833\u5834\u5836\u5837\u5838\u5839\u583A\u583B\u583C\u583D\u583E\u583F\u5840\u5841\u5842\u5843\u5844\u5845\u5846\u5847\u5848\u5849\u584A\u584B\u584E\u584F\u5850\u5852\u5853\u5855\u5856\u5857\u5859\u585A\u585B\u585C\u585D\u585F\u5860\u5861\u5862\u5863\u5864\u5866\u5867\u5868\u5869\u586A\u586B\u586C\u586D\u586E\u586F\u5870\u5871\u5872\u5873\u5874\u5875\u5876\u5877\u5878\u5879\u587A\u587B\u587C\u587D\u587F\u5882\u5884\u5886\u5887\u5888\u588A\u588B\u588C\u588D\u588E\u588F\u5890\u5891\u5894\u5895\u5896\u5897\u5898\u589A\u589B\u589C\u589D\u58A0\u58A1\u58A2\u58A3\u58A4\u58A5\u58A6\u58A7\u58AA\u58AB\u58AC\u58AD\u58AE\u58AF\u58B0\u58B1\u58B2\u58B3\u58B4\u58B5\u58B6\u58B7\u58B8\u58B9\u58BA\u58BB\u58BD\u58BE\u58BF\u58C0\u58C2\u58C3\u58C4\u58C6\u58C7\u58C8\u58C9\u58CA\u58CB\u58CC\u58CD\u58CE\u58CF\u58D0\u58D2\u58D3\u58D4\u58D6\u58D7\u58D8\u58D9\u58DA\u58DB\u58DC\u58DD\u58DE\u58DF\u58E0\u58E1\u58E2\u58E3\u58E5\u58E6\u58E7\u58E8\u58E9\u58EA\u58ED\u58EF\u58F1\u58F2\u58F4\u58F5\u58F7\u58F8\u58FA\u58FB\u58FC\u58FD\u58FE\u58FF\u5900\u5901\u5902\u5903\u5905\u5906\u5908\u5909\u590A\u590B\u590C\u590E\u5910\u5911\u5912\u5913\u5917\u5918\u591B\u591D\u591E\u5920\u5921\u5922\u5923\u5926\u5928\u592C\u5930\u5932\u5933\u5935\u5936\u593B\u593C\u593D\u593E\u593F\u5940\u5943\u5945\u5946\u594A\u594C\u594D\u5950\u5952\u5953\u5959\u595B\u595C\u595D\u595E\u595F\u5961\u5963\u5964\u5966\u5967\u5968\u5969\u596A\u596B\u596C\u596D\u596E\u596F\u5970\u5971\u5972\u5975\u5976\u5977\u597A\u597B\u597C\u597E\u597F\u5980\u5985\u5989\u598B\u598C\u598E\u598F\u5990\u5991\u5994\u5995\u5998\u599A\u599B\u599C\u599D\u599F\u59A0\u59A1\u59A2\u59A6\u59A7\u59AB\u59AC\u59AD\u59B0\u59B1\u59B3\u59B4\u59B5\u59B6\u59B7\u59B8\u59BA\u59BC\u59BD\u59BF\u59C0\u59C1\u59C2\u59C3\u59C4\u59C5\u59C7\u59C8\u59C9\u59CC\u59CD\u59CE\u59CF\u59D5\u59D6\u59D9\u59DB\u59DE\u59DF\u59E0\u59E1\u59E2\u59E4\u59E6\u59E7\u59E9\u59EA\u59EB\u59ED\u59EE\u59EF\u59F0\u59F1\u59F2\u59F3\u59F4\u59F5\u59F6\u59F7\u59F8\u59FA\u59FC\u59FD\u59FE\u5A00\u5A02\u5A0A\u5A0B\u5A0D\u5A0E\u5A0F\u5A10\u5A12\u5A14\u5A15\u5A16\u5A17\u5A19\u5A1A\u5A1B\u5A1D\u5A1E\u5A21\u5A22\u5A24\u5A26\u5A27\u5A28\u5A2A\u5A2B\u5A2C\u5A2D\u5A2E\u5A2F\u5A30\u5A33\u5A35\u5A37\u5A38\u5A39\u5A3A\u5A3B\u5A3D\u5A3E\u5A3F\u5A41\u5A42\u5A43\u5A44\u5A45\u5A47\u5A48\u5A4B\u5A4C\u5A4D\u5A4E\u5A4F\u5A50\u5A51\u5A52\u5A53\u5A54\u5A56\u5A57\u5A58\u5A59\u5A5B\u5A5C\u5A5D\u5A5E\u5A5F\u5A60\u5A61\u5A63\u5A64\u5A65\u5A66\u5A68\u5A69\u5A6B\u5A6C\u5A6D\u5A6E\u5A6F\u5A70\u5A71\u5A72\u5A73\u5A78\u5A79\u5A7B\u5A7C\u5A7D\u5A7E\u5A80\u5A81\u5A82\u5A83\u5A84\u5A85\u5A86\u5A87\u5A88\u5A89\u5A8A\u5A8B\u5A8C\u5A8D\u5A8E\u5A8F\u5A90\u5A91\u5A93\u5A94\u5A95\u5A96\u5A97\u5A98\u5A99\u5A9C\u5A9D\u5A9E\u5A9F\u5AA0\u5AA1\u5AA2\u5AA3\u5AA4\u5AA5\u5AA6\u5AA7\u5AA8\u5AA9\u5AAB\u5AAC\u5AAD\u5AAE\u5AAF\u5AB0\u5AB1\u5AB4\u5AB6\u5AB7\u5AB9\u5ABA\u5ABB\u5ABC\u5ABD\u5ABF\u5AC0\u5AC3\u5AC4\u5AC5\u5AC6\u5AC7\u5AC8\u5ACA\u5ACB\u5ACD\u5ACE\u5ACF\u5AD0\u5AD1\u5AD2\u5AD3\u5AD5\u5AD7\u5AD9\u5ADA\u5ADB\u5ADD\u5ADE\u5ADF\u5AE2\u5AE4\u5AE5\u5AE7\u5AE8\u5AEA\u5AEC\u5AED\u5AEE\u5AEF\u5AF0\u5AF2\u5AF3\u5AF4\u5AF5\u5AF6\u5AF7\u5AF8\u5AF9\u5AFA\u5AFB\u5AFC\u5AFD\u5AFE\u5AFF\u5B00\u5B01\u5B02\u5B03\u5B04\u5B05\u5B06\u5B07\u5B08\u5B0A\u5B0B\u5B0C\u5B0D\u5B0E\u5B0F\u5B10\u5B11\u5B12\u5B13\u5B14\u5B15\u5B18\u5B19\u5B1A\u5B1B\u5B1C\u5B1D\u5B1E\u5B1F\u5B20\u5B21\u5B22\u5B23\u5B24\u5B25\u5B26\u5B27\u5B28\u5B29\u5B2A\u5B2B\u5B2C\u5B2D\u5B2E\u5B2F\u5B30\u5B31\u5B33\u5B34\u5B35\u5B36\u5B38\u5B39\u5B3A\u5B3B\u5B3C\u5B3D\u5B3E\u5B3F\u5B41\u5B42\u5B43\u5B44\u5B45\u5B46\u5B47\u5B48\u5B49\u5B4A\u5B4B\u5B4C\u5B4D\u5B4E\u5B4F\u5B52\u5B53\u5B56\u5B5E\u5B60\u5B61\u5B67\u5B68\u5B6B\u5B6D\u5B6E\u5B6F\u5B72\u5B74\u5B76\u5B77\u5B78\u5B79\u5B7B\u5B7C\u5B7E\u5B7F\u5B80\u5B82\u5B86\u5B8A\u5B8D\u5B8E\u5B90\u5B91\u5B92\u5B94\u5B96\u5B9F\u5BA7\u5BA8\u5BA9\u5BAC\u5BAD\u5BAE\u5BAF\u5BB1\u5BB2\u5BB7\u5BBA\u5BBB\u5BBC\u5BC0\u5BC1\u5BC3\u5BC8\u5BC9\u5BCA\u5BCB\u5BCD\u5BCE\u5BCF\u5BD1\u5BD4\u5BD5\u5BD6\u5BD7\u5BD8\u5BD9\u5BDA\u5BDB\u5BDC\u5BE0\u5BE2\u5BE3\u5BE6\u5BE7\u5BE9\u5BEA\u5BEB\u5BEC\u5BED\u5BEF\u5BF1\u5BF2\u5BF3\u5BF4\u5BF5\u5BF6\u5BF7\u5BFD\u5BFE\u5C00\u5C02\u5C03\u5C05\u5C07\u5C08\u5C0B\u5C0C\u5C0D\u5C0E\u5C10\u5C12\u5C13\u5C15\u5C17\u5C19\u5C1A\u5C1B\u5C1E\u5C1F\u5C20\u5C21\u5C23\u5C26\u5C28\u5C29\u5C2A\u5C2B\u5C2D\u5C2E\u5C2F\u5C30\u5C32\u5C33\u5C34\u5C35\u5C36\u5C37\u5C43\u5C44\u5C46\u5C47\u5C4C\u5C4D\u5C52\u5C53\u5C54\u5C56\u5C57\u5C58\u5C5A\u5C5B\u5C5C\u5C5D\u5C5F\u5C62\u5C64\u5C67\u5C68\u5C69\u5C6A\u5C6B\u5C6C\u5C6D\u5C6E\u5C70\u5C72\u5C73\u5C74\u5C75\u5C76\u5C77\u5C78\u5C7A\u5C7B\u5C7C\u5C7D\u5C7E\u5C80\u5C83\u5C84\u5C85\u5C86\u5C87\u5C89\u5C8A\u5C8B\u5C8E\u5C8F\u5C92\u5C93\u5C95\u5C99\u5C9C\u5C9D\u5C9E\u5C9F\u5CA0\u5CA1\u5CA4\u5CA5\u5CA6\u5CA7\u5CA8\u5CAA\u5CAE\u5CAF\u5CB0\u5CB2\u5CB4\u5CB6\u5CB9\u5CBA\u5CBB\u5CBC\u5CBE\u5CC0\u5CC1\u5CC2\u5CC3\u5CC5\u5CC6\u5CC7\u5CC8\u5CC9\u5CCA\u5CCC\u5CCD\u5CCE\u5CCF\u5CD0\u5CD1\u5CD3\u5CD4\u5CD5\u5CD6\u5CD7\u5CD8\u5CDA\u5CDB\u5CDC\u5CDD\u5CDE\u5CDF\u5CE0\u5CE2\u5CE3\u5CE7\u5CE9\u5CEB\u5CEC\u5CEE\u5CEF\u5CF1\u5CF2\u5CF3\u5CF4\u5CF5\u5CF6\u5CF7\u5CF8\u5CF9\u5CFA\u5CFC\u5CFD\u5CFE\u5CFF\u5D00\u5D01\u5D04\u5D05\u5D08\u5D09\u5D0A\u5D0B\u5D0C\u5D0D\u5D0F\u5D10\u5D11\u5D12\u5D13\u5D15\u5D17\u5D18\u5D19\u5D1A\u5D1C\u5D1D\u5D1F\u5D20\u5D21\u5D22\u5D23\u5D25\u5D28\u5D2A\u5D2B\u5D2C\u5D2E\u5D2F\u5D30\u5D31\u5D32\u5D33\u5D35\u5D36\u5D37\u5D38\u5D39\u5D3A\u5D3B\u5D3C\u5D3F\u5D40\u5D41\u5D42\u5D43\u5D44\u5D45\u5D46\u5D48\u5D49\u5D4A\u5D4D\u5D4E\u5D4F\u5D50\u5D51\u5D52\u5D53\u5D54\u5D55\u5D56\u5D57\u5D59\u5D5A\u5D5C\u5D5E\u5D5F\u5D60\u5D61\u5D62\u5D63\u5D64\u5D65\u5D66\u5D67\u5D68\u5D6A\u5D6D\u5D6E\u5D70\u5D71\u5D72\u5D73\u5D75\u5D76\u5D77\u5D78\u5D79\u5D7A\u5D7B\u5D7C\u5D7D\u5D7E\u5D7F\u5D80\u5D81\u5D83\u5D84\u5D85\u5D86\u5D87\u5D88\u5D89\u5D8A\u5D8B\u5D8C\u5D8D\u5D8E\u5D8F\u5D90\u5D91\u5D92\u5D93\u5D94\u5D95\u5D96\u5D97\u5D98\u5D9A\u5D9B\u5D9C\u5D9E\u5D9F\u5DA0\u5DA1\u5DA2\u5DA3\u5DA4\u5DA5\u5DA6\u5DA7\u5DA8\u5DA9\u5DAA\u5DAB\u5DAC\u5DAD\u5DAE\u5DAF\u5DB0\u5DB1\u5DB2\u5DB3\u5DB4\u5DB5\u5DB6\u5DB8\u5DB9\u5DBA\u5DBB\u5DBC\u5DBD\u5DBE\u5DBF\u5DC0\u5DC1\u5DC2\u5DC3\u5DC4\u5DC5\u5DC6\u5DC7\u5DC8\u5DC9\u5DCA\u5DCB\u5DCC\u5DCE\u5DCF\u5DD0\u5DD1\u5DD2\u5DD3\u5DD4\u5DD5\u5DD6\u5DD7\u5DD8\u5DD9\u5DDA\u5DDC\u5DDF\u5DE0\u5DE3\u5DE4\u5DEA\u5DEC\u5DED\u5DEF\u5DF0\u5DF5\u5DF6\u5DF8\u5DF9\u5DFA\u5DFB\u5DFC\u5DFF\u5E00\u5E04\u5E07\u5E09\u5E0A\u5E0B\u5E0D\u5E0E\u5E12\u5E13\u5E17\u5E1E\u5E1F\u5E20\u5E21\u5E22\u5E23\u5E24\u5E25\u5E28\u5E29\u5E2A\u5E2B\u5E2C\u5E2F\u5E30\u5E32\u5E33\u5E34\u5E35\u5E36\u5E39\u5E3A\u5E3E\u5E3F\u5E40\u5E41\u5E43\u5E46\u5E47\u5E48\u5E49\u5E4A\u5E4B\u5E4D\u5E4E\u5E4F\u5E50\u5E51\u5E52\u5E53\u5E56\u5E57\u5E58\u5E59\u5E5A\u5E5B\u5E5C\u5E5D\u5E5F\u5E60\u5E63\u5E64\u5E65\u5E66\u5E67\u5E68\u5E69\u5E6A\u5E6B\u5E6C\u5E6D\u5E6E\u5E6F\u5E70\u5E71\u5E75\u5E76\u5E77\u5E79\u5E7E\u5E81\u5E82\u5E83\u5E85\u5E88\u5E89\u5E8C\u5E8D\u5E8E\u5E92\u5E98\u5E9B\u5E9D\u5EA1\u5EA2\u5EA3\u5EA4\u5EA8\u5EA9\u5EAA\u5EAB\u5EAC\u5EAE\u5EAF\u5EB0\u5EB1\u5EB2\u5EB4\u5EBA\u5EBB\u5EBC\u5EBD\u5EBF\u5EC0\u5EC1\u5EC2\u5EC3\u5EC4\u5EC5\u5EC6\u5EC7\u5EC8\u5ECB\u5ECC\u5ECD\u5ECE\u5ECF\u5ED0\u5ED4\u5ED5\u5ED7\u5ED8\u5ED9\u5EDA\u5EDC\u5EDD\u5EDE\u5EDF\u5EE0\u5EE1\u5EE2\u5EE3\u5EE4\u5EE5\u5EE6\u5EE7\u5EE9\u5EEB\u5EEC\u5EED\u5EEE\u5EEF\u5EF0\u5EF1\u5EF2\u5EF3\u5EF4\u5EF5\u5EF8\u5EF9\u5EFB\u5EFC\u5EFD\u5EFE\u5F05\u5F06\u5F07\u5F09\u5F0C\u5F0D\u5F0E\u5F10\u5F12\u5F14\u5F16\u5F19\u5F1A\u5F1C\u5F1D\u5F1E\u5F21\u5F22\u5F23\u5F24\u5F28\u5F2A\u5F2B\u5F2C\u5F2E\u5F30\u5F32\u5F33\u5F34\u5F35\u5F36\u5F37\u5F38\u5F3B\u5F3D\u5F3E\u5F3F\u5F41\u5F42\u5F43\u5F44\u5F45\u5F46\u5F47\u5F48\u5F49\u5F4A\u5F4B\u5F4C\u5F4D\u5F4E\u5F4F\u5F50\u5F51\u5F54\u5F59\u5F5A\u5F5B\u5F5C\u5F5E\u5F5F\u5F60\u5F61\u5F63\u5F65\u5F67\u5F68\u5F6B\u5F6E\u5F6F\u5F72\u5F74\u5F75\u5F76\u5F78\u5F7A\u5F7D\u5F7E\u5F7F\u5F83\u5F86\u5F8D\u5F8E\u5F8F\u5F91\u5F93\u5F94\u5F96\u5F9A\u5F9B\u5F9D\u5F9E\u5F9F\u5FA0\u5FA2\u5FA3\u5FA4\u5FA5\u5FA6\u5FA7\u5FA9\u5FAB\u5FAC\u5FAF\u5FB0\u5FB1\u5FB2\u5FB3\u5FB4\u5FB6\u5FB8\u5FB9\u5FBA\u5FBB\u5FBE\u5FBF\u5FC0\u5FC1\u5FC2\u5FC4\u5FC7\u5FC8\u5FCA\u5FCB\u5FCE\u5FD3\u5FD4\u5FD5\u5FDA\u5FDB\u5FDC\u5FDE\u5FDF\u5FE2\u5FE3\u5FE5\u5FE6\u5FE8\u5FE9\u5FEC\u5FEF\u5FF0\u5FF2\u5FF3\u5FF4\u5FF6\u5FF7\u5FF9\u5FFA\u5FFC\u6007\u6008\u6009\u600B\u600C\u6010\u6011\u6013\u6017\u6018\u601A\u601E\u601F\u6022\u6023\u6024\u602C\u602D\u602E\u6030\u6031\u6032\u6033\u6034\u6036\u6037\u6038\u6039\u603A\u603D\u603E\u6040\u6044\u6045\u6046\u6047\u6048\u6049\u604A\u604C\u604E\u604F\u6051\u6053\u6054\u6056\u6057\u6058\u605B\u605C\u605E\u605F\u6060\u6061\u6065\u6066\u606E\u6071\u6072\u6074\u6075\u6077\u6079\u607E\u6080\u6081\u6082\u6085\u6086\u6087\u6088\u608A\u608B\u608E\u608F\u6090\u6091\u6093\u6095\u6097\u6098\u6099\u609C\u609E\u60A1\u60A2\u60A4\u60A5\u60A7\u60A9\u60AA\u60AE\u60B0\u60B3\u60B5\u60B6\u60B7\u60B9\u60BA\u60BD\u60BE\u60BF\u60C0\u60C1\u60C2\u60C3\u60C4\u60C7\u60C8\u60C9\u60CC\u60CD\u60CE\u60CF\u60D0\u60D2\u60D3\u60D4\u60D6\u60D7\u60D9\u60DB\u60DE\u60E1\u60E2\u60E3\u60E4\u60E5\u60E6\u60EA\u60F1\u60F2\u60F5\u60F7\u60F8\u60FB\u60FC\u60FD\u60FE\u60FF\u6102\u6103\u6104\u6105\u6107\u610A\u610B\u610C\u6110\u6111\u6112\u6113\u6114\u6116\u6117\u6118\u6119\u611B\u611C\u611D\u611E\u6121\u6122\u6123\u6125\u6128\u6129\u612A\u612C\u612D\u612E\u612F\u6130\u6131\u6132\u6133\u6134\u6135\u6136\u6137\u6138\u6139\u613A\u613B\u613C\u613D\u613E\u6140\u6141\u6142\u6143\u6144\u6145\u6146\u6147\u6149\u614B\u614D\u614E\u614F\u6150\u6152\u6153\u6154\u6156\u6157\u6158\u6159\u615A\u615B\u615C\u615E\u615F\u6160\u6161\u6163\u6164\u6165\u6166\u6169\u616A\u616B\u616C\u616D\u616E\u616F\u6171\u6172\u6173\u6174\u6176\u6178\u6179\u617A\u617B\u617C\u617D\u617E\u617F\u6180\u6181\u6182\u6183\u6184\u6185\u6186\u6187\u6188\u6189\u618A\u618C\u618D\u618F\u6190\u6191\u6192\u6193\u6195\u6196\u6197\u6198\u6199\u619A\u619B\u619C\u619E\u619F\u61A0\u61A1\u61A2\u61A3\u61A4\u61A5\u61A6\u61AA\u61AB\u61AD\u61AE\u61AF\u61B0\u61B1\u61B2\u61B3\u61B4\u61B5\u61B6\u61B8\u61B9\u61BA\u61BB\u61BC\u61BD\u61BF\u61C0\u61C1\u61C3\u61C4\u61C5\u61C6\u61C7\u61C9\u61CC\u61CD\u61CE\u61CF\u61D0\u61D3\u61D4\u61D5\u61D6\u61D7\u61D8\u61D9\u61DA\u61DB\u61DC\u61DD\u61DE\u61DF\u61E0\u61E1\u61E2\u61E3\u61E4\u61E5\u61E7\u61E8\u61E9\u61EA\u61EB\u61EC\u61ED\u61EE\u61EF\u61F0\u61F1\u61F2\u61F3\u61F4\u61F6\u61F7\u61F8\u61F9\u61FA\u61FB\u61FC\u61FD\u61FE\u6200\u6201\u6202\u6203\u6204\u6205\u6207\u6209\u6213\u6214\u6219\u621C\u621D\u621E\u6220\u6223\u6225\u6226\u6227\u6228\u6229\u622B\u622D\u622F\u6230\u6231\u6232\u6235\u6236\u6238\u6239\u623A\u623B\u623C\u6242\u6244\u6245\u6246\u624A\u624C\u624F\u6250\u6255\u6256\u6257\u6259\u625A\u625C\u625D\u625E\u625F\u6260\u6261\u6262\u6264\u6265\u6268\u6271\u6272\u6274\u6275\u6277\u6278\u627A\u627B\u627D\u6281\u6282\u6283\u6285\u6286\u6287\u6288\u628B\u628C\u628D\u628E\u628F\u6290\u6294\u6299\u629C\u629D\u629E\u62A3\u62A6\u62A7\u62A9\u62AA\u62AD\u62AE\u62AF\u62B0\u62B2\u62B3\u62B4\u62B6\u62B7\u62B8\u62BA\u62BE\u62C0\u62C1\u62C3\u62CB\u62CF\u62D1\u62D5\u62DD\u62DE\u62E0\u62E1\u62E4\u62EA\u62EB\u62F0\u62F2\u62F5\u62F8\u62F9\u62FA\u62FB\u6300\u6303\u6304\u6305\u6306\u630A\u630B\u630C\u630D\u630F\u6310\u6312\u6313\u6314\u6315\u6317\u6318\u6319\u631C\u6326\u6327\u6329\u632C\u632D\u632E\u6330\u6331\u6333\u6334\u6335\u6336\u6337\u6338\u633B\u633C\u633E\u633F\u6340\u6341\u6344\u6347\u6348\u634A\u6351\u6352\u6353\u6354\u6356\u6357\u6358\u6359\u635A\u635B\u635C\u635D\u6360\u6364\u6365\u6366\u6368\u636A\u636B\u636C\u636F\u6370\u6372\u6373\u6374\u6375\u6378\u6379\u637C\u637D\u637E\u637F\u6381\u6383\u6384\u6385\u6386\u638B\u638D\u6391\u6393\u6394\u6395\u6397\u6399\u639A\u639B\u639C\u639D\u639E\u639F\u63A1\u63A4\u63A6\u63AB\u63AD\u63AE\u63AF\u63B0\u63B1\u63B2\u63B5\u63B6\u63B9\u63BB\u63BD\u63BF\u63C0\u63C1\u63C2\u63C3\u63C5\u63C7\u63C8\u63CA\u63CB\u63CC\u63D1\u63D3\u63D4\u63D5\u63D7\u63D8\u63D9\u63DA\u63DB\u63DC\u63DD\u63DF\u63E2\u63E4\u63E5\u63E6\u63E7\u63E8\u63EB\u63EC\u63EE\u63EF\u63F0\u63F1\u63F3\u63F5\u63F7\u63F8\u63F9\u63FA\u63FB\u63FC\u63FE\u63FF\u6401\u6403\u6404\u6406\u6407\u6408\u6409\u640A\u640D\u640E\u6411\u6412\u6415\u6416\u6417\u6418\u6419\u641A\u641D\u641F\u6422\u6423\u6424\u6425\u6427\u6428\u6429\u642B\u642E\u642F\u6430\u6431\u6432\u6433\u6435\u6436\u6437\u6438\u6439\u643B\u643C\u643D\u643E\u643F\u6440\u6441\u6442\u6443\u6449\u644B\u644C\u644D\u644E\u644F\u6450\u6451\u6453\u6455\u6456\u6457\u6459\u645A\u645B\u645C\u645D\u645F\u6460\u6461\u6462\u6463\u6464\u6465\u6466\u6468\u646A\u646B\u646C\u646E\u646F\u6470\u6471\u6472\u6473\u6474\u6475\u6476\u6477\u647B\u647C\u647D\u647E\u647F\u6480\u6481\u6482\u6483\u6486\u6488\u6489\u648A\u648B\u648C\u648D\u648E\u648F\u6490\u6493\u6494\u6497\u6498\u649A\u649B\u649C\u649D\u649F\u64A0\u64A1\u64A2\u64A3\u64A5\u64A6\u64A7\u64A8\u64AA\u64AB\u64AF\u64B1\u64B2\u64B3\u64B4\u64B5\u64B6\u64B9\u64BB\u64BD\u64BE\u64BF\u64C1\u64C3\u64C4\u64C6\u64C7\u64C8\u64C9\u64CA\u64CB\u64CC\u64CF\u64D1\u64D3\u64D4\u64D5\u64D6\u64D9\u64DA\u64DB\u64DC\u64DD\u64DF\u64E0\u64E1\u64E3\u64E5\u64E7\u64E8\u64E9\u64EA\u64EB\u64EC\u64ED\u64EE\u64EF\u64F0\u64F1\u64F2\u64F3\u64F4\u64F5\u64F6\u64F7\u64F8\u64F9\u64FA\u64FB\u64FC\u64FD\u64FE\u64FF\u6501\u6502\u6503\u6504\u6505\u6506\u6507\u6508\u650A\u650B\u650C\u650D\u650E\u650F\u6510\u6511\u6513\u6514\u6515\u6516\u6517\u6519\u651A\u651B\u651C\u651D\u651E\u651F\u6520\u6521\u6522\u6523\u6524\u6526\u6527\u6528\u6529\u652A\u652C\u652D\u6530\u6531\u6532\u6533\u6535\u6537\u653A\u653C\u653D\u6540\u6541\u6542\u6543\u6544\u6546\u6547\u654A\u654B\u654D\u654E\u6550\u6552\u6553\u6554\u6557\u6558\u6559\u655A\u655C\u655F\u6560\u6561\u6564\u6565\u6567\u6568\u6569\u656A\u656D\u656E\u656F\u6571\u6573\u6574\u6575\u6576\u6578\u6579\u657A\u657B\u657C\u657D\u657E\u657F\u6580\u6581\u6582\u6583\u6584\u6585\u6586\u6588\u6589\u658A\u658D\u658E\u658F\u6592\u6594\u6595\u6596\u6598\u659A\u659D\u659E\u65A0\u65A2\u65A3\u65A6\u65A8\u65AA\u65AC\u65AE\u65B1\u65B2\u65B3\u65B4\u65B5\u65B6\u65B7\u65B8\u65BA\u65BB\u65BE\u65BF\u65C0\u65C2\u65C7\u65C8\u65C9\u65CA\u65CD\u65D0\u65D1\u65D3\u65D4\u65D5\u65D8\u65D9\u65DA\u65DB\u65DC\u65DD\u65DE\u65DF\u65E1\u65E2\u65E3\u65E4\u65EA\u65EB\u65EF\u65F2\u65F3\u65F4\u65F5\u65F8\u65F9\u65FB\u65FC\u65FD\u65FE\u65FF\u6601\u6604\u6605\u6607\u6608\u6609\u660B\u660D\u6610\u6611\u6612\u6616\u6617\u6618\u661A\u661B\u661C\u661E\u6621\u6622\u6623\u6624\u6626\u6629\u662A\u662B\u662C\u662E\u6630\u6632\u6633\u6637\u6638\u6639\u663A\u663B\u663D\u663F\u6640\u6642\u6644\u6645\u6646\u6647\u6648\u6649\u664A\u664D\u664E\u6650\u6651\u6658\u6659\u665B\u665C\u665D\u665E\u6660\u6662\u6663\u6665\u6667\u6669\u666A\u666B\u666C\u666D\u6671\u6672\u6673\u6675\u6678\u6679\u667B\u667C\u667D\u667F\u6680\u6681\u6683\u6685\u6686\u6688\u6689\u668A\u668B\u668D\u668E\u668F\u6690\u6692\u6693\u6694\u6695\u6698\u6699\u669A\u669B\u669C\u669E\u669F\u66A0\u66A1\u66A2\u66A3\u66A4\u66A5\u66A6\u66A9\u66AA\u66AB\u66AC\u66AD\u66AF\u66B0\u66B1\u66B2\u66B3\u66B5\u66B6\u66B7\u66B8\u66BA\u66BB\u66BC\u66BD\u66BF\u66C0\u66C1\u66C2\u66C3\u66C4\u66C5\u66C6\u66C7\u66C8\u66C9\u66CA\u66CB\u66CC\u66CD\u66CE\u66CF\u66D0\u66D1\u66D2\u66D3\u66D4\u66D5\u66D6\u66D7\u66D8\u66DA\u66DE\u66DF\u66E0\u66E1\u66E2\u66E3\u66E4\u66E5\u66E7\u66E8\u66EA\u66EB\u66EC\u66ED\u66EE\u66EF\u66F1\u66F5\u66F6\u66F8\u66FA\u66FB\u66FD\u6701\u6702\u6703\u6704\u6705\u6706\u6707\u670C\u670E\u670F\u6711\u6712\u6713\u6716\u6718\u6719\u671A\u671C\u671E\u6720\u6721\u6722\u6723\u6724\u6725\u6727\u6729\u672E\u6730\u6732\u6733\u6736\u6737\u6738\u6739\u673B\u673C\u673E\u673F\u6741\u6744\u6745\u6747\u674A\u674B\u674D\u6752\u6754\u6755\u6757\u6758\u6759\u675A\u675B\u675D\u6762\u6763\u6764\u6766\u6767\u676B\u676C\u676E\u6771\u6774\u6776\u6778\u6779\u677A\u677B\u677D\u6780\u6782\u6783\u6785\u6786\u6788\u678A\u678C\u678D\u678E\u678F\u6791\u6792\u6793\u6794\u6796\u6799\u679B\u679F\u67A0\u67A1\u67A4\u67A6\u67A7\u67A9\u67AC\u67AE\u67B1\u67B2\u67B4\u67B9\u67BA\u67BB\u67BC\u67BD\u67BE\u67BF\u67C0\u67C2\u67C5\u67C6\u67C7\u67C8\u67C9\u67CA\u67CB\u67CC\u67CD\u67CE\u67D0\u67D5\u67D6\u67D7\u67DB\u67DF\u67E1\u67E3\u67E4\u67E6\u67E7\u67E8\u67EA\u67EB\u67ED\u67EE\u67F2\u67F5\u67F6\u67F7\u67F8\u67F9\u67FA\u67FB\u67FC\u67FE\u6801\u6802\u6803\u6804\u6806\u680D\u6810\u6812\u6814\u6815\u6818\u6819\u681A\u681B\u681C\u681E\u681F\u6820\u6822\u6823\u6824\u6825\u6826\u6827\u6828\u682B\u682C\u682D\u682E\u682F\u6830\u6831\u6834\u6835\u6836\u683A\u683B\u683F\u6847\u684B\u684D\u684F\u6852\u6856\u6857\u6858\u6859\u685A\u685B\u685C\u685D\u685E\u685F\u686A\u686C\u686D\u686E\u686F\u6870\u6871\u6872\u6873\u6875\u6878\u6879\u687A\u687B\u687C\u687D\u687E\u687F\u6880\u6882\u6884\u6887\u6888\u6889\u688A\u688B\u688C\u688D\u688E\u6890\u6891\u6892\u6894\u6895\u6896\u6898\u6899\u689A\u689B\u689C\u689D\u689E\u689F\u68A0\u68A1\u68A3\u68A4\u68A5\u68A9\u68AA\u68AB\u68AC\u68AE\u68B1\u68B2\u68B4\u68B6\u68B7\u68B8\u68B9\u68BA\u68BB\u68BC\u68BD\u68BE\u68BF\u68C1\u68C3\u68C4\u68C5\u68C6\u68C7\u68C8\u68CA\u68CC\u68CE\u68CF\u68D0\u68D1\u68D3\u68D4\u68D6\u68D7\u68D9\u68DB\u68DC\u68DD\u68DE\u68DF\u68E1\u68E2\u68E4\u68E5\u68E6\u68E7\u68E8\u68E9\u68EA\u68EB\u68EC\u68ED\u68EF\u68F2\u68F3\u68F4\u68F6\u68F7\u68F8\u68FB\u68FD\u68FE\u68FF\u6900\u6902\u6903\u6904\u6906\u6907\u6908\u6909\u690A\u690C\u690F\u6911\u6913\u6914\u6915\u6916\u6917\u6918\u6919\u691A\u691B\u691C\u691D\u691E\u6921\u6922\u6923\u6925\u6926\u6927\u6928\u6929\u692A\u692B\u692C\u692E\u692F\u6931\u6932\u6933\u6935\u6936\u6937\u6938\u693A\u693B\u693C\u693E\u6940\u6941\u6943\u6944\u6945\u6946\u6947\u6948\u6949\u694A\u694B\u694C\u694D\u694E\u694F\u6950\u6951\u6952\u6953\u6955\u6956\u6958\u6959\u695B\u695C\u695F\u6961\u6962\u6964\u6965\u6967\u6968\u6969\u696A\u696C\u696D\u696F\u6970\u6972\u6973\u6974\u6975\u6976\u697A\u697B\u697D\u697E\u697F\u6980\u6981\u6982\u6983\u6985\u6989\u698A\u698B\u698C\u698E\u698F\u6990\u6991\u6992\u6993\u6996\u6997\u6999\u699A\u699D\u699E\u699F\u69A0\u69A1\u69A2\u69A3\u69A4\u69A5\u69A6\u69A9\u69AA\u69AC\u69AE\u69AF\u69B0\u69B2\u69B3\u69B5\u69B6\u69B8\u69B9\u69BA\u69BC\u69BD\u69BE\u69BF\u69C0\u69C2\u69C3\u69C4\u69C5\u69C6\u69C7\u69C8\u69C9\u69CB\u69CD\u69CF\u69D1\u69D2\u69D3\u69D4\u69D5\u69D6\u69D7\u69D8\u69D9\u69DA\u69DC\u69DD\u69DE\u69E1\u69E2\u69E3\u69E4\u69E5\u69E6\u69E7\u69E8\u69E9\u69EA\u69EB\u69EC\u69EE\u69EF\u69F0\u69F1\u69F3\u69F4\u69F5\u69F6\u69F7\u69F8\u69F9\u69FA\u69FB\u69FC\u69FE\u6A00\u6A01\u6A02\u6A03\u6A04\u6A05\u6A06\u6A07\u6A08\u6A09\u6A0B\u6A0C\u6A0D\u6A0E\u6A0F\u6A10\u6A11\u6A12\u6A13\u6A14\u6A15\u6A16\u6A19\u6A1A\u6A1B\u6A1C\u6A1D\u6A1E\u6A20\u6A22\u6A23\u6A24\u6A25\u6A26\u6A27\u6A29\u6A2B\u6A2C\u6A2D\u6A2E\u6A30\u6A32\u6A33\u6A34\u6A36\u6A37\u6A38\u6A39\u6A3A\u6A3B\u6A3C\u6A3F\u6A40\u6A41\u6A42\u6A43\u6A45\u6A46\u6A48\u6A49\u6A4A\u6A4B\u6A4C\u6A4D\u6A4E\u6A4F\u6A51\u6A52\u6A53\u6A54\u6A55\u6A56\u6A57\u6A5A\u6A5C\u6A5D\u6A5E\u6A5F\u6A60\u6A62\u6A63\u6A64\u6A66\u6A67\u6A68\u6A69\u6A6A\u6A6B\u6A6C\u6A6D\u6A6E\u6A6F\u6A70\u6A71\u6A72\u6A73\u6A74\u6A75\u6A76\u6A77\u6A78\u6A7A\u6A7B\u6A7D\u6A7E\u6A7F\u6A81\u6A82\u6A83\u6A85\u6A86\u6A87\u6A88\u6A89\u6A8A\u6A8B\u6A8C\u6A8D\u6A8F\u6A92\u6A93\u6A94\u6A95\u6A96\u6A98\u6A99\u6A9A\u6A9B\u6A9C\u6A9D\u6A9E\u6A9F\u6AA1\u6AA2\u6AA3\u6AA4\u6AA5\u6AA6\u6AA7\u6AA8\u6AAA\u6AAD\u6AAE\u6AAF\u6AB0\u6AB1\u6AB2\u6AB3\u6AB4\u6AB5\u6AB6\u6AB7\u6AB8\u6AB9\u6ABA\u6ABB\u6ABC\u6ABD\u6ABE\u6ABF\u6AC0\u6AC1\u6AC2\u6AC3\u6AC4\u6AC5\u6AC6\u6AC7\u6AC8\u6AC9\u6ACA\u6ACB\u6ACC\u6ACD\u6ACE\u6ACF\u6AD0\u6AD1\u6AD2\u6AD3\u6AD4\u6AD5\u6AD6\u6AD7\u6AD8\u6AD9\u6ADA\u6ADB\u6ADC\u6ADD\u6ADE\u6ADF\u6AE0\u6AE1\u6AE2\u6AE3\u6AE4\u6AE5\u6AE6\u6AE7\u6AE8\u6AE9\u6AEA\u6AEB\u6AEC\u6AED\u6AEE\u6AEF\u6AF0\u6AF1\u6AF2\u6AF3\u6AF4\u6AF5\u6AF6\u6AF7\u6AF8\u6AF9\u6AFA\u6AFB\u6AFC\u6AFD\u6AFE\u6AFF\u6B00\u6B01\u6B02\u6B03\u6B04\u6B05\u6B06\u6B07\u6B08\u6B09\u6B0A\u6B0B\u6B0C\u6B0D\u6B0E\u6B0F\u6B10\u6B11\u6B12\u6B13\u6B14\u6B15\u6B16\u6B17\u6B18\u6B19\u6B1A\u6B1B\u6B1C\u6B1D\u6B1E\u6B1F\u6B25\u6B26\u6B28\u6B29\u6B2A\u6B2B\u6B2C\u6B2D\u6B2E\u6B2F\u6B30\u6B31\u6B33\u6B34\u6B35\u6B36\u6B38\u6B3B\u6B3C\u6B3D\u6B3F\u6B40\u6B41\u6B42\u6B44\u6B45\u6B48\u6B4A\u6B4B\u6B4D\u6B4E\u6B4F\u6B50\u6B51\u6B52\u6B53\u6B54\u6B55\u6B56\u6B57\u6B58\u6B5A\u6B5B\u6B5C\u6B5D\u6B5E\u6B5F\u6B60\u6B61\u6B68\u6B69\u6B6B\u6B6C\u6B6D\u6B6E\u6B6F\u6B70\u6B71\u6B72\u6B73\u6B74\u6B75\u6B76\u6B77\u6B78\u6B7A\u6B7D\u6B7E\u6B7F\u6B80\u6B85\u6B88\u6B8C\u6B8E\u6B8F\u6B90\u6B91\u6B94\u6B95\u6B97\u6B98\u6B99\u6B9C\u6B9D\u6B9E\u6B9F\u6BA0\u6BA2\u6BA3\u6BA4\u6BA5\u6BA6\u6BA7\u6BA8\u6BA9\u6BAB\u6BAC\u6BAD\u6BAE\u6BAF\u6BB0\u6BB1\u6BB2\u6BB6\u6BB8\u6BB9\u6BBA\u6BBB\u6BBC\u6BBD\u6BBE\u6BC0\u6BC3\u6BC4\u6BC6\u6BC7\u6BC8\u6BC9\u6BCA\u6BCC\u6BCE\u6BD0\u6BD1\u6BD8\u6BDA\u6BDC\u6BDD\u6BDE\u6BDF\u6BE0\u6BE2\u6BE3\u6BE4\u6BE5\u6BE6\u6BE7\u6BE8\u6BE9\u6BEA\u6BEC\u6BED\u6BEE\u6BF0\u6BF1\u6BF2\u6BF4\u6BF6\u6BF7\u6BF8\u6BFA\u6BFB\u6BFC\u6BFE\u6BFF\u6C00\u6C01\u6C02\u6C03\u6C04\u6C08\u6C09\u6C0A\u6C0B\u6C0C\u6C0E\u6C12\u6C15\u6C16\u6C17\u6C18\u6C19\u6C1A\u6C1C\u6C1D\u6C1E\u6C1F\u6C20\u6C21\u6C22\u6C23\u6C25\u6C26\u6C27\u6C28\u6C29\u6C2A\u6C2B\u6C2C\u6C2D\u6C2E\u6C2F\u6C30\u6C31\u6C33\u6C35\u6C36\u6C37\u6C39\u6C3A\u6C3B\u6C3C\u6C3E\u6C3F\u6C43\u6C44\u6C45\u6C46\u6C48\u6C4B\u6C4C\u6C4D\u6C4E\u6C4F\u6C51\u6C52\u6C53\u6C56\u6C58\u6C59\u6C5A\u6C61\u6C62\u6C63\u6C65\u6C66\u6C67\u6C6B\u6C6C\u6C6D\u6C6E\u6C6F\u6C71\u6C73\u6C75\u6C77\u6C78\u6C7A\u6C7B\u6C7C\u6C7F\u6C80\u6C84\u6C87\u6C8A\u6C8B\u6C8D\u6C8E\u6C91\u6C92\u6C95\u6C96\u6C97\u6C98\u6C9A\u6C9C\u6C9D\u6C9E\u6CA0\u6CA2\u6CA8\u6CA9\u6CAC\u6CAF\u6CB0\u6CB4\u6CB5\u6CB6\u6CB7\u6CBA\u6CC0\u6CC1\u6CC2\u6CC3\u6CC6\u6CC7\u6CC8\u6CCB\u6CCD\u6CCE\u6CCF\u6CD1\u6CD2\u6CD8\u6CD9\u6CDA\u6CDC\u6CDD\u6CDF\u6CE4\u6CE6\u6CE7\u6CE9\u6CEC\u6CED\u6CF2\u6CF4\u6CF9\u6CFF\u6D00\u6D02\u6D03\u6D05\u6D06\u6D08\u6D09\u6D0A\u6D0D\u6D0F\u6D10\u6D11\u6D13\u6D14\u6D15\u6D16\u6D18\u6D1C\u6D1D\u6D1F\u6D20\u6D21\u6D22\u6D23\u6D24\u6D26\u6D28\u6D29\u6D2C\u6D2D\u6D2F\u6D30\u6D34\u6D36\u6D37\u6D38\u6D3A\u6D3F\u6D40\u6D42\u6D44\u6D49\u6D4C\u6D50\u6D55\u6D56\u6D57\u6D58\u6D5B\u6D5D\u6D5F\u6D61\u6D62\u6D64\u6D65\u6D67\u6D68\u6D6B\u6D6C\u6D6D\u6D70\u6D71\u6D72\u6D73\u6D75\u6D76\u6D79\u6D7A\u6D7B\u6D7D\u6D7E\u6D7F\u6D80\u6D81\u6D83\u6D84\u6D86\u6D87\u6D8A\u6D8B\u6D8D\u6D8F\u6D90\u6D92\u6D96\u6D97\u6D98\u6D99\u6D9A\u6D9C\u6DA2\u6DA5\u6DA7\u6DAC\u6DAD\u6DB0\u6DB1\u6DB3\u6DB4\u6DB6\u6DB7\u6DB9\u6DBA\u6DBB\u6DBC\u6DBD\u6DBE\u6DC1\u6DC2\u6DC3\u6DC8\u6DC9\u6DCA\u6DCD\u6DCE\u6DCF\u6DD0\u6DD2\u6DD3\u6DD4\u6DD5\u6DD7\u6DDA\u6DDB\u6DDC\u6DDF\u6DE2\u6DE3\u6DE5\u6DE7\u6DE8\u6DE9\u6DEA\u6DED\u6DEF\u6DF0\u6DF2\u6DF4\u6DF5\u6DF6\u6DF8\u6DFA\u6DFD\u6DFE\u6DFF\u6E00\u6E01\u6E02\u6E03\u6E04\u6E05\u6E06\u6E07\u6E08\u6E09\u6E0B\u6E0F\u6E12\u6E13\u6E15\u6E18\u6E19\u6E1B\u6E1C\u6E1E\u6E1F\u6E22\u6E26\u6E27\u6E28\u6E2A\u6E2C\u6E2E\u6E30\u6E31\u6E33\u6E35\u6E36\u6E37\u6E39\u6E3B\u6E3C\u6E3D\u6E3E\u6E3F\u6E40\u6E41\u6E42\u6E45\u6E46\u6E47\u6E48\u6E49\u6E4A\u6E4B\u6E4C\u6E4F\u6E50\u6E51\u6E52\u6E55\u6E57\u6E59\u6E5A\u6E5C\u6E5D\u6E5E\u6E60\u6E61\u6E62\u6E63\u6E64\u6E65\u6E66\u6E67\u6E68\u6E69\u6E6A\u6E6C\u6E6D\u6E6F\u6E70\u6E71\u6E72\u6E73\u6E74\u6E75\u6E76\u6E77\u6E78\u6E79\u6E7A\u6E7B\u6E7C\u6E7D\u6E80\u6E81\u6E82\u6E84\u6E86\u6E87\u6E88\u6E89\u6E8A\u6E8B\u6E8C\u6E8D\u6E8E\u6E91\u6E92\u6E93\u6E94\u6E95\u6E96\u6E97\u6E99\u6E9A\u6E9B\u6E9D\u6E9E\u6EA0\u6EA1\u6EA3\u6EA4\u6EA6\u6EA8\u6EA9\u6EAB\u6EAC\u6EAD\u6EAE\u6EB0\u6EB3\u6EB5\u6EB8\u6EB9\u6EBC\u6EBE\u6EBF\u6EC0\u6EC3\u6EC4\u6EC5\u6EC6\u6EC8\u6EC9\u6ECA\u6ECC\u6ECD\u6ECE\u6ED0\u6ED2\u6ED6\u6ED8\u6ED9\u6EDB\u6EDC\u6EDD\u6EDF\u6EE3\u6EE7\u6EEA\u6EEB\u6EEC\u6EED\u6EEE\u6EEF\u6EF0\u6EF1\u6EF2\u6EF3\u6EF5\u6EF6\u6EF7\u6EF8\u6EFA\u6EFB\u6EFC\u6EFD\u6EFE\u6EFF\u6F00\u6F01\u6F03\u6F04\u6F05\u6F07\u6F08\u6F0A\u6F0B\u6F0C\u6F0D\u6F0E\u6F10\u6F11\u6F12\u6F16\u6F17\u6F18\u6F19\u6F1A\u6F1B\u6F1C\u6F1D\u6F1E\u6F1F\u6F21\u6F22\u6F23\u6F25\u6F26\u6F27\u6F28\u6F2C\u6F2E\u6F30\u6F32\u6F34\u6F35\u6F37\u6F38\u6F39\u6F3A\u6F3B\u6F3C\u6F3D\u6F3F\u6F40\u6F41\u6F42\u6F43\u6F44\u6F45\u6F48\u6F49\u6F4A\u6F4C\u6F4E\u6F4F\u6F50\u6F51\u6F52\u6F53\u6F54\u6F55\u6F56\u6F57\u6F59\u6F5A\u6F5B\u6F5D\u6F5F\u6F60\u6F61\u6F63\u6F64\u6F65\u6F67\u6F68\u6F69\u6F6A\u6F6B\u6F6C\u6F6F\u6F70\u6F71\u6F73\u6F75\u6F76\u6F77\u6F79\u6F7B\u6F7D\u6F7E\u6F7F\u6F80\u6F81\u6F82\u6F83\u6F85\u6F86\u6F87\u6F8A\u6F8B\u6F8F\u6F90\u6F91\u6F92\u6F93\u6F94\u6F95\u6F96\u6F97\u6F98\u6F99\u6F9A\u6F9B\u6F9D\u6F9E\u6F9F\u6FA0\u6FA2\u6FA3\u6FA4\u6FA5\u6FA6\u6FA8\u6FA9\u6FAA\u6FAB\u6FAC\u6FAD\u6FAE\u6FAF\u6FB0\u6FB1\u6FB2\u6FB4\u6FB5\u6FB7\u6FB8\u6FBA\u6FBB\u6FBC\u6FBD\u6FBE\u6FBF\u6FC1\u6FC3\u6FC4\u6FC5\u6FC6\u6FC7\u6FC8\u6FCA\u6FCB\u6FCC\u6FCD\u6FCE\u6FCF\u6FD0\u6FD3\u6FD4\u6FD5\u6FD6\u6FD7\u6FD8\u6FD9\u6FDA\u6FDB\u6FDC\u6FDD\u6FDF\u6FE2\u6FE3\u6FE4\u6FE5\u6FE6\u6FE7\u6FE8\u6FE9\u6FEA\u6FEB\u6FEC\u6FED\u6FF0\u6FF1\u6FF2\u6FF3\u6FF4\u6FF5\u6FF6\u6FF7\u6FF8\u6FF9\u6FFA\u6FFB\u6FFC\u6FFD\u6FFE\u6FFF\u7000\u7001\u7002\u7003\u7004\u7005\u7006\u7007\u7008\u7009\u700A\u700B\u700C\u700D\u700E\u700F\u7010\u7012\u7013\u7014\u7015\u7016\u7017\u7018\u7019\u701C\u701D\u701E\u701F\u7020\u7021\u7022\u7024\u7025\u7026\u7027\u7028\u7029\u702A\u702B\u702C\u702D\u702E\u702F\u7030\u7031\u7032\u7033\u7034\u7036\u7037\u7038\u703A\u703B\u703C\u703D\u703E\u703F\u7040\u7041\u7042\u7043\u7044\u7045\u7046\u7047\u7048\u7049\u704A\u704B\u704D\u704E\u7050\u7051\u7052\u7053\u7054\u7055\u7056\u7057\u7058\u7059\u705A\u705B\u705C\u705D\u705F\u7060\u7061\u7062\u7063\u7064\u7065\u7066\u7067\u7068\u7069\u706A\u706C\u706E\u7071\u7072\u7073\u7074\u7077\u7079\u707A\u707B\u707D\u7081\u7082\u7083\u7084\u7086\u7087\u7088\u708B\u708C\u708D\u708F\u7090\u7091\u7093\u7097\u7098\u709A\u709B\u709D\u709E\u709F\u70A0\u70A1\u70A2\u70A3\u70A4\u70A5\u70A6\u70A7\u70A8\u70A9\u70AA\u70B0\u70B2\u70B4\u70B5\u70B6\u70B8\u70BA\u70BB\u70BE\u70BF\u70C0\u70C4\u70C5\u70C6\u70C7\u70C9\u70CB\u70CC\u70CD\u70CE\u70CF\u70D0\u70D1\u70D2\u70D3\u70D4\u70D5\u70D6\u70D7\u70DA\u70DC\u70DD\u70DE\u70E0\u70E1\u70E2\u70E3\u70E4\u70E5\u70E8\u70E9\u70EA\u70EE\u70F0\u70F1\u70F2\u70F3\u70F4\u70F5\u70F6\u70F8\u70FA\u70FB\u70FC\u70FE\u70FF\u7100\u7101\u7102\u7103\u7104\u7105\u7106\u7107\u7108\u710B\u710C\u710D\u710E\u710F\u7110\u7111\u7112\u7113\u7114\u7116\u7117\u711B\u711C\u711D\u711E\u711F\u7120\u7121\u7122\u7123\u7124\u7125\u7127\u7128\u7129\u712A\u712B\u712C\u712D\u712E\u7132\u7133\u7134\u7135\u7137\u7138\u7139\u713A\u713B\u713C\u713D\u713E\u713F\u7140\u7141\u7142\u7143\u7144\u7145\u7146\u7147\u7148\u7149\u714B\u714D\u714F\u7150\u7151\u7152\u7153\u7154\u7155\u7156\u7157\u7158\u7159\u715A\u715B\u715D\u715F\u7160\u7161\u7162\u7163\u7165\u7169\u716A\u716B\u716C\u716D\u716E\u716F\u7170\u7171\u7172\u7173\u7174\u7175\u7176\u7177\u7178\u7179\u717B\u717C\u717E\u717F\u7180\u7181\u7182\u7183\u7185\u7186\u7187\u7188\u7189\u718B\u718C\u718D\u718E\u7190\u7191\u7192\u7193\u7194\u7195\u7196\u7197\u7198\u719A\u719B\u719C\u719D\u719E\u71A1\u71A2\u71A3\u71A4\u71A5\u71A6\u71A7\u71A9\u71AA\u71AB\u71AD\u71AE\u71AF\u71B0\u71B1\u71B2\u71B3\u71B4\u71B5\u71B6\u71B7\u71B8\u71BA\u71BB\u71BC\u71BD\u71BE\u71BF\u71C0\u71C1\u71C2\u71C4\u71C5\u71C6\u71C7\u71C8\u71C9\u71CA\u71CB\u71CC\u71CD\u71CF\u71D0\u71D1\u71D2\u71D3\u71D6\u71D7\u71D8\u71D9\u71DA\u71DB\u71DC\u71DD\u71DE\u71DF\u71E1\u71E2\u71E3\u71E4\u71E6\u71E8\u71E9\u71EA\u71EB\u71EC\u71ED\u71EF\u71F0\u71F1\u71F2\u71F3\u71F4\u71F5\u71F6\u71F7\u71F8\u71FA\u71FB\u71FC\u71FD\u71FE\u71FF\u7200\u7201\u7202\u7203\u7204\u7205\u7207\u7208\u7209\u720A\u720B\u720C\u720D\u720E\u720F\u7210\u7211\u7212\u7213\u7214\u7215\u7216\u7217\u7218\u7219\u721A\u721B\u721C\u721E\u721F\u7220\u7221\u7222\u7223\u7224\u7225\u7226\u7227\u7229\u722B\u722D\u722E\u722F\u7232\u7233\u7234\u723A\u723C\u723E\u7240\u7241\u7242\u7243\u7244\u7245\u7246\u7249\u724A\u724B\u724E\u724F\u7250\u7251\u7253\u7254\u7255\u7257\u7258\u725A\u725C\u725E\u7260\u7263\u7264\u7265\u7268\u726A\u726B\u726C\u726D\u7270\u7271\u7273\u7274\u7276\u7277\u7278\u727B\u727C\u727D\u7282\u7283\u7285\u7286\u7287\u7288\u7289\u728B\u728C\u728E\u7290\u7291\u7293\u7294\u7295\u7296\u7297\u7298\u7299\u729A\u729B\u729C\u729D\u729E\u729F\u72A0\u72A1\u72A2\u72A3\u72A4\u72A5\u72A6\u72A7\u72A8\u72A9\u72AA\u72AB\u72AD\u72AE\u72B1\u72B2\u72B3\u72B5\u72B8\u72BA\u72BB\u72BC\u72BD\u72BE\u72BF\u72C0\u72C5\u72C6\u72C7\u72C9\u72CA\u72CB\u72CC\u72CF\u72D1\u72D3\u72D4\u72D5\u72D6\u72D8\u72DA\u72DB\u72DC\u72DD\u72DF\u72E2\u72E3\u72E4\u72E5\u72E6\u72E7\u72EA\u72EB\u72F5\u72F6\u72F9\u72FD\u72FE\u72FF\u7300\u7301\u7302\u7304\u7305\u7306\u7307\u7308\u7309\u730B\u730C\u730D\u730F\u7310\u7311\u7312\u7314\u7318\u7319\u731A\u731E\u731F\u7320\u7323\u7324\u7326\u7327\u7328\u732D\u732F\u7330\u7332\u7333\u7335\u7336\u7339\u733A\u733B\u733C\u733D\u7340\u7341\u7342\u7343\u7344\u7345\u7346\u7347\u7348\u7349\u734A\u734B\u734C\u734E\u734F\u7351\u7353\u7354\u7355\u7356\u7358\u7359\u735A\u735B\u735C\u735D\u735E\u735F\u7361\u7362\u7363\u7364\u7365\u7366\u7367\u7368\u7369\u736A\u736B\u736E\u7370\u7371\u7372\u7373\u7374\u7375\u7376\u7377\u7378\u7379\u737A\u737B\u737C\u737D\u737F\u7380\u7381\u7382\u7383\u7384\u7385\u7386\u7388\u738A\u738C\u738D\u738F\u7390\u7392\u7393\u7394\u7395\u7397\u7398\u7399\u739A\u739C\u739D\u739E\u73A0\u73A1\u73A3\u73A4\u73A5\u73A6\u73A7\u73A8\u73AA\u73AC\u73AD\u73B1\u73B4\u73B5\u73B6\u73B8\u73B9\u73BC\u73BD\u73BE\u73BF\u73C1\u73C3\u73C4\u73C5\u73C6\u73C7\u73CB\u73CC\u73CE\u73D0\u73D2\u73D3\u73D4\u73D5\u73D6\u73D7\u73D8\u73DA\u73DB\u73DC\u73DD\u73DF\u73E1\u73E2\u73E3\u73E4\u73E6\u73E8\u73EA\u73EB\u73EC\u73EE\u73EF\u73F0\u73F1\u73F3\u73F4\u73F5\u73F6\u73F7\u73F8\u73F9\u73FA\u73FB\u73FC\u73FD\u73FE\u73FF\u7400\u7401\u7402\u7404\u7407\u7408\u740B\u740C\u740D\u740E\u7411\u7412\u7413\u7414\u7415\u7416\u7417\u7418\u7419\u741C\u741D\u741E\u741F\u7420\u7421\u7423\u7424\u7427\u7429\u742B\u742D\u742F\u7431\u7432\u7437\u7438\u7439\u743A\u743B\u743D\u743E\u743F\u7440\u7442\u7443\u7444\u7445\u7446\u7447\u7448\u7449\u744A\u744B\u744C\u744D\u744E\u744F\u7450\u7451\u7452\u7453\u7454\u7456\u7458\u745D\u7460\u7461\u7462\u7463\u7464\u7465\u7466\u7467\u7468\u7469\u746A\u746B\u746C\u746E\u746F\u7471\u7472\u7473\u7474\u7475\u7478\u7479\u747A\u747B\u747C\u747D\u747F\u7482\u7484\u7485\u7486\u7488\u7489\u748A\u748C\u748D\u748F\u7491\u7492\u7493\u7494\u7495\u7496\u7497\u7498\u7499\u749A\u749B\u749D\u749F\u74A0\u74A1\u74A2\u74A3\u74A4\u74A5\u74A6\u74AA\u74AB\u74AC\u74AD\u74AE\u74AF\u74B0\u74B1\u74B2\u74B3\u74B4\u74B5\u74B6\u74B7\u74B8\u74B9\u74BB\u74BC\u74BD\u74BE\u74BF\u74C0\u74C1\u74C2\u74C3\u74C4\u74C5\u74C6\u74C7\u74C8\u74C9\u74CA\u74CB\u74CC\u74CD\u74CE\u74CF\u74D0\u74D1\u74D3\u74D4\u74D5\u74D6\u74D7\u74D8\u74D9\u74DA\u74DB\u74DD\u74DF\u74E1\u74E5\u74E7\u74E8\u74E9\u74EA\u74EB\u74EC\u74ED\u74F0\u74F1\u74F2\u74F3\u74F5\u74F8\u74F9\u74FA\u74FB\u74FC\u74FD\u74FE\u7500\u7501\u7502\u7503\u7505\u7506\u7507\u7508\u7509\u750A\u750B\u750C\u750E\u7510\u7512\u7514\u7515\u7516\u7517\u7519\u751B\u751D\u751E\u7520\u7521\u7522\u7523\u7524\u7526\u7527\u7529\u752A\u752D\u752E\u7534\u7536\u7539\u753C\u753D\u753F\u7541\u7542\u7543\u7544\u7546\u7547\u7549\u754A\u754D\u7550\u7551\u7552\u7553\u7555\u7556\u7557\u7558\u755D\u755E\u755F\u7560\u7561\u7562\u7563\u7564\u7567\u7568\u7569\u756B\u756C\u756D\u756E\u756F\u7570\u7571\u7573\u7575\u7576\u7577\u757A\u757B\u757C\u757D\u757E\u7580\u7581\u7582\u7584\u7585\u7587\u7588\u7589\u758A\u758C\u758D\u758E\u7590\u7592\u7593\u7595\u7598\u759B\u759C\u759E\u75A2\u75A6\u75A7\u75A8\u75A9\u75AA\u75AC\u75AD\u75B6\u75B7\u75BA\u75BB\u75BF\u75C0\u75C1\u75C6\u75CB\u75CC\u75CE\u75CF\u75D0\u75D1\u75D3\u75D6\u75D7\u75D9\u75DA\u75DC\u75DD\u75DF\u75E0\u75E1\u75E5\u75E7\u75E9\u75EC\u75ED\u75EE\u75EF\u75F2\u75F3\u75F5\u75F6\u75F7\u75F8\u75FA\u75FB\u75FD\u75FE\u7602\u7604\u7606\u7607\u7608\u7609\u760B\u760D\u760E\u760F\u7611\u7612\u7613\u7614\u7616\u761A\u761C\u761D\u761E\u7621\u7623\u7627\u7628\u7629\u762C\u762E\u762F\u7631\u7632\u7636\u7637\u7639\u763A\u763B\u763D\u7641\u7642\u7644\u7645\u7646\u7647\u7648\u7649\u764A\u764B\u764C\u764D\u764E\u764F\u7650\u7651\u7652\u7653\u7655\u7657\u7658\u7659\u765A\u765B\u765D\u765F\u7660\u7661\u7662\u7664\u7665\u7666\u7667\u7668\u7669\u766A\u766C\u766D\u766E\u7670\u7671\u7672\u7673\u7674\u7675\u7676\u7677\u7679\u767A\u767C\u767F\u7680\u7681\u7683\u7685\u7689\u768A\u768C\u768D\u768F\u7690\u7692\u7694\u7695\u7697\u7698\u769A\u769B\u769C\u769D\u769E\u769F\u76A0\u76A1\u76A2\u76A3\u76A5\u76A6\u76A7\u76A8\u76A9\u76AA\u76AB\u76AC\u76AD\u76AF\u76B0\u76B3\u76B5\u76B6\u76B7\u76B8\u76B9\u76BA\u76BB\u76BC\u76BD\u76BE\u76C0\u76C1\u76C3\u76C4\u76C7\u76C9\u76CB\u76CC\u76D3\u76D5\u76D9\u76DA\u76DC\u76DD\u76DE\u76E0\u76E1\u76E2\u76E3\u76E4\u76E6\u76E7\u76E8\u76E9\u76EA\u76EB\u76EC\u76ED\u76F0\u76F3\u76F5\u76F6\u76F7\u76FA\u76FB\u76FD\u76FF\u7700\u7702\u7703\u7705\u7706\u770A\u770C\u770D\u770E\u770F\u7710\u7711\u7712\u7713\u7714\u7715\u7716\u7717\u7718\u771B\u771C\u771D\u771E\u7721\u7723\u7724\u7725\u7727\u772A\u772B\u772C\u772E\u7730\u7731\u7732\u7733\u7734\u7739\u773B\u773D\u773E\u773F\u7742\u7744\u7745\u7746\u7748\u7749\u774A\u774B\u774C\u774D\u774E\u774F\u7752\u7753\u7754\u7755\u7756\u7757\u7758\u7759\u775C\u775D\u775E\u775F\u7760\u7764\u7767\u7769\u776A\u776D\u776E\u776F\u7770\u7771\u7772\u7773\u7774\u7775\u7776\u7777\u7778\u777A\u777B\u777C\u7781\u7782\u7783\u7784\u7785\u7786\u7787\u7788\u7789\u778A\u778B\u778F\u7790\u7793\u7794\u7795\u7796\u7797\u7798\u7799\u779A\u779B\u779C\u779D\u779E\u77A1\u77A2\u77A3\u77A4\u77A6\u77A8\u77AB\u77AD\u77AE\u77AF\u77B1\u77B2\u77B4\u77B6\u77B7\u77B8\u77B9\u77BA\u77BC\u77BE\u77C0\u77C1\u77C2\u77C3\u77C4\u77C5\u77C6\u77C7\u77C8\u77C9\u77CA\u77CB\u77CC\u77CE\u77CF\u77D0\u77D1\u77D2\u77D3\u77D4\u77D5\u77D6\u77D8\u77D9\u77DA\u77DD\u77DE\u77DF\u77E0\u77E1\u77E4\u77E6\u77E8\u77EA\u77EF\u77F0\u77F1\u77F2\u77F4\u77F5\u77F7\u77F9\u77FA\u77FB\u77FC\u77FD\u7803\u7804\u7805\u7806\u7807\u7808\u780A\u780B\u780E\u780F\u7810\u7813\u7814\u7815\u7818\u7819\u781B\u781C\u781E\u7820\u7821\u7822\u7824\u7828\u782A\u782B\u782E\u782F\u7831\u7832\u7833\u7835\u7836\u7837\u7838\u7839\u783C\u783D\u783F\u7841\u7842\u7843\u7844\u7846\u7848\u7849\u784A\u784B\u784D\u784F\u7851\u7852\u7853\u7854\u7858\u7859\u785A\u785B\u785C\u785E\u785F\u7860\u7861\u7862\u7863\u7864\u7865\u7866\u7867\u7868\u7869\u786D\u786F\u7870\u7871\u7872\u7873\u7874\u7875\u7876\u7878\u7879\u787A\u787B\u787D\u787E\u787F\u7880\u7881\u7882\u7883\u7884\u7885\u7886\u7888\u788A\u788B\u788F\u7890\u7892\u7894\u7895\u7896\u7897\u7898\u7899\u789A\u789D\u789E\u78A0\u78A2\u78A4\u78A6\u78A8\u78A9\u78AA\u78AB\u78AC\u78AD\u78AE\u78AF\u78B0\u78B2\u78B3\u78B4\u78B5\u78B6\u78B7\u78B8\u78B9\u78BA\u78BB\u78BC\u78BD\u78BF\u78C0\u78C2\u78C3\u78C4\u78C6\u78C7\u78C8\u78CC\u78CD\u78CE\u78CF\u78D1\u78D2\u78D3\u78D6\u78D7\u78D8\u78D9\u78DA\u78DB\u78DC\u78DD\u78DE\u78DF\u78E0\u78E1\u78E2\u78E3\u78E4\u78E5\u78E6\u78E7\u78E9\u78EA\u78EB\u78ED\u78EE\u78EF\u78F0\u78F1\u78F3\u78F5\u78F6\u78F8\u78F9\u78FB\u78FC\u78FD\u78FE\u78FF\u7900\u7901\u7902\u7903\u7904\u7905\u7906\u7907\u7908\u7909\u790A\u790B\u790C\u790D\u790E\u790F\u7910\u7911\u7912\u7914\u7915\u7916\u7917\u7918\u7919\u791A\u791B\u791C\u791D\u791F\u7920\u7921\u7922\u7923\u7925\u7926\u7927\u7928\u7929\u792A\u792B\u792C\u792D\u792E\u792F\u7930\u7931\u7932\u7933\u7935\u7936\u7937\u7938\u7939\u793B\u793D\u793F\u7942\u7943\u7944\u7945\u7947\u794A\u794B\u794C\u794D\u794E\u794F\u7950\u7951\u7952\u7954\u7955\u7958\u7959\u7961\u7963\u7964\u7966\u7969\u796A\u796B\u796C\u796E\u7970\u7971\u7972\u7973\u7974\u7975\u7976\u7979\u797B\u797C\u797D\u797E\u797F\u7982\u7983\u7986\u7987\u7988\u7989\u798B\u798C\u798D\u798E\u7990\u7991\u7992\u7993\u7994\u7995\u7996\u7997\u7998\u7999\u799B\u799C\u799D\u799E\u799F\u79A0\u79A1\u79A2\u79A3\u79A4\u79A5\u79A6\u79A8\u79A9\u79AA\u79AB\u79AC\u79AD\u79AE\u79AF\u79B0\u79B1\u79B2\u79B4\u79B5\u79B6\u79B7\u79B8\u79BC\u79BF\u79C2\u79C4\u79C5\u79C7\u79C8\u79CA\u79CC\u79CE\u79CF\u79D0\u79D3\u79D4\u79D6\u79D7\u79D9\u79DA\u79DB\u79DC\u79DD\u79DE\u79E0\u79E1\u79E2\u79E5\u79E8\u79EA\u79EC\u79EE\u79F1\u79F2\u79F3\u79F4\u79F5\u79F6\u79F7\u79F9\u79FA\u79FC\u79FE\u79FF\u7A01\u7A04\u7A05\u7A07\u7A08\u7A09\u7A0A\u7A0C\u7A0F\u7A10\u7A11\u7A12\u7A13\u7A15\u7A16\u7A18\u7A19\u7A1B\u7A1C\u7A1D\u7A1F\u7A21\u7A22\u7A24\u7A25\u7A26\u7A27\u7A28\u7A29\u7A2A\u7A2B\u7A2C\u7A2D\u7A2E\u7A2F\u7A30\u7A31\u7A32\u7A34\u7A35\u7A36\u7A38\u7A3A\u7A3E\u7A40\u7A41\u7A42\u7A43\u7A44\u7A45\u7A47\u7A48\u7A49\u7A4A\u7A4B\u7A4C\u7A4D\u7A4E\u7A4F\u7A50\u7A52\u7A53\u7A54\u7A55\u7A56\u7A58\u7A59\u7A5A\u7A5B\u7A5C\u7A5D\u7A5E\u7A5F\u7A60\u7A61\u7A62\u7A63\u7A64\u7A65\u7A66\u7A67\u7A68\u7A69\u7A6A\u7A6B\u7A6C\u7A6D\u7A6E\u7A6F\u7A71\u7A72\u7A73\u7A75\u7A7B\u7A7C\u7A7D\u7A7E\u7A82\u7A85\u7A87\u7A89\u7A8A\u7A8B\u7A8C\u7A8E\u7A8F\u7A90\u7A93\u7A94\u7A99\u7A9A\u7A9B\u7A9E\u7AA1\u7AA2\u7AA3\u7AA4\u7AA7\u7AA9\u7AAA\u7AAB\u7AAE\u7AAF\u7AB0\u7AB1\u7AB2\u7AB4\u7AB5\u7AB6\u7AB7\u7AB8\u7AB9\u7ABA\u7ABB\u7ABC\u7ABD\u7ABE\u7AC0\u7AC1\u7AC2\u7AC3\u7AC4\u7AC5\u7AC6\u7AC7\u7AC8\u7AC9\u7ACA\u7ACC\u7ACD\u7ACE\u7ACF\u7AD0\u7AD1\u7AD2\u7AD3\u7AD4\u7AD5\u7AD7\u7AD8\u7ADA\u7ADB\u7ADC\u7ADD\u7AE1\u7AE2\u7AE4\u7AE7\u7AE8\u7AE9\u7AEA\u7AEB\u7AEC\u7AEE\u7AF0\u7AF1\u7AF2\u7AF3\u7AF4\u7AF5\u7AF6\u7AF7\u7AF8\u7AFB\u7AFC\u7AFE\u7B00\u7B01\u7B02\u7B05\u7B07\u7B09\u7B0C\u7B0D\u7B0E\u7B10\u7B12\u7B13\u7B16\u7B17\u7B18\u7B1A\u7B1C\u7B1D\u7B1F\u7B21\u7B22\u7B23\u7B27\u7B29\u7B2D\u7B2F\u7B30\u7B32\u7B34\u7B35\u7B36\u7B37\u7B38\u7B39\u7B3B\u7B3D\u7B3F\u7B40\u7B41\u7B42\u7B43\u7B44\u7B46\u7B48\u7B4A\u7B4D\u7B4E\u7B53\u7B55\u7B57\u7B59\u7B5C\u7B5E\u7B5F\u7B61\u7B63\u7B64\u7B65\u7B66\u7B67\u7B68\u7B69\u7B6A\u7B6B\u7B6C\u7B6D\u7B6F\u7B70\u7B73\u7B74\u7B76\u7B77\u7B78\u7B7A\u7B7B\u7B7C\u7B7D\u7B7F\u7B80\u7B81\u7B82\u7B83\u7B84\u7B86\u7B87\u7B88\u7B89\u7B8A\u7B8B\u7B8C\u7B8E\u7B8F\u7B91\u7B92\u7B93\u7B96\u7B98\u7B99\u7B9A\u7B9B\u7B9E\u7B9F\u7BA0\u7BA3\u7BA4\u7BA5\u7BAE\u7BAF\u7BB0\u7BB2\u7BB3\u7BB5\u7BB6\u7BB7\u7BB9\u7BBA\u7BBB\u7BBC\u7BBD\u7BBE\u7BBF\u7BC0\u7BC2\u7BC3\u7BC4\u7BC5\u7BC8\u7BC9\u7BCA\u7BCB\u7BCD\u7BCE\u7BCF\u7BD0\u7BD2\u7BD4\u7BD5\u7BD6\u7BD7\u7BD8\u7BDB\u7BDC\u7BDE\u7BDF\u7BE0\u7BE2\u7BE3\u7BE4\u7BE7\u7BE8\u7BE9\u7BEB\u7BEC\u7BED\u7BEF\u7BF0\u7BF2\u7BF3\u7BF4\u7BF5\u7BF6\u7BF8\u7BF9\u7BFA\u7BFB\u7BFD\u7BFF\u7C00\u7C01\u7C02\u7C03\u7C04\u7C05\u7C06\u7C08\u7C09\u7C0A\u7C0D\u7C0E\u7C10\u7C11\u7C12\u7C13\u7C14\u7C15\u7C16\u7C17\u7C18\u7C19\u7C1A\u7C1B\u7C1C\u7C1D\u7C1E\u7C20\u7C21\u7C22\u7C23\u7C24\u7C25\u7C28\u7C29\u7C2B\u7C2C\u7C2D\u7C2E\u7C2F\u7C30\u7C31\u7C32\u7C33\u7C34\u7C35\u7C36\u7C37\u7C39\u7C3A\u7C3B\u7C3C\u7C3D\u7C3E\u7C40\u7C42\u7C43\u7C44\u7C45\u7C46\u7C47\u7C48\u7C49\u7C4A\u7C4B\u7C4C\u7C4E\u7C4F\u7C50\u7C51\u7C52\u7C53\u7C54\u7C55\u7C56\u7C57\u7C58\u7C59\u7C5A\u7C5B\u7C5C\u7C5D\u7C5E\u7C5F\u7C60\u7C61\u7C62\u7C63\u7C64\u7C65\u7C66\u7C67\u7C68\u7C69\u7C6A\u7C6B\u7C6C\u7C6D\u7C6E\u7C6F\u7C70\u7C71\u7C72\u7C75\u7C76\u7C77\u7C78\u7C79\u7C7A\u7C7E\u7C7F\u7C80\u7C81\u7C82\u7C83\u7C84\u7C85\u7C86\u7C87\u7C88\u7C8A\u7C8B\u7C8C\u7C8D\u7C8E\u7C8F\u7C90\u7C91\u7C93\u7C94\u7C96\u7C99\u7C9A\u7C9B\u7CA0\u7CA1\u7CA3\u7CA6\u7CA7\u7CA8\u7CA9\u7CAB\u7CAC\u7CAD\u7CAF\u7CB0\u7CB4\u7CB5\u7CB6\u7CB7\u7CB8\u7CBA\u7CBB\u7CBF\u7CC0\u7CC2\u7CC3\u7CC4\u7CC6\u7CC9\u7CCB\u7CCC\u7CCD\u7CCE\u7CCF\u7CD0\u7CD1\u7CD2\u7CD3\u7CD4\u7CD8\u7CDA\u7CDB\u7CDD\u7CDE\u7CE1\u7CE2\u7CE3\u7CE4\u7CE5\u7CE6\u7CE7\u7CE9\u7CEA\u7CEB\u7CEC\u7CED\u7CEE\u7CF0\u7CF1\u7CF2\u7CF3\u7CF4\u7CF5\u7CF6\u7CF7\u7CF9\u7CFA\u7CFC\u7CFD\u7CFE\u7CFF\u7D00\u7D01\u7D02\u7D03\u7D04\u7D05\u7D06\u7D07\u7D08\u7D09\u7D0B\u7D0C\u7D0D\u7D0E\u7D0F\u7D10\u7D11\u7D12\u7D13\u7D14\u7D15\u7D16\u7D17\u7D18\u7D19\u7D1A\u7D1B\u7D1C\u7D1D\u7D1E\u7D1F\u7D21\u7D23\u7D24\u7D25\u7D26\u7D28\u7D29\u7D2A\u7D2C\u7D2D\u7D2E\u7D30\u7D31\u7D32\u7D33\u7D34\u7D35\u7D36\u7D37\u7D38\u7D39\u7D3A\u7D3B\u7D3C\u7D3D\u7D3E\u7D3F\u7D40\u7D41\u7D42\u7D43\u7D44\u7D45\u7D46\u7D47\u7D48\u7D49\u7D4A\u7D4B\u7D4C\u7D4D\u7D4E\u7D4F\u7D50\u7D51\u7D52\u7D53\u7D54\u7D55\u7D56\u7D57\u7D58\u7D59\u7D5A\u7D5B\u7D5C\u7D5D\u7D5E\u7D5F\u7D60\u7D61\u7D62\u7D63\u7D64\u7D65\u7D66\u7D67\u7D68\u7D69\u7D6A\u7D6B\u7D6C\u7D6D\u7D6F\u7D70\u7D71\u7D72\u7D73\u7D74\u7D75\u7D76\u7D78\u7D79\u7D7A\u7D7B\u7D7C\u7D7D\u7D7E\u7D7F\u7D80\u7D81\u7D82\u7D83\u7D84\u7D85\u7D86\u7D87\u7D88\u7D89\u7D8A\u7D8B\u7D8C\u7D8D\u7D8E\u7D8F\u7D90\u7D91\u7D92\u7D93\u7D94\u7D95\u7D96\u7D97\u7D98\u7D99\u7D9A\u7D9B\u7D9C\u7D9D\u7D9E\u7D9F\u7DA0\u7DA1\u7DA2\u7DA3\u7DA4\u7DA5\u7DA7\u7DA8\u7DA9\u7DAA\u7DAB\u7DAC\u7DAD\u7DAF\u7DB0\u7DB1\u7DB2\u7DB3\u7DB4\u7DB5\u7DB6\u7DB7\u7DB8\u7DB9\u7DBA\u7DBB\u7DBC\u7DBD\u7DBE\u7DBF\u7DC0\u7DC1\u7DC2\u7DC3\u7DC4\u7DC5\u7DC6\u7DC7\u7DC8\u7DC9\u7DCA\u7DCB\u7DCC\u7DCD\u7DCE\u7DCF\u7DD0\u7DD1\u7DD2\u7DD3\u7DD4\u7DD5\u7DD6\u7DD7\u7DD8\u7DD9\u7DDA\u7DDB\u7DDC\u7DDD\u7DDE\u7DDF\u7DE0\u7DE1\u7DE2\u7DE3\u7DE4\u7DE5\u7DE6\u7DE7\u7DE8\u7DE9\u7DEA\u7DEB\u7DEC\u7DED\u7DEE\u7DEF\u7DF0\u7DF1\u7DF2\u7DF3\u7DF4\u7DF5\u7DF6\u7DF7\u7DF8\u7DF9\u7DFA\u7DFB\u7DFC\u7DFD\u7DFE\u7DFF\u7E00\u7E01\u7E02\u7E03\u7E04\u7E05\u7E06\u7E07\u7E08\u7E09\u7E0A\u7E0B\u7E0C\u7E0D\u7E0E\u7E0F\u7E10\u7E11\u7E12\u7E13\u7E14\u7E15\u7E16\u7E17\u7E18\u7E19\u7E1A\u7E1B\u7E1C\u7E1D\u7E1E\u7E1F\u7E20\u7E21\u7E22\u7E23\u7E24\u7E25\u7E26\u7E27\u7E28\u7E29\u7E2A\u7E2B\u7E2C\u7E2D\u7E2E\u7E2F\u7E30\u7E31\u7E32\u7E33\u7E34\u7E35\u7E36\u7E37\u7E38\u7E39\u7E3A\u7E3C\u7E3D\u7E3E\u7E3F\u7E40\u7E42\u7E43\u7E44\u7E45\u7E46\u7E48\u7E49\u7E4A\u7E4B\u7E4C\u7E4D\u7E4E\u7E4F\u7E50\u7E51\u7E52\u7E53\u7E54\u7E55\u7E56\u7E57\u7E58\u7E59\u7E5A\u7E5B\u7E5C\u7E5D\u7E5E\u7E5F\u7E60\u7E61\u7E62\u7E63\u7E64\u7E65\u7E66\u7E67\u7E68\u7E69\u7E6A\u7E6B\u7E6C\u7E6D\u7E6E\u7E6F\u7E70\u7E71\u7E72\u7E73\u7E74\u7E75\u7E76\u7E77\u7E78\u7E79\u7E7A\u7E7B\u7E7C\u7E7D\u7E7E\u7E7F\u7E80\u7E81\u7E83\u7E84\u7E85\u7E86\u7E87\u7E88\u7E89\u7E8A\u7E8B\u7E8C\u7E8D\u7E8E\u7E8F\u7E90\u7E91\u7E92\u7E93\u7E94\u7E95\u7E96\u7E97\u7E98\u7E99\u7E9A\u7E9C\u7E9D\u7E9E\u7E9F\u7EAE\u7EB4\u7EBB\u7EBC\u7ED4\u7ED6\u7EE4\u7EE6\u7EEA\u7EEC\u7EF1\u7EF9\u7F0A\u7F10\u7F1E\u7F37\u7F39\u7F3B\u7F3C\u7F3D\u7F3E\u7F3F\u7F40\u7F41\u7F43\u7F46\u7F47\u7F48\u7F49\u7F4A\u7F4B\u7F4C\u7F4D\u7F4E\u7F4F\u7F52\u7F53\u7F56\u7F59\u7F5B\u7F5C\u7F5D\u7F5E\u7F60\u7F63\u7F64\u7F65\u7F66\u7F67\u7F6B\u7F6C\u7F6D\u7F6F\u7F70\u7F73\u7F75\u7F76\u7F77\u7F78\u7F7A\u7F7B\u7F7C\u7F7D\u7F7F\u7F80\u7F82\u7F83\u7F84\u7F85\u7F86\u7F87\u7F88\u7F89\u7F8B\u7F8D\u7F8F\u7F90\u7F91\u7F92\u7F93\u7F95\u7F96\u7F97\u7F98\u7F99\u7F9B\u7F9C\u7FA0\u7FA2\u7FA3\u7FA5\u7FA6\u7FA8\u7FA9\u7FAA\u7FAB\u7FAC\u7FAD\u7FAE\u7FB0\u7FB1\u7FB3\u7FB4\u7FB5\u7FB6\u7FB7\u7FBA\u7FBB\u7FBE\u7FC0\u7FC2\u7FC3\u7FC4\u7FC6\u7FC7\u7FC8\u7FC9\u7FCB\u7FCD\u7FCF\u7FD0\u7FD1\u7FD2\u7FD3\u7FD6\u7FD7\u7FD9\u7FDA\u7FDB\u7FDC\u7FDD\u7FDE\u7FE2\u7FE3\u7FE4\u7FE7\u7FE8\u7FEA\u7FEB\u7FEC\u7FED\u7FEF\u7FF1\u7FF2\u7FF4\u7FF5\u7FF6\u7FF7\u7FF8\u7FF9\u7FFA\u7FFD\u7FFE\u7FFF\u8002\u8007\u8008\u8009\u800A\u800E\u800F\u8011\u8013\u801A\u801B\u801D\u801E\u801F\u8021\u8022\u8023\u8024\u8025\u802A\u802B\u802C\u802D\u802E\u802F\u8030\u8032\u8034\u8039\u803A\u803C\u803E\u8040\u8041\u8044\u8045\u8047\u8048\u8049\u804E\u804F\u8050\u8051\u8053\u8055\u8056\u8057\u8059\u805B\u805C\u805D\u805E\u805F\u8060\u8061\u8062\u8063\u8064\u8065\u8066\u8067\u8068\u806B\u806C\u806D\u806E\u806F\u8070\u8072\u8073\u8074\u8075\u8076\u8077\u8078\u8079\u807A\u807B\u807C\u807D\u807E\u8080\u8081\u8082\u8085\u8088\u808A\u808D\u808E\u808F\u8090\u8091\u8092\u8094\u8095\u8097\u8099\u809E\u809F\u80A3\u80A6\u80A7\u80A8\u80AC\u80B0\u80B3\u80B5\u80B6\u80B8\u80B9\u80BB\u80BC\u80BD\u80C5\u80C7\u80C8\u80C9\u80CA\u80CB\u80CF\u80D0\u80D1\u80D2\u80D3\u80D4\u80D5\u80D8\u80DF\u80E0\u80E2\u80E3\u80E6\u80E8\u80E9\u80EC\u80EE\u80F5\u80F7\u80F9\u80FB\u80FE\u80FF\u8100\u8101\u8103\u8104\u8105\u8107\u8108\u810B\u810C\u810E\u8112\u8115\u8117\u8119\u811B\u811C\u811D\u811F\u8120\u8121\u8122\u8123\u8124\u8125\u8126\u8127\u8128\u8129\u812A\u812B\u812D\u812E\u8130\u8132\u8133\u8134\u8135\u8137\u8139\u813A\u813B\u813C\u813D\u813F\u8140\u8141\u8142\u8143\u8144\u8145\u8147\u8149\u814D\u814E\u814F\u8152\u8156\u8157\u8158\u8159\u815A\u815B\u815C\u815D\u815E\u815F\u8161\u8162\u8163\u8164\u8166\u8168\u816A\u816B\u816C\u816F\u8172\u8173\u8175\u8176\u8177\u8178\u817A\u8181\u8183\u8184\u8185\u8186\u8187\u8189\u818B\u818C\u818D\u818E\u8190\u8192\u8193\u8194\u8195\u8196\u8197\u8199\u819A\u819E\u819F\u81A0\u81A1\u81A2\u81A4\u81A5\u81A7\u81A9\u81AB\u81AC\u81AD\u81AE\u81AF\u81B0\u81B1\u81B2\u81B4\u81B5\u81B6\u81B7\u81B8\u81B9\u81BC\u81BD\u81BE\u81BF\u81C4\u81C5\u81C7\u81C8\u81C9\u81CB\u81CC\u81CD\u81CE\u81CF\u81D0\u81D1\u81D2\u81D3\u81D4\u81D5\u81D6\u81D7\u81D8\u81D9\u81DA\u81DB\u81DC\u81DD\u81DE\u81DF\u81E0\u81E1\u81E2\u81E4\u81E5\u81E6\u81E8\u81E9\u81EB\u81EE\u81EF\u81F0\u81F1\u81F2\u81F5\u81F6\u81F7\u81F8\u81F9\u81FA\u81FD\u81FF\u8203\u8204\u8207\u8208\u8209\u820A\u820B\u820E\u820F\u8211\u8213\u8215\u8216\u8217\u8218\u8219\u821A\u821D\u8220\u8222\u8224\u8225\u8226\u8227\u8229\u822E\u822F\u8231\u8232\u823A\u823C\u823D\u823E\u823F\u8240\u8241\u8242\u8243\u8245\u8246\u8248\u8249\u824A\u824C\u824D\u824E\u8250\u8251\u8252\u8253\u8254\u8255\u8256\u8257\u8259\u825B\u825C\u825D\u825E\u8260\u8261\u8262\u8263\u8264\u8265\u8266\u8267\u8269\u826A\u826B\u826C\u826D\u8271\u8275\u8276\u8277\u8278\u8279\u827B\u827C\u8280\u8281\u8283\u8285\u8286\u8287\u8289\u828C\u8290\u8293\u8294\u8295\u8296\u829A\u829B\u829E\u82A0\u82A2\u82A3\u82A7\u82B2\u82B5\u82B6\u82BA\u82BB\u82BC\u82BF\u82C0\u82C2\u82C3\u82C5\u82C6\u82C9\u82CA\u82D0\u82D6\u82D9\u82DA\u82DD\u82E2\u82E7\u82E8\u82E9\u82EA\u82EC\u82ED\u82EE\u82F0\u82F2\u82F3\u82F5\u82F6\u82F8\u82FA\u82FC\u82FD\u82FE\u82FF\u8300\u830A\u830B\u830D\u8310\u8312\u8313\u8316\u8318\u8319\u831D\u831E\u831F\u8320\u8321\u8322\u8323\u8324\u8325\u8326\u8329\u832A\u832E\u8330\u8332\u8337\u833B\u833D\u833E\u833F\u8341\u8342\u8344\u8345\u8348\u834A\u834B\u834C\u834D\u834E\u8353\u8355\u8356\u8357\u8358\u8359\u835D\u8362\u836C\u836E\u8370\u8371\u8372\u8373\u8374\u8375\u8376\u8379\u837A\u837E\u837F\u8380\u8381\u8382\u8383\u8384\u8387\u8388\u838A\u838B\u838C\u838D\u838F\u8390\u8391\u8394\u8395\u8396\u8397\u8399\u839A\u839D\u839F\u83A1\u83A2\u83A3\u83A4\u83A5\u83A6\u83A7\u83AC\u83AD\u83AE\u83AF\u83B0\u83B5\u83BB\u83BC\u83BE\u83BF\u83C2\u83C3\u83C4\u83C6\u83C8\u83C9\u83CB\u83CD\u83CE\u83D0\u83D1\u83D2\u83D3\u83D5\u83D7\u83D9\u83DA\u83DB\u83DE\u83E2\u83E3\u83E4\u83E6\u83E7\u83E8\u83EB\u83EC\u83ED\u83EE\u83EF\u83F3\u83F4\u83F5\u83F6\u83F7\u83FA\u83FB\u83FC\u83FE\u83FF\u8400\u8402\u8405\u8407\u8408\u8409\u840A\u8410\u8412\u8413\u8414\u8415\u8416\u8417\u8418\u8419\u841A\u841B\u841C\u841E\u841F\u8420\u8421\u8422\u8423\u8429\u842A\u842B\u842C\u842D\u842E\u842F\u8430\u8432\u8433\u8434\u8435\u8436\u8437\u8439\u843A\u843B\u843E\u843F\u8440\u8441\u8442\u8443\u8444\u8445\u8447\u8448\u8449\u844A\u844B\u844C\u844D\u844E\u844F\u8450\u8452\u8453\u8454\u8455\u8456\u8458\u845D\u845E\u845F\u8460\u8462\u8464\u8465\u8466\u8467\u8468\u846A\u846E\u846F\u8470\u8472\u8474\u8477\u8479\u847B\u847C\u847D\u847E\u847F\u8480\u8481\u8483\u8484\u8485\u8486\u8488\u848A\u848D\u848E\u848F\u8490\u8491\u8492\u8493\u8494\u8495\u8496\u8498\u849A\u849B\u849D\u849E\u849F\u84A0\u84A2\u84A3\u84A4\u84A5\u84A6\u84A7\u84A8\u84A9\u84AA\u84AB\u84AC\u84AD\u84AE\u84B0\u84B1\u84B3\u84B5\u84B6\u84B7\u84BB\u84BC\u84BE\u84C0\u84C2\u84C3\u84C5\u84C6\u84C7\u84C8\u84CB\u84CC\u84CE\u84CF\u84D2\u84D4\u84D5\u84D6\u84D7\u84D8\u84D9\u84DA\u84DB\u84DC\u84DE\u84E1\u84E2\u84E4\u84E7\u84E8\u84E9\u84EA\u84EB\u84ED\u84EE\u84EF\u84F1\u84F2\u84F3\u84F4\u84F5\u84F6\u84F7\u84F8\u84F9\u84FA\u84FB\u84FD\u84FE\u8500\u8501\u8502\u8503\u8504\u8505\u8506\u8507\u8508\u8509\u850A\u850B\u850D\u850E\u850F\u8510\u8512\u8514\u8515\u8516\u8518\u8519\u851B\u851C\u851D\u851E\u8520\u8522\u8523\u8524\u8525\u8526\u8527\u8528\u8529\u852A\u852D\u852E\u852F\u8530\u8531\u8532\u8533\u8534\u8535\u8536\u8538\u853B\u853E\u853F\u8540\u8541\u8542\u8544\u8545\u8546\u8547\u854B\u854C\u854D\u854E\u854F\u8550\u8551\u8552\u8553\u8554\u8555\u8557\u8558\u855A\u855B\u855C\u855D\u855F\u8560\u8561\u8562\u8563\u8565\u8566\u8567\u8569\u856A\u856B\u856C\u856D\u856E\u856F\u8570\u8571\u8573\u8575\u8576\u8577\u8578\u857C\u857D\u857F\u8580\u8581\u8582\u8583\u8586\u8588\u8589\u858A\u858B\u858C\u858D\u858E\u8590\u8591\u8592\u8593\u8594\u8595\u8596\u8597\u8598\u8599\u859A\u859D\u859E\u859F\u85A0\u85A1\u85A2\u85A3\u85A5\u85A6\u85A7\u85A9\u85AB\u85AC\u85AD\u85B1\u85B2\u85B3\u85B4\u85B5\u85B6\u85B8\u85BA\u85BB\u85BC\u85BD\u85BE\u85BF\u85C0\u85C2\u85C3\u85C4\u85C5\u85C6\u85C7\u85C8\u85CA\u85CB\u85CC\u85CD\u85CE\u85D1\u85D2\u85D4\u85D6\u85D7\u85D8\u85D9\u85DA\u85DB\u85DD\u85DE\u85DF\u85E0\u85E1\u85E2\u85E3\u85E5\u85E6\u85E7\u85E8\u85EA\u85EB\u85EC\u85ED\u85EE\u85EF\u85F0\u85F1\u85F2\u85F3\u85F4\u85F5\u85F6\u85F7\u85F8\u85F9\u85FA\u85FC\u85FD\u85FE\u8600\u8601\u8602\u8603\u8604\u8606\u8607\u8608\u8609\u860A\u860B\u860C\u860D\u860E\u860F\u8610\u8611\u8612\u8613\u8614\u8615\u8617\u8618\u8619\u861A\u861B\u861C\u861D\u861E\u861F\u8620\u8621\u8622\u8623\u8624\u8625\u8626\u8628\u862A\u862B\u862C\u862D\u862E\u862F\u8630\u8631\u8632\u8633\u8634\u8635\u8636\u8637\u8639\u863A\u863B\u863D\u863E\u863F\u8640\u8641\u8642\u8643\u8644\u8645\u8646\u8647\u8648\u8649\u864A\u864B\u864C\u864D\u8652\u8653\u8655\u8656\u8657\u8658\u8659\u865B\u865C\u865D\u865F\u8660\u8661\u8663\u8664\u8665\u8666\u8667\u8668\u8669\u866A\u866D\u866F\u8670\u8672\u8673\u8674\u8675\u8676\u8677\u8678\u8683\u8684\u8685\u8686\u8687\u8688\u8689\u868E\u868F\u8690\u8691\u8692\u8694\u8696\u8697\u8698\u8699\u869A\u869B\u869E\u869F\u86A0\u86A1\u86A2\u86A5\u86A6\u86AB\u86AD\u86AE\u86B2\u86B3\u86B7\u86B8\u86B9\u86BB\u86BC\u86BD\u86BE\u86BF\u86C1\u86C2\u86C3\u86C5\u86C8\u86CC\u86CD\u86D2\u86D3\u86D5\u86D6\u86D7\u86DA\u86DC\u86DD\u86E0\u86E1\u86E2\u86E3\u86E5\u86E6\u86E7\u86E8\u86EA\u86EB\u86EC\u86EF\u86F5\u86F6\u86F7\u86FA\u86FB\u86FC\u86FD\u86FF\u8701\u8704\u8705\u8706\u870B\u870C\u870E\u870F\u8710\u8711\u8714\u8716\u8719\u871B\u871D\u871F\u8720\u8724\u8726\u8727\u8728\u872A\u872B\u872C\u872D\u872F\u8730\u8732\u8733\u8735\u8736\u8738\u8739\u873A\u873C\u873D\u8740\u8741\u8742\u8743\u8744\u8745\u8746\u874A\u874B\u874D\u874F\u8750\u8751\u8752\u8754\u8755\u8756\u8758\u875A\u875B\u875C\u875D\u875E\u875F\u8761\u8762\u8766\u8767\u8768\u8769\u876A\u876B\u876C\u876D\u876F\u8771\u8772\u8773\u8775\u8777\u8778\u8779\u877A\u877B\u877D\u877F\u8780\u8781\u8784\u8786\u8787\u8789\u878A\u878C\u878E\u878F\u8790\u8791\u8792\u8794\u8795\u8796\u8798\u8799\u879A\u879B\u879C\u879D\u879E\u87A0\u87A1\u87A2\u87A3\u87A4\u87A5\u87A6\u87A7\u87A8\u87A9\u87AA\u87AE\u87B0\u87B1\u87B2\u87B4\u87B6\u87B7\u87B8\u87B9\u87BB\u87BC\u87BE\u87BF\u87C1\u87C2\u87C3\u87C4\u87C5\u87C7\u87C8\u87C9\u87CC\u87CD\u87CE\u87CF\u87D0\u87D1\u87D4\u87D5\u87D6\u87D7\u87D8\u87D9\u87DA\u87DC\u87DD\u87DE\u87DF\u87E1\u87E2\u87E3\u87E4\u87E6\u87E7\u87E8\u87E9\u87EB\u87EC\u87ED\u87EF\u87F0\u87F1\u87F2\u87F3\u87F4\u87F5\u87F6\u87F7\u87F8\u87FA\u87FB\u87FC\u87FD\u87FF\u8800\u8801\u8802\u8804\u8805\u8806\u8807\u8808\u8809\u880B\u880C\u880D\u880E\u880F\u8810\u8811\u8812\u8814\u8817\u8818\u8819\u881A\u881C\u881D\u881E\u881F\u8820\u8823\u8824\u8825\u8826\u8827\u8828\u8829\u882A\u882B\u882C\u882D\u882E\u882F\u8830\u8831\u8833\u8834\u8835\u8836\u8837\u8838\u883A\u883B\u883D\u883E\u883F\u8841\u8842\u8843\u8846\u8847\u8848\u8849\u884A\u884B\u884E\u884F\u8850\u8851\u8852\u8853\u8855\u8856\u8858\u885A\u885B\u885C\u885D\u885E\u885F\u8860\u8864\u8866\u8867\u886A\u886D\u886F\u8871\u8873\u8874\u8875\u8876\u8878\u8879\u887A\u887B\u887C\u8880\u8883\u8886\u8887\u8889\u888A\u888C\u888E\u888F\u8890\u8891\u8893\u8894\u8895\u8897\u8898\u8899\u889A\u889B\u889D\u889E\u889F\u88A0\u88A1\u88A3\u88A5\u88A6\u88A7\u88A8\u88A9\u88AA\u88AC\u88AE\u88AF\u88B0\u88B2\u88B3\u88B4\u88B5\u88B6\u88B8\u88B9\u88BA\u88BB\u88BD\u88BE\u88BF\u88C0\u88C3\u88C4\u88C7\u88C8\u88C9\u88CA\u88CB\u88CC\u88CD\u88CF\u88D0\u88D1\u88D3\u88D6\u88D7\u88DA\u88DB\u88DC\u88DD\u88DE\u88E0\u88E1\u88E2\u88E4\u88E5\u88E6\u88E7\u88E9\u88EA\u88EB\u88EC\u88ED\u88EE\u88EF\u88F2\u88F5\u88F6\u88F7\u88FA\u88FB\u88FD\u88FF\u8900\u8901\u8902\u8903\u8904\u8905\u8906\u8907\u8908\u8909\u890B\u890C\u890D\u890E\u890F\u8911\u8914\u8915\u8916\u8917\u8918\u891C\u891D\u891E\u891F\u8920\u8922\u8923\u8924\u8926\u8927\u8928\u8929\u892C\u892D\u892E\u892F\u8931\u8932\u8933\u8935\u8937\u8938\u8939\u893A\u893B\u893C\u893D\u893E\u893F\u8940\u8942\u8943\u8945\u8946\u8947\u8948\u8949\u894A\u894B\u894C\u894D\u894E\u894F\u8950\u8951\u8952\u8953\u8954\u8955\u8956\u8957\u8958\u8959\u895A\u895B\u895C\u895D\u8960\u8961\u8962\u8963\u8964\u8965\u8967\u8968\u8969\u896A\u896B\u896C\u896D\u896E\u896F\u8970\u8971\u8972\u8973\u8974\u8975\u8976\u8977\u8978\u8979\u897A\u897C\u897D\u897E\u8980\u8982\u8984\u8985\u8987\u8988\u8989\u898A\u898B\u898C\u898D\u898E\u898F\u8990\u8991\u8992\u8993\u8994\u8995\u8996\u8997\u8998\u8999\u899A\u899B\u899C\u899D\u899E\u899F\u89A0\u89A1\u89A2\u89A3\u89A4\u89A5\u89A6\u89A7\u89A8\u89A9\u89AA\u89AB\u89AC\u89AD\u89AE\u89AF\u89B0\u89B1\u89B2\u89B3\u89B4\u89B5\u89B6\u89B7\u89B8\u89B9\u89BA\u89BB\u89BC\u89BD\u89BE\u89BF\u89C0\u89C3\u89CD\u89D1\u89D3\u89D4\u89D5\u89D7\u89D8\u89D9\u89DB\u89DD\u89DF\u89E0\u89E1\u89E2\u89E4\u89E7\u89E8\u89E9\u89EA\u89EC\u89ED\u89EE\u89F0\u89F1\u89F2\u89F4\u89F5\u89F6\u89F7\u89F8\u89F9\u89FA\u89FB\u89FC\u89FD\u89FE\u89FF\u8A01\u8A02\u8A03\u8A04\u8A05\u8A06\u8A08\u8A09\u8A0A\u8A0B\u8A0C\u8A0D\u8A0E\u8A0F\u8A10\u8A11\u8A12\u8A13\u8A14\u8A15\u8A16\u8A17\u8A18\u8A19\u8A1A\u8A1B\u8A1C\u8A1D\u8A1E\u8A1F\u8A20\u8A21\u8A22\u8A23\u8A24\u8A25\u8A26\u8A27\u8A28\u8A29\u8A2A\u8A2B\u8A2C\u8A2D\u8A2E\u8A2F\u8A30\u8A31\u8A32\u8A33\u8A34\u8A35\u8A36\u8A37\u8A38\u8A39\u8A3A\u8A3B\u8A3C\u8A3D\u8A3F\u8A40\u8A41\u8A42\u8A43\u8A44\u8A45\u8A46\u8A47\u8A49\u8A4A\u8A4B\u8A4C\u8A4D\u8A4E\u8A4F\u8A50\u8A51\u8A52\u8A53\u8A54\u8A55\u8A56\u8A57\u8A58\u8A59\u8A5A\u8A5B\u8A5C\u8A5D\u8A5E\u8A5F\u8A60\u8A61\u8A62\u8A63\u8A64\u8A65\u8A66\u8A67\u8A68\u8A69\u8A6A\u8A6B\u8A6C\u8A6D\u8A6E\u8A6F\u8A70\u8A71\u8A72\u8A73\u8A74\u8A75\u8A76\u8A77\u8A78\u8A7A\u8A7B\u8A7C\u8A7D\u8A7E\u8A7F\u8A80\u8A81\u8A82\u8A83\u8A84\u8A85\u8A86\u8A87\u8A88\u8A8B\u8A8C\u8A8D\u8A8E\u8A8F\u8A90\u8A91\u8A92\u8A94\u8A95\u8A96\u8A97\u8A98\u8A99\u8A9A\u8A9B\u8A9C\u8A9D\u8A9E\u8A9F\u8AA0\u8AA1\u8AA2\u8AA3\u8AA4\u8AA5\u8AA6\u8AA7\u8AA8\u8AA9\u8AAA\u8AAB\u8AAC\u8AAD\u8AAE\u8AAF\u8AB0\u8AB1\u8AB2\u8AB3\u8AB4\u8AB5\u8AB6\u8AB7\u8AB8\u8AB9\u8ABA\u8ABB\u8ABC\u8ABD\u8ABE\u8ABF\u8AC0\u8AC1\u8AC2\u8AC3\u8AC4\u8AC5\u8AC6\u8AC7\u8AC8\u8AC9\u8ACA\u8ACB\u8ACC\u8ACD\u8ACE\u8ACF\u8AD0\u8AD1\u8AD2\u8AD3\u8AD4\u8AD5\u8AD6\u8AD7\u8AD8\u8AD9\u8ADA\u8ADB\u8ADC\u8ADD\u8ADE\u8ADF\u8AE0\u8AE1\u8AE2\u8AE3\u8AE4\u8AE5\u8AE6\u8AE7\u8AE8\u8AE9\u8AEA\u8AEB\u8AEC\u8AED\u8AEE\u8AEF\u8AF0\u8AF1\u8AF2\u8AF3\u8AF4\u8AF5\u8AF6\u8AF7\u8AF8\u8AF9\u8AFA\u8AFB\u8AFC\u8AFD\u8AFE\u8AFF\u8B00\u8B01\u8B02\u8B03\u8B04\u8B05\u8B06\u8B08\u8B09\u8B0A\u8B0B\u8B0C\u8B0D\u8B0E\u8B0F\u8B10\u8B11\u8B12\u8B13\u8B14\u8B15\u8B16\u8B17\u8B18\u8B19\u8B1A\u8B1B\u8B1C\u8B1D\u8B1E\u8B1F\u8B20\u8B21\u8B22\u8B23\u8B24\u8B25\u8B27\u8B28\u8B29\u8B2A\u8B2B\u8B2C\u8B2D\u8B2E\u8B2F\u8B30\u8B31\u8B32\u8B33\u8B34\u8B35\u8B36\u8B37\u8B38\u8B39\u8B3A\u8B3B\u8B3C\u8B3D\u8B3E\u8B3F\u8B40\u8B41\u8B42\u8B43\u8B44\u8B45\u8B46\u8B47\u8B48\u8B49\u8B4A\u8B4B\u8B4C\u8B4D\u8B4E\u8B4F\u8B50\u8B51\u8B52\u8B53\u8B54\u8B55\u8B56\u8B57\u8B58\u8B59\u8B5A\u8B5B\u8B5C\u8B5D\u8B5E\u8B5F\u8B60\u8B61\u8B62\u8B63\u8B64\u8B65\u8B67\u8B68\u8B69\u8B6A\u8B6B\u8B6D\u8B6E\u8B6F\u8B70\u8B71\u8B72\u8B73\u8B74\u8B75\u8B76\u8B77\u8B78\u8B79\u8B7A\u8B7B\u8B7C\u8B7D\u8B7E\u8B7F\u8B80\u8B81\u8B82\u8B83\u8B84\u8B85\u8B86\u8B87\u8B88\u8B89\u8B8A\u8B8B\u8B8C\u8B8D\u8B8E\u8B8F\u8B90\u8B91\u8B92\u8B93\u8B94\u8B95\u8B96\u8B97\u8B98\u8B99\u8B9A\u8B9B\u8B9C\u8B9D\u8B9E\u8B9F\u8BA0\u8BAC\u8BB1\u8BBB\u8BC7\u8BD0\u8BEA\u8C09\u8C1E\u8C2B\u8C38\u8C39\u8C3A\u8C3B\u8C3C\u8C3D\u8C3E\u8C3F\u8C40\u8C42\u8C43\u8C44\u8C45\u8C48\u8C4A\u8C4B\u8C4D\u8C4E\u8C4F\u8C50\u8C51\u8C52\u8C53\u8C54\u8C56\u8C57\u8C58\u8C59\u8C5B\u8C5C\u8C5D\u8C5E\u8C5F\u8C60\u8C63\u8C64\u8C65\u8C66\u8C67\u8C68\u8C69\u8C6C\u8C6D\u8C6E\u8C6F\u8C70\u8C71\u8C72\u8C74\u8C75\u8C76\u8C77\u8C7B\u8C7C\u8C7D\u8C7E\u8C7F\u8C80\u8C81\u8C83\u8C84\u8C86\u8C87\u8C88\u8C8B\u8C8D\u8C8E\u8C8F\u8C90\u8C91\u8C92\u8C93\u8C95\u8C96\u8C97\u8C99\u8C9A\u8C9B\u8C9C\u8C9D\u8C9E\u8C9F\u8CA0\u8CA1\u8CA2\u8CA3\u8CA4\u8CA5\u8CA6\u8CA7\u8CA8\u8CA9\u8CAA\u8CAB\u8CAC\u8CAD\u8CAE\u8CAF\u8CB0\u8CB1\u8CB2\u8CB3\u8CB4\u8CB5\u8CB6\u8CB7\u8CB8\u8CB9\u8CBA\u8CBB\u8CBC\u8CBD\u8CBE\u8CBF\u8CC0\u8CC1\u8CC2\u8CC3\u8CC4\u8CC5\u8CC6\u8CC7\u8CC8\u8CC9\u8CCA\u8CCB\u8CCC\u8CCD\u8CCE\u8CCF\u8CD0\u8CD1\u8CD2\u8CD3\u8CD4\u8CD5\u8CD6\u8CD7\u8CD8\u8CD9\u8CDA\u8CDB\u8CDC\u8CDD\u8CDE\u8CDF\u8CE0\u8CE1\u8CE2\u8CE3\u8CE4\u8CE5\u8CE6\u8CE7\u8CE8\u8CE9\u8CEA\u8CEB\u8CEC\u8CED\u8CEE\u8CEF\u8CF0\u8CF1\u8CF2\u8CF3\u8CF4\u8CF5\u8CF6\u8CF7\u8CF8\u8CF9\u8CFA\u8CFB\u8CFC\u8CFD\u8CFE\u8CFF\u8D00\u8D01\u8D02\u8D03\u8D04\u8D05\u8D06\u8D07\u8D08\u8D09\u8D0A\u8D0B\u8D0C\u8D0D\u8D0E\u8D0F\u8D10\u8D11\u8D12\u8D13\u8D14\u8D15\u8D16\u8D17\u8D18\u8D19\u8D1A\u8D1B\u8D1C\u8D20\u8D26\u8D4D\u8D51\u8D52\u8D57\u8D5F\u8D65\u8D68\u8D69\u8D6A\u8D6C\u8D6E\u8D6F\u8D71\u8D72\u8D78\u8D79\u8D7A\u8D7B\u8D7C\u8D7D\u8D7E\u8D7F\u8D80\u8D82\u8D83\u8D86\u8D87\u8D88\u8D89\u8D8C\u8D8D\u8D8E\u8D8F\u8D90\u8D92\u8D93\u8D95\u8D96\u8D97\u8D98\u8D99\u8D9A\u8D9B\u8D9C\u8D9D\u8D9E\u8DA0\u8DA1\u8DA2\u8DA4\u8DA5\u8DA6\u8DA7\u8DA8\u8DA9\u8DAA\u8DAB\u8DAC\u8DAD\u8DAE\u8DAF\u8DB0\u8DB2\u8DB4\u8DB6\u8DB7\u8DB9\u8DBB\u8DBD\u8DC0\u8DC1\u8DC2\u8DC5\u8DC7\u8DC8\u8DC9\u8DCA\u8DCD\u8DD0\u8DD2\u8DD3\u8DD4\u8DD5\u8DD8\u8DD9\u8DDC\u8DE0\u8DE1\u8DE2\u8DE5\u8DE6\u8DE7\u8DE9\u8DED\u8DEE\u8DF0\u8DF1\u8DF2\u8DF4\u8DF6\u8DFA\u8DFC\u8DFE\u8DFF\u8E00\u8E01\u8E02\u8E03\u8E04\u8E06\u8E07\u8E08\u8E0B\u8E0D\u8E0E\u8E10\u8E11\u8E12\u8E13\u8E15\u8E16\u8E17\u8E18\u8E19\u8E1A\u8E1B\u8E1C\u8E20\u8E21\u8E24\u8E25\u8E26\u8E27\u8E28\u8E2B\u8E2D\u8E2E\u8E30\u8E32\u8E33\u8E34\u8E36\u8E37\u8E38\u8E3B\u8E3C\u8E3E\u8E3F\u8E43\u8E45\u8E46\u8E4C\u8E4D\u8E4E\u8E4F\u8E50\u8E53\u8E54\u8E55\u8E56\u8E57\u8E58\u8E5A\u8E5B\u8E5C\u8E5D\u8E5E\u8E5F\u8E60\u8E61\u8E62\u8E63\u8E64\u8E65\u8E66\u8E67\u8E68\u8E6A\u8E6B\u8E6E\u8E71\u8E73\u8E75\u8E77\u8E78\u8E79\u8E7A\u8E7B\u8E7D\u8E7E\u8E7F\u8E80\u8E82\u8E83\u8E84\u8E86\u8E88\u8E89\u8E8A\u8E8B\u8E8C\u8E8D\u8E8E\u8E91\u8E92\u8E93\u8E95\u8E96\u8E97\u8E98\u8E99\u8E9A\u8E9B\u8E9D\u8E9F\u8EA0\u8EA1\u8EA2\u8EA3\u8EA4\u8EA5\u8EA6\u8EA7\u8EA8\u8EA9\u8EAA\u8EAD\u8EAE\u8EB0\u8EB1\u8EB3\u8EB4\u8EB5\u8EB6\u8EB7\u8EB8\u8EB9\u8EBA\u8EBB\u8EBC\u8EBD\u8EBE\u8EBF\u8EC0\u8EC1\u8EC2\u8EC3\u8EC4\u8EC5\u8EC6\u8EC7\u8EC8\u8EC9\u8ECA\u8ECB\u8ECC\u8ECD\u8ECF\u8ED0\u8ED1\u8ED2\u8ED3\u8ED4\u8ED5\u8ED6\u8ED7\u8ED8\u8ED9\u8EDA\u8EDB\u8EDC\u8EDD\u8EDE\u8EDF\u8EE0\u8EE1\u8EE2\u8EE3\u8EE4\u8EE5\u8EE6\u8EE7\u8EE8\u8EE9\u8EEA\u8EEB\u8EEC\u8EED\u8EEE\u8EEF\u8EF0\u8EF1\u8EF2\u8EF3\u8EF4\u8EF5\u8EF6\u8EF7\u8EF8\u8EF9\u8EFA\u8EFB\u8EFC\u8EFD\u8EFE\u8EFF\u8F00\u8F01\u8F02\u8F03\u8F04\u8F05\u8F06\u8F07\u8F08\u8F09\u8F0A\u8F0B\u8F0C\u8F0D\u8F0E\u8F0F\u8F10\u8F11\u8F12\u8F13\u8F14\u8F15\u8F16\u8F17\u8F18\u8F19\u8F1A\u8F1B\u8F1C\u8F1D\u8F1E\u8F1F\u8F20\u8F21\u8F22\u8F23\u8F24\u8F25\u8F26\u8F27\u8F28\u8F29\u8F2A\u8F2B\u8F2C\u8F2D\u8F2E\u8F2F\u8F30\u8F31\u8F32\u8F33\u8F34\u8F35\u8F36\u8F37\u8F38\u8F39\u8F3A\u8F3B\u8F3C\u8F3D\u8F3E\u8F3F\u8F40\u8F41\u8F42\u8F43\u8F44\u8F45\u8F46\u8F47\u8F48\u8F49\u8F4A\u8F4B\u8F4C\u8F4D\u8F4E\u8F4F\u8F50\u8F51\u8F52\u8F53\u8F54\u8F55\u8F56\u8F57\u8F58\u8F59\u8F5A\u8F5B\u8F5C\u8F5D\u8F5E\u8F5F\u8F60\u8F61\u8F62\u8F63\u8F64\u8F65\u8F6A\u8F71\u8F77\u8F80\u8F8C\u8F92\u8F9D\u8FA0\u8FA1\u8FA2\u8FA4\u8FA5\u8FA6\u8FA7\u8FAA\u8FAC\u8FAD\u8FAE\u8FAF\u8FB2\u8FB3\u8FB4\u8FB5\u8FB6\u8FB7\u8FB8\u8FBA\u8FBB\u8FBC\u8FBF\u8FC0\u8FC3\u8FC6\u8FC9\u8FCA\u8FCB\u8FCC\u8FCD\u8FCF\u8FD2\u8FD6\u8FD7\u8FDA\u8FE0\u8FE1\u8FE3\u8FE7\u8FEC\u8FEF\u8FF1\u8FF2\u8FF4\u8FF5\u8FF6\u8FFA\u8FFB\u8FFC\u8FFE\u8FFF\u9007\u9008\u900C\u900E\u9013\u9015\u9018\u9019\u901C\u9023\u9024\u9025\u9027\u9028\u9029\u902A\u902B\u902C\u9030\u9031\u9032\u9033\u9034\u9037\u9039\u903A\u903D\u903F\u9040\u9043\u9045\u9046\u9048\u9049\u904A\u904B\u904C\u904E\u9054\u9055\u9056\u9059\u905A\u905C\u905D\u905E\u905F\u9060\u9061\u9064\u9066\u9067\u9069\u906A\u906B\u906C\u906F\u9070\u9071\u9072\u9073\u9076\u9077\u9078\u9079\u907A\u907B\u907C\u907E\u9081\u9084\u9085\u9086\u9087\u9089\u908A\u908C\u908D\u908E\u908F\u9090\u9092\u9094\u9096\u9098\u909A\u909C\u909E\u909F\u90A0\u90A4\u90A5\u90A7\u90A8\u90A9\u90AB\u90AD\u90B2\u90B7\u90BC\u90BD\u90BF\u90C0\u90C2\u90C3\u90C6\u90C8\u90C9\u90CB\u90CC\u90CD\u90CE\u90D2\u90D4\u90D5\u90D6\u90D8\u90D9\u90DA\u90DE\u90DF\u90E0\u90E3\u90E4\u90E5\u90E9\u90EA\u90EC\u90EE\u90F0\u90F1\u90F2\u90F3\u90F5\u90F6\u90F7\u90F9\u90FA\u90FB\u90FC\u90FF\u9100\u9101\u9103\u9105\u9106\u9107\u9108\u9109\u910A\u910B\u910C\u910D\u910E\u910F\u9110\u9111\u9112\u9113\u9114\u9115\u9116\u9117\u9118\u911A\u911B\u911C\u911D\u911F\u9120\u9121\u9124\u9125\u9126\u9127\u9128\u9129\u912A\u912B\u912C\u912D\u912E\u9130\u9132\u9133\u9134\u9135\u9136\u9137\u9138\u913A\u913B\u913C\u913D\u913E\u913F\u9140\u9141\u9142\u9144\u9145\u9147\u9148\u9151\u9153\u9154\u9155\u9156\u9158\u9159\u915A\u915B\u915C\u915E\u915F\u9160\u9166\u9167\u9168\u916B\u916D\u916F\u9170\u9173\u917A\u917B\u917C\u9180\u9181\u9182\u9183\u9184\u9186\u9188\u918A\u918C\u918E\u918F\u9193\u9194\u9195\u9196\u9197\u9198\u9199\u919A\u919C\u919D\u919E\u919F\u91A0\u91A1\u91A3\u91A4\u91A5\u91A6\u91A7\u91A8\u91A9\u91AB\u91AC\u91B0\u91B1\u91B2\u91B3\u91B6\u91B7\u91B8\u91B9\u91BB\u91BC\u91BD\u91BE\u91BF\u91C0\u91C1\u91C2\u91C3\u91C4\u91C5\u91C6\u91C8\u91CB\u91D0\u91D2\u91D3\u91D4\u91D5\u91D6\u91D7\u91D8\u91D9\u91DA\u91DB\u91DD\u91DE\u91DF\u91E0\u91E1\u91E2\u91E3\u91E4\u91E5\u91E6\u91E7\u91E8\u91E9\u91EA\u91EB\u91EC\u91ED\u91EE\u91EF\u91F0\u91F1\u91F2\u91F3\u91F4\u91F5\u91F6\u91F7\u91F8\u91F9\u91FA\u91FB\u91FC\u91FD\u91FE\u91FF\u9200\u9201\u9202\u9203\u9204\u9205\u9206\u9207\u9208\u9209\u920A\u920B\u920C\u920D\u920E\u920F\u9210\u9211\u9212\u9213\u9214\u9215\u9216\u9217\u9218\u9219\u921A\u921B\u921C\u921D\u921E\u921F\u9220\u9221\u9222\u9223\u9224\u9225\u9226\u9227\u9228\u9229\u922A\u922B\u922C\u922D\u922E\u922F\u9230\u9231\u9232\u9233\u9234\u9235\u9236\u9237\u9238\u9239\u923A\u923B\u923C\u923D\u923E\u923F\u9240\u9241\u9242\u9243\u9244\u9245\u9246\u9247\u9248\u9249\u924A\u924B\u924C\u924D\u924E\u924F\u9250\u9251\u9252\u9253\u9254\u9255\u9256\u9257\u9258\u9259\u925A\u925B\u925C\u925D\u925E\u925F\u9260\u9261\u9262\u9263\u9264\u9265\u9266\u9267\u9268\u9269\u926A\u926B\u926C\u926D\u926E\u926F\u9270\u9271\u9272\u9273\u9275\u9276\u9277\u9278\u9279\u927A\u927B\u927C\u927D\u927E\u927F\u9280\u9281\u9282\u9283\u9284\u9285\u9286\u9287\u9288\u9289\u928A\u928B\u928C\u928D\u928F\u9290\u9291\u9292\u9293\u9294\u9295\u9296\u9297\u9298\u9299\u929A\u929B\u929C\u929D\u929E\u929F\u92A0\u92A1\u92A2\u92A3\u92A4\u92A5\u92A6\u92A7\u92A8\u92A9\u92AA\u92AB\u92AC\u92AD\u92AF\u92B0\u92B1\u92B2\u92B3\u92B4\u92B5\u92B6\u92B7\u92B8\u92B9\u92BA\u92BB\u92BC\u92BD\u92BE\u92BF\u92C0\u92C1\u92C2\u92C3\u92C4\u92C5\u92C6\u92C7\u92C9\u92CA\u92CB\u92CC\u92CD\u92CE\u92CF\u92D0\u92D1\u92D2\u92D3\u92D4\u92D5\u92D6\u92D7\u92D8\u92D9\u92DA\u92DB\u92DC\u92DD\u92DE\u92DF\u92E0\u92E1\u92E2\u92E3\u92E4\u92E5\u92E6\u92E7\u92E8\u92E9\u92EA\u92EB\u92EC\u92ED\u92EE\u92EF\u92F0\u92F1\u92F2\u92F3\u92F4\u92F5\u92F6\u92F7\u92F8\u92F9\u92FA\u92FB\u92FC\u92FD\u92FE\u92FF\u9300\u9301\u9302\u9303\u9304\u9305\u9306\u9307\u9308\u9309\u930A\u930B\u930C\u930D\u930E\u930F\u9310\u9311\u9312\u9313\u9314\u9315\u9316\u9317\u9318\u9319\u931A\u931B\u931C\u931D\u931E\u931F\u9320\u9321\u9322\u9323\u9324\u9325\u9326\u9327\u9328\u9329\u932A\u932B\u932C\u932D\u932E\u932F\u9330\u9331\u9332\u9333\u9334\u9335\u9336\u9337\u9338\u9339\u933A\u933B\u933C\u933D\u933F\u9340\u9341\u9342\u9343\u9344\u9345\u9346\u9347\u9348\u9349\u934A\u934B\u934C\u934D\u934E\u934F\u9350\u9351\u9352\u9353\u9354\u9355\u9356\u9357\u9358\u9359\u935A\u935B\u935C\u935D\u935E\u935F\u9360\u9361\u9362\u9363\u9364\u9365\u9366\u9367\u9368\u9369\u936B\u936C\u936D\u936E\u936F\u9370\u9371\u9372\u9373\u9374\u9375\u9376\u9377\u9378\u9379\u937A\u937B\u937C\u937D\u937E\u937F\u9380\u9381\u9382\u9383\u9384\u9385\u9386\u9387\u9388\u9389\u938A\u938B\u938C\u938D\u938E\u9390\u9391\u9392\u9393\u9394\u9395\u9396\u9397\u9398\u9399\u939A\u939B\u939C\u939D\u939E\u939F\u93A0\u93A1\u93A2\u93A3\u93A4\u93A5\u93A6\u93A7\u93A8\u93A9\u93AA\u93AB\u93AC\u93AD\u93AE\u93AF\u93B0\u93B1\u93B2\u93B3\u93B4\u93B5\u93B6\u93B7\u93B8\u93B9\u93BA\u93BB\u93BC\u93BD\u93BE\u93BF\u93C0\u93C1\u93C2\u93C3\u93C4\u93C5\u93C6\u93C7\u93C8\u93C9\u93CB\u93CC\u93CD\u93CE\u93CF\u93D0\u93D1\u93D2\u93D3\u93D4\u93D5\u93D7\u93D8\u93D9\u93DA\u93DB\u93DC\u93DD\u93DE\u93DF\u93E0\u93E1\u93E2\u93E3\u93E4\u93E5\u93E6\u93E7\u93E8\u93E9\u93EA\u93EB\u93EC\u93ED\u93EE\u93EF\u93F0\u93F1\u93F2\u93F3\u93F4\u93F5\u93F6\u93F7\u93F8\u93F9\u93FA\u93FB\u93FC\u93FD\u93FE\u93FF\u9400\u9401\u9402\u9403\u9404\u9405\u9406\u9407\u9408\u9409\u940A\u940B\u940C\u940D\u940E\u940F\u9410\u9411\u9412\u9413\u9414\u9415\u9416\u9417\u9418\u9419\u941A\u941B\u941C\u941D\u941E\u941F\u9420\u9421\u9422\u9423\u9424\u9425\u9426\u9427\u9428\u9429\u942A\u942B\u942C\u942D\u942E\u942F\u9430\u9431\u9432\u9433\u9434\u9435\u9436\u9437\u9438\u9439\u943A\u943B\u943C\u943D\u943F\u9440\u9441\u9442\u9443\u9444\u9445\u9446\u9447\u9448\u9449\u944A\u944B\u944C\u944D\u944E\u944F\u9450\u9451\u9452\u9453\u9454\u9455\u9456\u9457\u9458\u9459\u945A\u945B\u945C\u945D\u945E\u945F\u9460\u9461\u9462\u9463\u9464\u9465\u9466\u9467\u9468\u9469\u946A\u946C\u946D\u946E\u946F\u9470\u9471\u9472\u9473\u9474\u9475\u9476\u9477\u9478\u9479\u947A\u947B\u947C\u947D\u947E\u947F\u9480\u9481\u9482\u9483\u9484\u9485\u9487\u948D\u9491\u9494\u9495\u9496\u9498\u9499\u949A\u949B\u94AA\u94AC\u94B5\u94B7\u94BC\u94BD\u94C7\u94CF\u94D0\u94D3\u94D4\u94D5\u94D6\u94D8\u94DA\u94DE\u94DF\u94E5\u94E6\u94EF\u94F1\u94F5\u94FB\u94FC\u94FD\u9502\u9503\u9506\u950D\u950E\u950F\u9518\u951C\u951D\u9520\u9527\u9528\u952A\u952B\u9530\u9533\u953D\u953F\u9541\u9543\u9544\u9545\u9548\u954B\u954D\u954E\u9553\u9555\u955A\u9560\u9562\u9565\u9568\u9569\u956E\u9571\u9572\u9574\u9575\u9577\u9578\u9579\u957A\u957B\u957C\u957D\u957E\u9580\u9581\u9582\u9583\u9584\u9585\u9586\u9587\u9588\u9589\u958A\u958B\u958C\u958D\u958E\u958F\u9590\u9591\u9592\u9593\u9594\u9595\u9596\u9597\u9598\u9599\u959A\u959B\u959C\u959D\u959E\u959F\u95A0\u95A1\u95A2\u95A3\u95A4\u95A5\u95A6\u95A7\u95A8\u95A9\u95AA\u95AB\u95AC\u95AD\u95AE\u95AF\u95B0\u95B1\u95B2\u95B3\u95B4\u95B5\u95B6\u95B7\u95B8\u95B9\u95BA\u95BB\u95BC\u95BD\u95BE\u95BF\u95C0\u95C1\u95C2\u95C3\u95C4\u95C5\u95C6\u95C7\u95C8\u95C9\u95CA\u95CB\u95CC\u95CD\u95CE\u95CF\u95D0\u95D1\u95D2\u95D3\u95D4\u95D5\u95D6\u95D7\u95D8\u95D9\u95DA\u95DB\u95DC\u95DD\u95DE\u95DF\u95E0\u95E1\u95E2\u95E3\u95E4\u95E5\u95E6\u95E7\u95EC\u95FF\u9607\u9613\u9618\u961B\u961D\u961E\u9620\u9623\u9624\u9625\u9626\u9627\u9628\u9629\u962B\u962C\u962D\u962F\u9630\u9637\u9638\u9639\u963A\u963E\u9641\u9643\u964A\u964E\u964F\u9651\u9652\u9653\u9656\u9657\u9658\u9659\u965A\u965C\u965D\u965E\u9660\u9663\u9665\u9666\u966B\u966D\u966E\u966F\u9670\u9671\u9673\u9678\u9679\u967A\u967B\u967C\u967D\u967E\u967F\u9680\u9681\u9682\u9683\u9684\u9687\u9689\u968A\u968C\u968E\u9691\u9692\u9693\u9695\u9696\u969A\u969B\u969D\u969E\u969F\u96A0\u96A1\u96A2\u96A3\u96A4\u96A5\u96A6\u96A8\u96A9\u96AA\u96AB\u96AC\u96AD\u96AE\u96AF\u96B1\u96B2\u96B4\u96B5\u96B7\u96B8\u96BA\u96BB\u96BF\u96C2\u96C3\u96C8\u96CA\u96CB\u96D0\u96D1\u96D3\u96D4\u96D6\u96D7\u96D8\u96D9\u96DA\u96DB\u96DC\u96DD\u96DE\u96DF\u96E1\u96E2\u96E3\u96E4\u96E5\u96E6\u96E7\u96EB\u96EC\u96ED\u96EE\u96F0\u96F1\u96F2\u96F4\u96F5\u96F8\u96FA\u96FB\u96FC\u96FD\u96FF\u9702\u9703\u9705\u970A\u970B\u970C\u9710\u9711\u9712\u9714\u9715\u9717\u9718\u9719\u971A\u971B\u971D\u971F\u9720\u9721\u9722\u9723\u9724\u9725\u9726\u9727\u9728\u9729\u972B\u972C\u972E\u972F\u9731\u9733\u9734\u9735\u9736\u9737\u973A\u973B\u973C\u973D\u973F\u9740\u9741\u9742\u9743\u9744\u9745\u9746\u9747\u9748\u9749\u974A\u974B\u974C\u974D\u974E\u974F\u9750\u9751\u9754\u9755\u9757\u9758\u975A\u975C\u975D\u975F\u9763\u9764\u9766\u9767\u9768\u976A\u976B\u976C\u976D\u976E\u976F\u9770\u9771\u9772\u9775\u9777\u9778\u9779\u977A\u977B\u977D\u977E\u977F\u9780\u9781\u9782\u9783\u9784\u9786\u9787\u9788\u9789\u978A\u978C\u978E\u978F\u9790\u9792\u9793\u9795\u9796\u9797\u9799\u979A\u979B\u979C\u979D\u979E\u979F\u97A1\u97A2\u97A4\u97A5\u97A6\u97A7\u97A8\u97A9\u97AA\u97AC\u97AE\u97B0\u97B1\u97B3\u97B5\u97B6\u97B7\u97B8\u97B9\u97BA\u97BB\u97BC\u97BD\u97BE\u97BF\u97C0\u97C1\u97C2\u97C3\u97C4\u97C5\u97C6\u97C7\u97C8\u97C9\u97CA\u97CB\u97CC\u97CD\u97CE\u97CF\u97D0\u97D1\u97D2\u97D3\u97D4\u97D5\u97D6\u97D7\u97D8\u97D9\u97DA\u97DB\u97DC\u97DD\u97DE\u97DF\u97E0\u97E1\u97E2\u97E3\u97E4\u97E5\u97E8\u97EE\u97EF\u97F0\u97F1\u97F2\u97F4\u97F7\u97F8\u97F9\u97FA\u97FB\u97FC\u97FD\u97FE\u97FF\u9800\u9801\u9802\u9803\u9804\u9805\u9806\u9807\u9808\u9809\u980A\u980B\u980C\u980D\u980E\u980F\u9810\u9811\u9812\u9813\u9814\u9815\u9816\u9817\u9818\u9819\u981A\u981B\u981C\u981D\u981E\u981F\u9820\u9821\u9822\u9823\u9824\u9825\u9826\u9827\u9828\u9829\u982A\u982B\u982C\u982D\u982E\u982F\u9830\u9831\u9832\u9833\u9834\u9835\u9836\u9837\u9838\u9839\u983A\u983B\u983C\u983D\u983E\u983F\u9840\u9841\u9842\u9843\u9844\u9845\u9846\u9847\u9848\u9849\u984A\u984B\u984C\u984D\u984E\u984F\u9850\u9851\u9852\u9853\u9854\u9855\u9856\u9857\u9858\u9859\u985A\u985B\u985C\u985D\u985E\u985F\u9860\u9861\u9862\u9863\u9864\u9865\u9866\u9867\u9868\u9869\u986A\u986B\u986C\u986D\u986E\u986F\u9870\u9871\u9872\u9873\u9874\u988B\u988E\u9892\u9893\u9895\u9899\u989C\u98A3\u98A5\u98A8\u98A9\u98AA\u98AB\u98AC\u98AD\u98AE\u98AF\u98B0\u98B1\u98B2\u98B3\u98B4\u98B5\u98B6\u98B7\u98B8\u98B9\u98BA\u98BB\u98BC\u98BD\u98BE\u98BF\u98C0\u98C1\u98C2\u98C3\u98C4\u98C5\u98C6\u98C7\u98C8\u98C9\u98CA\u98CB\u98CC\u98CD\u98CF\u98D0\u98D4\u98D6\u98D7\u98DA\u98DB\u98DC\u98DD\u98E0\u98E1\u98E2\u98E3\u98E4\u98E5\u98E6\u98E9\u98EA\u98EB\u98EC\u98ED\u98EE\u98EF\u98F0\u98F1\u98F2\u98F3\u98F4\u98F5\u98F6\u98F7\u98F8\u98F9\u98FA\u98FB\u98FC\u98FD\u98FE\u98FF\u9900\u9901\u9902\u9903\u9904\u9905\u9906\u9907\u9908\u9909\u990A\u990B\u990C\u990E\u990F\u9911\u9912\u9913\u9914\u9915\u9916\u9917\u9918\u9919\u991A\u991B\u991C\u991D\u991E\u991F\u9920\u9921\u9922\u9923\u9924\u9925\u9926\u9927\u9928\u9929\u992A\u992B\u992C\u992D\u992F\u9930\u9931\u9932\u9933\u9934\u9935\u9936\u9937\u9938\u9939\u993A\u993B\u993C\u993D\u993E\u993F\u9940\u9941\u9942\u9943\u9944\u9945\u9946\u9947\u9948\u9949\u994A\u994B\u994C\u994D\u994E\u994F\u9950\u9951\u9952\u9953\u9956\u9957\u9958\u9959\u995A\u995B\u995C\u995D\u995E\u995F\u9960\u9961\u9962\u9963\u9964\u9966\u996E\u9973\u9978\u9979\u997B\u997E\u9980\u9982\u9983\u9987\u9989\u998C\u998D\u998E\u9993\u9995\u999A\u999B\u999C\u999D\u999E\u999F\u99A0\u99A1\u99A2\u99A3\u99A4\u99A6\u99A7\u99A9\u99AA\u99AB\u99AC\u99AD\u99AE\u99AF\u99B0\u99B1\u99B2\u99B3\u99B4\u99B5\u99B6\u99B7\u99B8\u99B9\u99BA\u99BB\u99BC\u99BD\u99BE\u99BF\u99C0\u99C1\u99C2\u99C3\u99C4\u99C5\u99C6\u99C7\u99C8\u99C9\u99CA\u99CB\u99CC\u99CD\u99CE\u99CF\u99D0\u99D1\u99D2\u99D3\u99D4\u99D5\u99D6\u99D7\u99D8\u99D9\u99DA\u99DB\u99DC\u99DD\u99DE\u99DF\u99E0\u99E1\u99E2\u99E3\u99E4\u99E5\u99E6\u99E7\u99E8\u99E9\u99EA\u99EB\u99EC\u99ED\u99EE\u99EF\u99F0\u99F1\u99F2\u99F3\u99F4\u99F5\u99F6\u99F7\u99F8\u99F9\u99FA\u99FB\u99FC\u99FD\u99FE\u99FF\u9A00\u9A01\u9A02\u9A03\u9A04\u9A05\u9A06\u9A07\u9A08\u9A09\u9A0A\u9A0B\u9A0C\u9A0D\u9A0E\u9A0F\u9A10\u9A11\u9A12\u9A13\u9A14\u9A15\u9A16\u9A17\u9A18\u9A19\u9A1A\u9A1B\u9A1C\u9A1D\u9A1E\u9A1F\u9A20\u9A21\u9A22\u9A23\u9A24\u9A25\u9A26\u9A27\u9A28\u9A29\u9A2A\u9A2B\u9A2C\u9A2D\u9A2E\u9A2F\u9A30\u9A31\u9A32\u9A33\u9A34\u9A35\u9A36\u9A37\u9A38\u9A39\u9A3A\u9A3B\u9A3C\u9A3D\u9A3E\u9A3F\u9A40\u9A41\u9A42\u9A43\u9A44\u9A45\u9A46\u9A47\u9A48\u9A49\u9A4A\u9A4B\u9A4C\u9A4D\u9A4E\u9A4F\u9A50\u9A51\u9A52\u9A53\u9A54\u9A55\u9A56\u9A57\u9A58\u9A59\u9A5A\u9A5B\u9A5C\u9A5D\u9A5E\u9A5F\u9A60\u9A61\u9A62\u9A63\u9A64\u9A65\u9A66\u9A67\u9A68\u9A69\u9A6A\u9A6B\u9A72\u9A83\u9A89\u9A8D\u9A8E\u9A94\u9A95\u9A99\u9AA6\u9AA9\u9AAA\u9AAB\u9AAC\u9AAD\u9AAE\u9AAF\u9AB2\u9AB3\u9AB4\u9AB5\u9AB9\u9ABB\u9ABD\u9ABE\u9ABF\u9AC3\u9AC4\u9AC6\u9AC7\u9AC8\u9AC9\u9ACA\u9ACD\u9ACE\u9ACF\u9AD0\u9AD2\u9AD4\u9AD5\u9AD6\u9AD7\u9AD9\u9ADA\u9ADB\u9ADC\u9ADD\u9ADE\u9AE0\u9AE2\u9AE3\u9AE4\u9AE5\u9AE7\u9AE8\u9AE9\u9AEA\u9AEC\u9AEE\u9AF0\u9AF1\u9AF2\u9AF3\u9AF4\u9AF5\u9AF6\u9AF7\u9AF8\u9AFA\u9AFC\u9AFD\u9AFE\u9AFF\u9B00\u9B01\u9B02\u9B04\u9B05\u9B06\u9B07\u9B09\u9B0A\u9B0B\u9B0C\u9B0D\u9B0E\u9B0F\u9B10\u9B11\u9B12\u9B14\u9B15\u9B16\u9B17\u9B18\u9B19\u9B1A\u9B1B\u9B1C\u9B1D\u9B1E\u9B20\u9B21\u9B22\u9B24\u9B25\u9B26\u9B27\u9B28\u9B29\u9B2A\u9B2B\u9B2C\u9B2D\u9B2E\u9B30\u9B31\u9B33\u9B34\u9B35\u9B36\u9B37\u9B38\u9B39\u9B3A\u9B3D\u9B3E\u9B3F\u9B40\u9B46\u9B4A\u9B4B\u9B4C\u9B4E\u9B50\u9B52\u9B53\u9B55\u9B56\u9B57\u9B58\u9B59\u9B5A\u9B5B\u9B5C\u9B5D\u9B5E\u9B5F\u9B60\u9B61\u9B62\u9B63\u9B64\u9B65\u9B66\u9B67\u9B68\u9B69\u9B6A\u9B6B\u9B6C\u9B6D\u9B6E\u9B6F\u9B70\u9B71\u9B72\u9B73\u9B74\u9B75\u9B76\u9B77\u9B78\u9B79\u9B7A\u9B7B\u9B7C\u9B7D\u9B7E\u9B7F\u9B80\u9B81\u9B82\u9B83\u9B84\u9B85\u9B86\u9B87\u9B88\u9B89\u9B8A\u9B8B\u9B8C\u9B8D\u9B8E\u9B8F\u9B90\u9B91\u9B92\u9B93\u9B94\u9B95\u9B96\u9B97\u9B98\u9B99\u9B9A\u9B9B\u9B9C\u9B9D\u9B9E\u9B9F\u9BA0\u9BA1\u9BA2\u9BA3\u9BA4\u9BA5\u9BA6\u9BA7\u9BA8\u9BA9\u9BAA\u9BAB\u9BAC\u9BAD\u9BAE\u9BAF\u9BB0\u9BB1\u9BB2\u9BB3\u9BB4\u9BB5\u9BB6\u9BB7\u9BB8\u9BB9\u9BBA\u9BBB\u9BBC\u9BBD\u9BBE\u9BBF\u9BC0\u9BC1\u9BC2\u9BC3\u9BC4\u9BC5\u9BC6\u9BC7\u9BC8\u9BC9\u9BCA\u9BCB\u9BCC\u9BCD\u9BCE\u9BCF\u9BD0\u9BD1\u9BD2\u9BD3\u9BD4\u9BD5\u9BD6\u9BD7\u9BD8\u9BD9\u9BDA\u9BDB\u9BDC\u9BDD\u9BDE\u9BDF\u9BE0\u9BE1\u9BE2\u9BE3\u9BE4\u9BE5\u9BE6\u9BE7\u9BE8\u9BE9\u9BEA\u9BEB\u9BEC\u9BED\u9BEE\u9BEF\u9BF0\u9BF1\u9BF2\u9BF3\u9BF4\u9BF5\u9BF6\u9BF7\u9BF8\u9BF9\u9BFA\u9BFB\u9BFC\u9BFD\u9BFE\u9BFF\u9C00\u9C01\u9C02\u9C03\u9C04\u9C05\u9C06\u9C07\u9C08\u9C09\u9C0A\u9C0B\u9C0C\u9C0D\u9C0E\u9C0F\u9C10\u9C11\u9C12\u9C13\u9C14\u9C15\u9C16\u9C17\u9C18\u9C19\u9C1A\u9C1B\u9C1C\u9C1D\u9C1E\u9C1F\u9C20\u9C21\u9C22\u9C23\u9C24\u9C25\u9C26\u9C27\u9C28\u9C29\u9C2A\u9C2B\u9C2C\u9C2D\u9C2E\u9C2F\u9C30\u9C31\u9C32\u9C33\u9C34\u9C35\u9C36\u9C37\u9C38\u9C39\u9C3A\u9C3B\u9C3C\u9C3D\u9C3E\u9C3F\u9C40\u9C41\u9C42\u9C43\u9C44\u9C45\u9C46\u9C47\u9C48\u9C49\u9C4A\u9C4B\u9C4C\u9C4D\u9C4E\u9C4F\u9C50\u9C51\u9C52\u9C53\u9C54\u9C55\u9C56\u9C57\u9C58\u9C59\u9C5A\u9C5B\u9C5C\u9C5D\u9C5E\u9C5F\u9C60\u9C61\u9C62\u9C63\u9C64\u9C65\u9C66\u9C67\u9C68\u9C69\u9C6A\u9C6B\u9C6C\u9C6D\u9C6E\u9C6F\u9C70\u9C71\u9C72\u9C73\u9C74\u9C75\u9C76\u9C77\u9C78\u9C79\u9C7A\u9C7B\u9C7D\u9C7E\u9C7F\u9C80\u9C83\u9C84\u9C85\u9C86\u9C87\u9C89\u9C8A\u9C8C\u9C8F\u9C93\u9C96\u9C97\u9C98\u9C99\u9C9D\u9C9E\u9CAA\u9CAC\u9CAF\u9CB4\u9CB6\u9CB9\u9CBA\u9CBC\u9CBE\u9CBF\u9CC0\u9CC1\u9CC2\u9CC8\u9CC9\u9CCA\u9CCB\u9CD1\u9CD2\u9CD5\u9CD8\u9CD9\u9CDA\u9CDB\u9CE0\u9CE1\u9CE3\u9CE4\u9CE5\u9CE6\u9CE7\u9CE8\u9CE9\u9CEA\u9CEB\u9CEC\u9CED\u9CEE\u9CEF\u9CF0\u9CF1\u9CF2\u9CF3\u9CF4\u9CF5\u9CF6\u9CF7\u9CF8\u9CF9\u9CFA\u9CFB\u9CFC\u9CFD\u9CFE\u9CFF\u9D00\u9D01\u9D02\u9D03\u9D04\u9D05\u9D06\u9D07\u9D08\u9D09\u9D0A\u9D0B\u9D0C\u9D0D\u9D0E\u9D0F\u9D10\u9D11\u9D12\u9D13\u9D14\u9D15\u9D16\u9D17\u9D18\u9D19\u9D1A\u9D1B\u9D1C\u9D1D\u9D1E\u9D1F\u9D20\u9D21\u9D22\u9D23\u9D24\u9D25\u9D26\u9D27\u9D28\u9D29\u9D2A\u9D2B\u9D2C\u9D2D\u9D2E\u9D2F\u9D30\u9D31\u9D32\u9D33\u9D34\u9D35\u9D36\u9D37\u9D38\u9D39\u9D3A\u9D3B\u9D3C\u9D3D\u9D3E\u9D3F\u9D40\u9D41\u9D42\u9D43\u9D44\u9D45\u9D46\u9D47\u9D48\u9D49\u9D4A\u9D4B\u9D4C\u9D4D\u9D4E\u9D4F\u9D50\u9D51\u9D52\u9D53\u9D54\u9D55\u9D56\u9D57\u9D58\u9D59\u9D5A\u9D5B\u9D5C\u9D5D\u9D5E\u9D5F\u9D60\u9D61\u9D62\u9D63\u9D64\u9D65\u9D66\u9D67\u9D68\u9D69\u9D6A\u9D6B\u9D6C\u9D6D\u9D6E\u9D6F\u9D70\u9D71\u9D72\u9D73\u9D74\u9D75\u9D76\u9D77\u9D78\u9D79\u9D7A\u9D7B\u9D7C\u9D7D\u9D7E\u9D7F\u9D80\u9D81\u9D82\u9D83\u9D84\u9D85\u9D86\u9D87\u9D88\u9D89\u9D8A\u9D8B\u9D8C\u9D8D\u9D8E\u9D8F\u9D90\u9D91\u9D92\u9D93\u9D94\u9D95\u9D96\u9D97\u9D98\u9D99\u9D9A\u9D9B\u9D9C\u9D9D\u9D9E\u9D9F\u9DA0\u9DA1\u9DA2\u9DA3\u9DA4\u9DA5\u9DA6\u9DA7\u9DA8\u9DA9\u9DAA\u9DAB\u9DAC\u9DAD\u9DAE\u9DAF\u9DB0\u9DB1\u9DB2\u9DB3\u9DB4\u9DB5\u9DB6\u9DB7\u9DB8\u9DB9\u9DBA\u9DBB\u9DBC\u9DBD\u9DBE\u9DBF\u9DC0\u9DC1\u9DC2\u9DC3\u9DC4\u9DC5\u9DC6\u9DC7\u9DC8\u9DC9\u9DCA\u9DCB\u9DCC\u9DCD\u9DCE\u9DCF\u9DD0\u9DD1\u9DD2\u9DD3\u9DD4\u9DD5\u9DD6\u9DD7\u9DD8\u9DD9\u9DDA\u9DDB\u9DDC\u9DDD\u9DDE\u9DDF\u9DE0\u9DE1\u9DE2\u9DE3\u9DE4\u9DE5\u9DE6\u9DE7\u9DE8\u9DE9\u9DEA\u9DEB\u9DEC\u9DED\u9DEE\u9DEF\u9DF0\u9DF1\u9DF2\u9DF3\u9DF4\u9DF5\u9DF6\u9DF7\u9DF8\u9DF9\u9DFA\u9DFB\u9DFC\u9DFD\u9DFE\u9DFF\u9E00\u9E01\u9E02\u9E03\u9E04\u9E05\u9E06\u9E07\u9E08\u9E09\u9E0A\u9E0B\u9E0C\u9E0D\u9E0E\u9E0F\u9E10\u9E11\u9E12\u9E13\u9E14\u9E15\u9E16\u9E17\u9E18\u9E19\u9E1A\u9E1B\u9E1C\u9E1D\u9E1E\u9E24\u9E27\u9E2E\u9E30\u9E34\u9E3B\u9E3C\u9E40\u9E4B\u9E4D\u9E50\u9E52\u9E53\u9E54\u9E56\u9E59\u9E5B\u9E5D\u9E5F\u9E60\u9E61\u9E62\u9E65\u9E6E\u9E6F\u9E71\u9E72\u9E74\u9E75\u9E76\u9E77\u9E78\u9E79\u9E7A\u9E7B\u9E7C\u9E7D\u9E80\u9E81\u9E83\u9E84\u9E85\u9E86\u9E89\u9E8A\u9E8C\u9E8D\u9E8E\u9E8F\u9E90\u9E91\u9E94\u9E95\u9E96\u9E97\u9E98\u9E99\u9E9A\u9E9B\u9E9C\u9E9E\u9EA0\u9EA1\u9EA2\u9EA3\u9EA4\u9EA5\u9EA7\u9EA8\u9EA9\u9EAA\u9EAB\u9EAC\u9EAD\u9EAE\u9EAF\u9EB0\u9EB1\u9EB2\u9EB3\u9EB5\u9EB6\u9EB7\u9EB9\u9EBA\u9EBC\u9EBF\u9EC0\u9EC1\u9EC2\u9EC3\u9EC5\u9EC6\u9EC7\u9EC8\u9ECA\u9ECB\u9ECC\u9ED0\u9ED2\u9ED3\u9ED5\u9ED6\u9ED7\u9ED9\u9EDA\u9EDE\u9EE1\u9EE3\u9EE4\u9EE6\u9EE8\u9EEB\u9EEC\u9EED\u9EEE\u9EF0\u9EF1\u9EF2\u9EF3\u9EF4\u9EF5\u9EF6\u9EF7\u9EF8\u9EFA\u9EFD\u9EFF\u9F00\u9F01\u9F02\u9F03\u9F04\u9F05\u9F06\u9F07\u9F08\u9F09\u9F0A\u9F0C\u9F0F\u9F11\u9F12\u9F14\u9F15\u9F16\u9F18\u9F1A\u9F1B\u9F1C\u9F1D\u9F1E\u9F1F\u9F21\u9F23\u9F24\u9F25\u9F26\u9F27\u9F28\u9F29\u9F2A\u9F2B\u9F2D\u9F2E\u9F30\u9F31\u9F32\u9F33\u9F34\u9F35\u9F36\u9F38\u9F3A\u9F3C\u9F3F\u9F40\u9F41\u9F42\u9F43\u9F44\u9F45\u9F46\u9F47\u9F48\u9F49\u9F4A\u9F4B\u9F4C\u9F4D\u9F4E\u9F4F\u9F52\u9F53\u9F54\u9F55\u9F56\u9F57\u9F58\u9F59\u9F5A\u9F5B\u9F5C\u9F5D\u9F5E\u9F5F\u9F60\u9F61\u9F62\u9F63\u9F64\u9F65\u9F66\u9F67\u9F68\u9F69\u9F6A\u9F6B\u9F6C\u9F6D\u9F6E\u9F6F\u9F70\u9F71\u9F72\u9F73\u9F74\u9F75\u9F76\u9F77\u9F78\u9F79\u9F7A\u9F7B\u9F7C\u9F7D\u9F7E\u9F81\u9F82\u9F8D\u9F8E\u9F8F\u9F90\u9F91\u9F92\u9F93\u9F94\u9F95\u9F96\u9F97\u9F98\u9F9C\u9F9D\u9F9E\u9FA1\u9FA2\u9FA3\u9FA4\u9FA5\u9FA6\u9FA7\u9FA8\u9FA9\u9FAA\u9FAB\u9FAC\u9FAD\u9FAE\u9FAF\u9FB0\u9FB1\u9FB2\u9FB3\u9FB4\u9FB5\u9FB6\u9FB7\u9FB8\u9FB9\u9FBA\u9FBB\u9FBC\u9FBD\u9FBE\u9FBF\u9FC0\u9FC1\u9FC2\u9FC3\u9FC4\u9FC5\u9FC6\u9FC7\u9FC8\u9FC9\u9FCA\u9FCB\u9FCC\u9FCD\u9FCE\u9FCF\u9FD0\u9FD1\u9FD2\u9FD3\u9FD4\u9FD5\u9FD6\u9FD7\u9FD8\u9FD9\u9FDA\u9FDB\u9FDC\u9FDD\u9FDE\u9FDF\u9FE0\u9FE1\u9FE2\u9FE3\u9FE4\u9FE5\u9FE6\u9FE7\u9FE8\u9FE9\u9FEA\u9FEB\u9FEC\u9FED\u9FEE\u9FEF\u9FF0\u9FF1\u9FF2\u9FF3\u9FF4\u9FF5\u9FF6\u9FF7\u9FF8\u9FF9\u9FFA\u9FFB\u9FFC\u9FFD\u9FFE\u9FFF";
    var STROKES = "0202020204040506060607080203040405080a020405090101020203030606060709010103040404040506060606060606070808080808090909090a0b0b0c0d0d0d010307030405060708080204070909090c0d0d0g0l020303030404040404050505050505050505050506060606060605060606060606060606060606060606060606060606060606060606070707070707070707070707070707070707070708070707070706060707070808080808080808080808080808080808080808080808080808080808080808080808080809090909090909090809090909090909090909090909090909090909090909090809090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0b0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0c0d0d0d0e0d0d0d0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0e0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0f0f0g0g0g0g0h0h0h0g0h0h0h0h0h0h0h0g0h0i0i0i0h0i0h0j0j0i0k0l0l0l0l0m0l0n0o0406060707070708080909090a0b0b0c0c0d0g0k0304080904060a0d0d0204040404050505050708090a0a0204050708090a0a0a0a0b0e0f0205050607070708080909090a0a0a0a0a0b0c0c0c0c0c0d0e0f0f0f0g0h030305050506060607080c0c0e020506090203040505050606060606070707070707070707070708080808080808080909080909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0a0b0b0b0c0c0b0d0d0d0d0d0d0d0d0e0e0e0f0f0f0f0f0f0f0f0f0f0g0g0g0h0j0l0l0n0n03060606060707070708080808080808080809090909090809090a0a0a0a0a0b0b0b0b0b0b0c0c0c0c0d0d0d0d0e0d0d0d0e0e0e0e0e0f0f0e0f0g0h0h0h0j0k02040404040405050505070808080a0c0b0b0f0b02050505060607070909090a0b0b0d0e0e0e0f0g0h0j0k0208090b0303040605040408090b0l04080b020304050708080909090b0d0d0405050607070707080808090909090a0a0b0b0c0c0d0c0e0e0d0e0f0f0g0j0u0404040505060608080b0b0c0e0f0405050607080909090a0g0i0505050505050606060606060606070707070707070707070707070707070707070707070707070707070708080808080808080808080808080809080808080808080808080808080808070808080808080807090909090909090909090909090909090909090809090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0b0b0b0b0b0b0b0c0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0d0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0b0b0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0c0d0d0c0d0d0d0d0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0d0d0e0e0d0e0e0e0e0c0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0e0e0e0e0e0e0e0d0f0f0f0g0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0e0f0f0f0f0f0f0f0f0f0f0g0g0f0g0g0g0g0f0g0g0g0g0g0g0f0f0g0g0g0g0g0g0h0h0h0h0h0h0g0g0h0h0h0h0h0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0h0i0i0i0i0i0i0j0j0j0j0j0j0j0j0j0h0j0k0k0k0k0k0k0k0k0k0k0l0k0k0k0l0l0l0l0l0m0l0m0l0m0m0m0o0m0n0n0o0n0o0p0p0s0505050607070707070707070707070808080808090a0a0a0b0b0c0c0c0c0c0d0d0d0d0d0e0e0e0e0f0g0m0q04040505050505060606060606060606070707070707070707070707070707070707080808080808080808080808080808080808080808080808080909090909090909090909090909090909090909090909090909090a0a090a0a0a0a0a0a0a0a0a090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b090b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0a0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0c0d0d0d0d0c0d0d0d0d0d0d0c0d0d0d0d0e0d0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0e0e0f0f0f0f0f0f0e0f0f0d0e0f0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0g0h0h0h0h0i0h0j0j0j0i0j0j0j0j0j0k0k0k0m0n0o0p0507070709090b0b0c0c0d0e0d0f0e0g0304060709090307080a0e0i0j0j050506080a0b0c0e0e0f030405050506060606070707070808070908080909090a0b0b0b0b0b0c0c0c0d0d0d0e0e0f0e0f0g0g0i0m0n050506060606060606060707070707070707070707070707070707070707070808080808080808080808080808080807080808080807080808080907090909090909090909090909090909090909090909090909090909090909090a0a090a0a0a0a0a0a0a090a0a0a0a0a0a0a0a0a0a0a0a090b0a0a0a090a0b0b0b0b0b0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b090b0b0b0b0b0b0b0c0b0b0b0b0b0b0b0b0b0b0b0b0a0b0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0b0c0d0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0c0d0d0d0c0d0d0d0d0d0d0c0d0d0d0c0d0d0d0d0d0d0d0b0d0d0d0d0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0d0e0e0e0f0f0f0e0f0e0f0f0f0f0f0f0f0f0f0f0f0d0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0f0g0g0g0g0g0f0g0g0g0g0h0h0h0h0h0g0g0h0h0h0h0h0h0h0h0g0g0h0h0i0j0h0i0i0j0j0j0k0k0k0k0k0k0l0l0k0m0m0m0m0o0n03030607080808090a0a0b0b0b0d0d0e0g0g0h0j0k0m0305060707070707070808080a0909090a0a0a0a0a0a0a0a0a0b0b0b0b0b0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0e0e0e0e0e0f0f0f0f0f0f0h0h0j0j0j0k0l070708090a0a0b0b0c0c0e0f04050505060808090c0d0d0e0407070807070809090c0d0c0d0f0h0h0708080809090a0a0a0a0a0a0b0b0b0b0c0e0f0f0h0i0i0j0l0o0306040505050505060606060606060607070707070706070707070707070808080708080808080808080808080808080808080808080808080909090909090909090909090909090909090909090909090909090a090a0a0a0a0a0a0a0a0a0a090a0a0a0a0a0a0a0a0a0a0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0e0e0f0e0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0f0e0e0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0f0g0f0g0g0g0g0g0h0h0h0h0g0h0h0h0i0h0i0j0j0j0j0k0k0k0k0l0j0m0k0l0m0m0m0m0m0n0m0n0o0n0206070b0f0609090c0e07080a0909080a04040506070707070708080809090909090909090a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0d0d0d0d0d0d0e0e0e0e0e0e0d0e0e0f0f0f0f0e0f0f0g0g0g0f0g0h0h0h0i0g0j0k0606080d0c05050506070707070707080908090909090a0a0a0a0a0a0a090b0b0b0b0b0b0c0b0c0c0c0c0c0d0c0d0d0d0d0d0e0e0c0e0d0e0e0e0f0e0f0f0f0f0f0f0f0f0g0g0g0g0i0j0j0k0k0k0l0m0p0306070709080a030708090a040506060d04040606060707070808080808090a090a0a0a0b0b0b0b0b0c0c0c0d0d0d0d0e0e0e0g0f0e0g0g0h0h0m0n0303080d0d0g0g0i0j0p0307090a0a0b0d0e0m06060607070808080809090a0a0a0a090b0c0b0b0b0b0b0b0b0b0c0c0c0c0c0d0d0d0e0f0e0e0e0f0f0f0g0h0j0k0k0l0305060506070606060606070807080608070708070707070707070707070707080808080808080809080808080909080808080908080808090909080808090909090909090909090a0909090a09090909090909090a090909090a0a0a09090a0a0a0a0b0a0a0b0a0a0a0b0a0a0a0a0b0a0a0a0b0a0b0b0a0a0b0a0b0c0b0c0b0c0b0b0b0b0b0c0b0b0c0b0b0c0c0b0c0b0b0c0b0b0c0b0b0b0b0c0c0c0b0c0b0c0c0c0c0d0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0d0c0d0d0c0c0c0c0c0c0b0e0d0d0e0d0d0d0d0d0c0e0d0d0d0d0e0d0c0e0d0d0d0d0e0e0d0d0c0d0e0d0e0d0d0d0e0e0e0d0e0f0e0f0e0e0f0e0e0d0e0e0f0d0f0d0e0f0e0f0f0e0e0e0e0e0f0f0f0e0e0f0e0f0f0e0e0f0f0f0f0e0f0e0f0g0g0f0e0f0g0f0f0f0g0g0f0g0f0f0e0f0f0g0f0f0f0f0g0f0f0f0f0f0f0f0f0g0f0g0h0g0g0g0g0g0g0f0g0g0g0h0g0g0g0h0h0g0g0g0f0g0g0g0i0i0h0i0g0h0h0g0h0g0i0h0h0h0i0h0h0h0h0h0i0i0i0h0i0j0i0h0j0i0i0j0j0k0k0k0j0l0k0l0n0n0m0n0n0p0s0507080a0b0b0c0d0d0d0d0e0e0e0e0f0f0g0g0h0m040405070707090a0a0a0c03050505050606060606060606060606060606070707070707070707070707070707070707070707070707070707080808080808080808080808080708080808080809080808080808080909090a0909090909090909090909090909090a0909090909090a0909090a0a0a0a0a0a0a0a0a0a090a090a0a0a0a0a0a0a0a0a0a0a090a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0b0b0b0b0b0b0b0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0a0c0c0d0c0d0c0c0c0c0d0c0b0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0c0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0d0e0d0d0c0d0d0d0d0d0d0d0d0e0d0c0d0e0d0d0d0d0d0d0e0e0e0e0e0e0d0e0e0e0d0e0d0e0e0e0e0c0e0e0e0e0e0f0e0e0e0e0f0f0e0e0e0e0e0e0e0e0e0e0f0e0f0e0e0f0f0f0g0f0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0e0e0f0f0f0f0d0f0f0g0e0g0g0g0g0e0g0g0g0h0g0g0f0f0g0g0f0f0g0g0f0g0g0h0h0h0h0i0i0h0h0i0h0h0g0h0h0h0h0h0g0h0i0i0i0i0i0i0i0i0i0i0h0h0i0h0i0i0i0j0j0j0j0j0j0j0j0j0j0k0k0k0k0k0k0j0l0l0l0m0m0m0l0m0n0m0m0m0n0n0n0o0o06090c0g040607070809090909090a0a0a0a0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0d0d0d0e0e0g0f0e0f0f0f0f0g0g0g0g0h0h0h0h0j0k0k07080a0b0b0b0d0i0l0o070a0c0c0e0f0h0808090b0c0c0e0f0g0h0h0i0p08080909090a0b0b0b0a0b0c0c0d0c0d0g0g0h0i0j0j0i0j04090b0c060606070707070708080808080808080708080808080808080808080508090909090909090909090909090909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0a0b0b0b0b0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0c0c0d0d0d0d0d0d0d0e0d0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0e0f0f0f0f0f0g0g0g0f0g0g0g0g0f0f0e0e0g0g0g0g0g0g0g0g0h0f0h0h0h0h0g0h0h0h0i0h0i0j0i0j0j0k0k0k0k0k0n0n0n0o0n0p0507080a0a0a0b0c0c0d0e0e0g0l080909090a0a0b0b0b0b0c0c0c0d0e0g0g0g0k040505060606060606060606060607070707070707070707070707070707070707070808080808080808080808080808080808080808080808080808080808080808080808080809090909090909090a09090909090909090809090909090909090909090a09090909090909090909090909090809090909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a09090a0a0a0a0a0a0a0a090a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0a0b0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0a0c0c0d0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0c0d0d0d0d0d0d0d0d0d0d0d0b0d0d0c0d0d0d0d0d0d0c0d0d0d0d0d0d0c0d0d0d0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0d0d0e0e0e0e0e0e0d0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0e0f0f0f0e0f0f0f0f0f0f0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0e0e0f0e0e0f0f0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0e0e0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0e0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0f0h0g0g0g0g0g0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0g0h0h0g0h0h0h0h0h0h0h0h0h0h0h0g0h0g0h0f0h0g0h0h0h0h0h0g0h0h0g0g0h0i0i0i0i0i0i0i0h0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0h0i0i0i0i0j0j0j0i0j0j0j0i0j0i0j0j0i0j0i0i0h0j0j0j0j0j0i0j0h0j0j0j0j0k0k0k0j0k0i0k0k0k0k0j0k0k0j0k0m0k0k0l0l0l0k0l0k0l0l0k0l0l0l0m0m0m0m0l0m0l0l0m0n0n0n0n0o0o0n0p0o0p0p0p0p0q0p0s0s08080909090b0a0a0a0a0a0a0b0a0b0b0b0c0c0c0c0d0d0d0c0d0d0e0e0e0f0f0f0f0f0f0f0g0g0h0g0g0h0h0h0i0h0j0m0808080a0a0c0c0e0d0d0d0e0f0f0g0i0508080808090a0b0b0b0b0b0c0c0c0c0c0d0e0e0d0e0f0f0f0f0f0g0g0g0g0h0h0h0i0j0j0l090b0b0a0b0c0c0c0d0e0e0f0g0g0i0n04060708090h07070808090a0a0a0a0a0a0a0a0a0b0b0b0c0c0c0c0c0d0d0d0d0d0e0f0f0e0f0g0g0h0h0h0h0j0q06050606060707080809090909090a0a0a0a0a0a0b0b0c0c0c0c0c0d0e030505050505060505050505060506060606060606060706060606060607070707080707070707070607070707070807070807070707070707090707070807070707070809080808080808080808080808080808080808080808090808080708080808080709080909090909090909090a0909090909090a090a0909090909090909090909090a07090909090909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a090a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0b0b0b0a0c0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0b0c0c0c0c0b0c0c0c0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0c0d0d0c0c0d0d0d0d0d0d0d0c0d0d0d0d0d0d0d0d0c0d0d0d0d0d0d0d0d0d0d0d0e0d0d0d0d0d0d0d0d0d0d0d0d0d0e0d0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0f0e0e0e0e0e0e0e0e0e0e0e0f0e0f0e0e0e0e0e0e0e0e0e0e0e0e0d0e0f0e0d0e0e0e0e0e0e0d0e0e0e0e0e0f0f0e0f0e0d0e0e0e0e0e0e0e0f0f0f0e0f0f0f0f0f0f0g0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0e0f0f0f0f0f0f0f0f0h0f0f0g0f0f0f0f0f0f0f0f0f0f0f0d0f0f0f0f0e0f0f0g0g0g0g0g0g0g0g0g0h0g0f0g0g0g0g0g0g0g0g0g0g0g0g0f0g0g0f0g0g0g0e0g0f0g0f0g0g0h0f0f0g0f0g0h0h0g0g0h0h0h0g0h0h0h0h0h0h0h0h0h0g0h0h0h0h0g0h0h0h0j0h0h0h0i0g0h0i0h0i0i0i0h0i0h0i0i0g0i0i0h0i0i0i0i0i0i0h0i0i0i0i0i0j0j0j0j0j0j0j0h0j0j0h0i0j0j0i0j0j0j0k0j0j0j0j0j0k0k0k0j0k0k0k0k0k0k0k0k0k0k0k0k0k0l0l0l0k0l0l0l0l0l0l0q0l0m0m0n0m0l0m0m0m0n0n0n0n0o0o0o0n0p0p0q0r0q0r0r0v0w0406060606070707070707080808080808080808080808080808080808080809090909090909090909090909090909090909090909090a0a0a0a0a0a0a0a080a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0a0a0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0a0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0c0c0d0d0d0e0d0d0d0d0c0e0d0d0d0c0d0d0d0d0d0d0d0d0d0d0d0c0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0e0f0f0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0f0h0g0f0g0e0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0g0h0h0h0g0h0h0h0h0h0h0h0h0h0g0h0h0i0i0i0i0i0i0i0i0i0j0i0i0j0i0j0j0j0k0i0j0j0k0k0j0k0k0k0j0k0i0k0l0l0l0m0m0l0m0m0n0o0o0p0p0s0x040809090c0e0f0d090e08090a0d0e0f0h09090c0d0d0d0d0e0e0f0f0j0c0406070707080808080809090909090a0a0a0b0b0b0c0c0c0c0c0c0c0c0d0d0d0d0e0e0e0e0e0f0f0f0f0g0g0g0g0h0i0j0j0j0j0j0k0k0l0p0r03050606060606070707070707080707070809080808080808080808080808080909090909090909090a0a0a0a0a090a0a0a0b0b0c0b0b0b0c0c0b0b0a0b0c0b0b0b0b0b0b0b0c0c0c0b0c0c0c0c0c0c0c0c0c0d0d0d0d0c0d0d0e0e0d0d0c0d0d0d0f0e0f0d0e0d0e0e0f0f0e0e0f0f0f0f0f0e0f0g0f0g0f0g0g0g0g0g0h0h0h0h0h0g0i0i0h0j0j0j0k0k0k0m0m0m0m0n05090a0b0505050606070707070707070708080808080808080808080808080809090909090a090909080909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0c0b0a0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0d0c0c0c0c0a0d0c0c0c0c0c0c0b0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0e0e0e0e0e0d0e0e0e0f0e0e0f0e0c0e0e0d0e0d0e0e0f0f0f0f0g0f0f0f0f0e0e0f0f0e0g0g0g0e0g0g0f0h0g0g0g0h0g0g0g0f0g0g0g0g0h0h0h0h0g0h0h0h0h0g0h0h0h0i0j0i0i0i0i0j0i0i0i0h0h0j0j0j0j0j0j0j0j0i0k0i0k0k0k0k0l0l0m0l0m0l0m0n0o080a0d0o0707070808080808090809090b0b0b0b0b0c0c0c0c0d0d0d0d0e0e0e0f0f0f0f0g0g0h0h0j0k080b0d0d090a0b0b0c0c0e05060909050607070808080808080909090909090909090a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0c0c0c0c0c0b0c0c0d0d0d0d0e0e0e0f0g0g0g0h0i0j0k0k0m080a0c0e0507070808080809090909090909090a0a090a0a0a0a0a0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0d0e0e0e0e0e0e0d0d0e0e0d0e0f0f0f0f0f0e0e0f0e0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0h0h0h0h0f0h0h0h0h0i0i0i0i0i0i0i0h0i0i0i0i0j0j0j0j0i0k0k0l0l0l0l0m0m0l0n0o0o0q0s0u050809090c06070707090b0a0a090b0b0c0c0c0d0d0f0f0f0f0f0g0g0g0h0f0h0i0i0i0j0k0k0l0m080a0c0d0e0e0e0e0f0g0h0i0k07070909090a0a0a0b0b0c0c0c0d0d0e0e0e0e0f0g0g0h0h0h0i0i0k08080809090909090909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0a0a0a0a0b0b0b0b0b0b0b0b0b0b0a0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0d0e0e0e0e0e0e0d0e0e0e0e0e0e0e0d0e0e0e0f0f0f0f0f0f0f0g0g0g0g0g0f0g0g0g0f0g0g0g0g0h0h0h0h0h0h0h0f0h0h0h0h0h0i0i0i0i0i0i0i0j0j0j0i0i0j0j0j0j0j0j0k0l0l0k0l0m0o0o0p0o0q0a0c0c0d0p0809090b0h0h0i0k07070808080808080909090909090909090908090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0b0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0b0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0d0d0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0f0f0f0f0f0e0f0f0f0e0f0e0f0f0f0f0f0f0e0g0f0f0f0g0g0g0f0g0g0g0g0g0g0f0g0g0g0g0g0g0g0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0i0h0h0i0i0i0i0h0i0i0i0i0i0i0i0i0j0j0j0i0j0i0j0j0i0i0j0j0k0j0k0k0k0j0k0k0l0l0l0l0l0l0l0m0m0m0o0o050607070708080808080809080909090909090a090b0a0a0b0a0a0a0a0a0b0b0b0b0b0b0b0c0c0c0c0c0d0c0c0c0c0d0d0d0d0c0d0d0d0d0d0d0d0d0d0d0d0e0f0e0e0e0e0e0e0e0f0f0h0g0f0g0g0h0g0i0h0i0i0i0l0m0n0n040b0707080808080809090909090909090a0a0a0a0a0a0a0a0a0a0a0a090a0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0e0e0e0e0f0e0f0f0f0f0f0e0f0f0g0g0g0g0h0e0g0g0g0g0g0g0g0g0g0h0h0h0h0h0h0h0h0h0h0i0i0i0i0j0i0j0j0j0j0j0i0j0k0k0k0m0o0o0608090909090a0a0a0a0a0a0a0b0b0b0b0c0b0c0d0d0d0d0d0d0d0e0e0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0h0h0h0h0h0i0i0i0k0l0l0m07070808090909090909090a0a0a0a0a0b0c0c0c0d0d0d0b0e0e0e0g0h0h0h0i0k0k0m0809090909090a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0c0d0d0d0d0d0d0c0d0d0d0c0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0d0f0f0f0f0f0g0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0f0g0g0g0g0g0g0h0g0g0h0h0h0g0h0h0i0h0h0h0h0h0h0h0h0h0g0h0h0h0h0g0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0i0i0i0i0i0j0j0i0i0i0i0i0i0j0j0j0i0j0j0j0h0j0j0j0j0j0k0k0j0j0k0j0k0k0k0k0k0k0l0l0l0l0l0k0l0m0m0m0m0m0m0m0n0m0m0m0n0n0n0n0n0m0n0o0o0p0o0p0p0q0q0u0w08080909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0a0b0b0b0b0c0c0b0c0c0c0c0c0c0c0d0d0d0d0e0e0e0e0e0e0d0f0f0f0f0f0f0f0f0f0g0g0g0g0g0f0g0g0h0h0h0h0g0i0i0i0i0i0j0j0j0j0j0k0k0m0k0q0m0m0p0q060708080808090909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a090a0a0a0a0a0a0a0a0a0a0b0b0c0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0c0c0d0d0c0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0d0d0d0d0d0c0d0d0d0d0d0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0e0g0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0f0f0g0f0g0g0g0f0g0g0g0g0g0g0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0g0g0h0g0h0h0h0h0h0h0h0h0h0h0g0h0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0j0i0i0h0i0i0i0i0j0j0j0j0j0j0j0j0i0j0j0j0j0j0j0i0j0j0k0k0k0j0k0k0k0k0j0l0l0l0l0l0k0l0l0l0l0l0l0m0m0n0n0n0n0o0p0p0p0r0r0t030707070709090a0a0b0b0b0b0c0c0d080a0a0a0b0c0c0c0e0g0h0i0i0i0j0j0k0l0m0m050408080a0a0a0a0a0b0c0c0c0d0d0d0d0e0e0e0f0f0f0f0g0g0f0h0h0i0i0i0j0j0j0m0o0o0809090a090a0a0b0a090a0a0b0b0c0c0d0d0d0d0d0d0e0f0f0f0f0g0i0i0i0j0j0k0l090a0a0a0a0a0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0d0d0e0e0e0e0f0f0f0f0f0f0g0g0h0g0h0h0i0i0i0i0j0j0k04090b090a090909080b0b0b0b0a0d0d0e0e0e0g0h0h0i0i0j0l0m070a0a0a0a0a0a0b0b0b0b0b0c0c0c0c0c0d0d0d0e0e0e0e0e0e0c0e0e0e0f0f0f0f0f0f0g0f0g0h0h0h0h0h0i0i0i0j0k0k0k0k0m0m040a0a0c0e05060608070707070707070707080808080808080808080808080809090909090908090909090c0909090909090909090b0a0a0a0a0a0c0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0d0e0e0d0e0e0e0e0e0g0f0f0f0f0e0f0g0f0f0f0f0f0f0f0h0g0g0g0g0g0g0g0g0g0g0g0f0g0f0h0g0f0h0h0h0h0h0g0g0h0j0h0i0i0i0i0i0h0i0j0j0k0i0j0k0k0k0k0l0m0l0p0p0n08080c0h0h070c0c0c0f0g0c0c0c0c0c0e08090c0c0e0g0g0h0d08080b0e0e0f0f0g0i0j0d0809090a0a0a0a0a0a0a0b0b0c0c0c0c0d0d0d0d0d0d0d0d0e0e0e0f0f0f0f0f0f0g0f0g0g0h0h0h0i0i0j0j0j0j0i0k0j0k0l0m0n0o0h0c0j0o060405050605060606060706060609060607070708070807070708080a07080707070707070708080808080808080808080808080808080808080808080808080809080c080a09090a090a0909090a090909090909090a0a0c0907090909090a09090909090909090a090909090909090a0a0a0b0a0a0a0a0a0a090a0a0a0a0a0a0a0b0a0a0a0a0a0b0a0a0a0a0a090a0a0a0a0a0b0a0a0b0a0d0a0a0a0a0d0a0c0b0b0a0b0c0b0b0b0b0b0c0b0b0b0b0b0b0b0b0b0b0b0b0a0b0b0b0b0b0b0c0b0c0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0d0c0d0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0f0c0c0c0c0d0d0d0e0e0d0d0d0d0d0e0d0d0c0d0d0d0e0d0d0d0d0c0d0d0d0d0d0d0d0d0d0d0e0c0d0d0c0d0d0c0b0e0d0d0d0d0d0d0d0d0d0d0c0d0d0g0d0d0d0d0d0d0d0d0e0d0e0c0e0e0e0e0e0e0e0f0f0e0d0e0d0e0e0f0e0e0e0c0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0f0e0e0e0e0e0d0e0d0e0d0e0e0f0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0g0f0f0f0f0f0f0f0f0g0f0f0f0f0f0f0f0f0g0f0e0f0f0f0f0g0g0f0g0g0g0g0f0g0g0g0g0g0g0g0e0g0g0g0g0g0g0g0g0e0g0f0g0g0g0g0g0g0f0g0g0g0h0g0g0g0g0g0h0h0g0h0h0h0h0i0h0h0g0h0h0h0h0h0h0h0h0g0h0h0i0h0i0i0h0h0l0i0h0i0i0i0i0i0i0i0i0h0i0i0j0i0i0i0i0i0h0i0j0i0i0h0i0i0i0i0j0i0i0j0j0j0j0j0j0j0j0j0j0k0j0j0j0j0j0k0j0j0j0j0j0j0j0j0j0k0k0k0k0k0k0k0k0j0k0k0j0j0k0k0k0k0k0k0l0k0k0k0k0m0l0k0l0l0k0l0m0l0m0m0m0m0m0o0o0n0q0n0o0n0o0o0q0t0r060a0a0b0b0b0b0b0c0d0c0d0e0d0g0g0g0g0h0h0i0q08080808090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0e0e0d0e0e0e0e0e0e0e0e0e0d0e0e0d0f0f0f0f0f0e0f0f0f0f0f0f0f0f0f0f0f0e0f0f0f0e0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0f0g0f0g0g0g0g0g0g0g0g0g0g0g0f0g0g0g0g0g0f0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0h0g0g0h0h0h0h0h0h0h0h0h0h0h0h0g0h0h0h0h0h0h0h0h0i0j0i0i0i0i0i0i0h0h0i0i0i0i0i0i0i0i0i0i0i0i0i0j0i0i0i0i0i0j0j0j0j0j0i0i0j0j0h0i0i0j0i0i0j0j0j0j0j0h0j0k0k0k0k0k0k0k0k0l0l0j0l0l0k0l0m0m0m0m0l0m0l0m0m0n0n0n0n0n0m0o0o0o0n0o0p0r0r0r09090a0c0c0c0c0k0o090a0a0b0b0b0c0c0d0f0f0f0f0g0g0g060808080909080909090909090a0909090a09090a0a0b0a0a0a0a0a0a0a0a0a0a0a0a0a0b0a0b0a0a0a0a0a0a0a0a0b0a0a0b0c0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0b0b0d0c0c0c0d0c0c0c0c0c0d0d0d0d0c0d0c0c0c0c0e0d0d0d0e0d0d0d0d0d0e0d0d0d0e0e0d0d0c0d0d0d0e0e0f0e0e0e0e0e0e0e0e0e0e0e0e0e0f0e0e0f0f0f0f0f0f0g0e0g0f0g0g0f0g0f0f0f0g0g0g0h0h0h0h0g0g0g0g0g0f0h0h0h0h0h0h0h0h0h0h0g0h0g0h0g0h0h0i0i0i0h0i0i0i0i0i0i0j0j0j0j0k0k0j0k0k0k0k0l0l0l0m0m0m0n0m0m0o0o0n0n0p06060a0c0d0j0j0n0p07090a0a0b0b0b0b0b0b0c0b0c0c0c0c0d0d0e0e0e0e0e0f0f0f0f0g0g0g0g0g0h0h0h0h0h0i0i0i0i0j0j0j0i0j0k0k0k0l0l0m0m0p070c0f09090b0b0b0a0c0c0d0d0d0d0d0d0e0e0e0f0f0f0f0g0h0i0i0j0k0k0j0l0m0l0m0n0p070909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0a0b0b0b0b0c0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0d0d0e0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0d0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0f0g0g0g0g0g0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0f0g0g0g0g0g0h0h0h0h0g0g0h0h0h0g0g0h0h0h0h0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0i0i0i0h0i0h0i0i0i0i0i0i0h0i0i0i0i0i0i0h0h0i0i0i0i0j0i0j0i0h0j0i0j0l0j0i0j0j0j0j0j0k0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0k0k0k0k0k0j0k0k0k0k0k0k0j0k0k0k0k0k0k0k0l0k0l0l0l0l0l0l0l0l0k0m0m0m0l0l0m0m0m0m0n0n0m0n0n0n0n0n0n0n0o0o0o0n0o0o0p0p0o0q0p0r0q0r0t020505060707090a0b0d0a0b0b0b0d0e0f0h0h0i0i0m0n0a0d0d0f0f0h0i0k0p0r0s080a0b0b0b0b0b0c0c0c0d0d0d0d0e0e0e0g0g0g0h0h0g0h0i0i0j0j0a0b0b0c0c0c0c0c0d0d0d0d0e0e0f0f0g0g0g0f0h0h0i0i0j0o0r070909090a0a0a0a0b0b0b0b0b0b0b0b0b0b0c0c0c0d0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0h0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0j0j0j0j0j0j0j0k0j0k0l0l0l0l0l0m0m0m0m0n0n0o0o06080c0c0c0d0g0b0d0d0d0g0g0h06090a0b0b0b0b0b0b0b0b0c0c0c0c0c0c0d0d0d0d0d0d0d0e0e0e0e0e0e0f0f0f0f0f0f0f0f0g0g0g0h0i0i0j0j0j0k0l0l0q090a0a0b0b0b0b0b0b0c0c0c0c0c0c0d0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0d0f0g0g0g0g0g0f0g0f0g0g0g0f0g0g0h0h0h0h0h0h0i0h0i0i0i0i0i0i0i0i0i0i0i0i0i0i0h0i0i0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0i0j0k0k0k0k0j0l0l0l0l0l0l0m0m0m0m0m0n0n0m0n0o0o0n0p0p0p0o0p0q0q0s0r0q0b0b0c0d0d0e0e0f0f0f0f0f0f0f0g0g0i0i0i0j0j0j0j0k0l0o0r070809090a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0d0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0h0h0h0h0h0i0i0i0i0i0h0i0j0j0j0j0j0j0j0j0j0k0k0k0k0k0l0l0k0l0l0m0m0m0n0n0q0709090a0c0d0c0d0e0e0f0g0g0g0g0i0j0k0l0d0f0j070404050505050606060606070707070807070707080808080808080809090a0909090909090a0a0a0a0a0a0b0a0b0a0a0a0b0b0b0b0b0b0b0c0b0b0b0c0b0b0c0d0c0c0c0c0c0c0d0c0d0d0d0c0d0c0e0d0d0e0d0d0d0e0e0f0e0f0e0e0e0e0f0d0f0f0f0f0f0f0g0g0f0g0g0f0h0h0i0i0j0l0m0m04050505050506060606060606060b070706080808080808080808080d08090d0808090809090a0909090a090a0a0a0a0a080a0a0a0f0a0b0g0b0b0b0a0b0b0b0b0b0b0d0b0b0c0c0c0c0c0c0c0c0c0d0c0c0d0c0d0d0d0d0d0d0d0d0e0f0i0e0e0e0e0f0e0e0e0f0f0f0f0f0f0g0h0h0h0h0h0i0j0i0j0k0l0l0a0b0b0b0b0b0b0b0b0b0b0c0c0c0d0d0d0d0d0d0e0e0e0e0f0f0f0f0f0f0f0f0f0g0f0g0g0g0g0g0h0g0g0g0g0h0h0h0h0h0h0i0i0i0h0i0i0i0j0j0k0k0k0k0k0l0l0n0o0o0o0o0q0o0q0q0q070b0k0i0809090a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0e0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0c0d0d0d0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0f0f0f0f0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0e0f0f0f0f0f0e0f0f0f0f0e0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0f0f0g0g0g0g0g0g0e0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0f0g0g0g0g0f0g0g0g0g0g0g0g0g0g0g0g0h0g0h0h0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0g0h0h0h0h0h0g0h0h0h0h0h0h0h0h0h0h0g0h0h0h0h0g0h0h0h0h0h0h0g0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0h0i0i0h0i0i0i0h0i0i0i0i0i0i0i0i0h0i0i0i0i0g0i0i0i0i0i0i0i0i0i0h0h0i0i0i0h0i0j0j0j0j0j0i0j0j0i0j0j0i0j0i0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0i0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0k0l0i0k0k0k0k0k0k0k0l0k0k0k0k0k0k0j0j0j0k0k0k0j0k0j0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0l0k0l0k0l0j0l0l0l0l0l0l0l0k0l0j0l0l0k0k0l0l0l0m0m0m0m0m0m0m0l0l0m0m0m0m0m0m0m0m0l0m0n0m0n0n0n0n0m0n0l0n0n0n0n0n0n0n0n0n0m0o0o0o0o0p0o0p0p0p0p0p0q0p0p0q0q0q0q0r0r0r0r0s0s0s0s0t0s050608080808080909090909090a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0f0f0f0f0f0f0g0g0h0h0h0h0i0i0j0k0m08070a0b0c0f0j0l0809090a0a0a0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0e0f0f0e0e0f0e0f0f0f0f0g0g0g0g0g0g0g0g0g0g0g0h0g0g0h0h0h0h0h0h0h0h0h0h0g0h0h0i0i0i0i0i0i0i0i0i0j0j0j0j0j0j0k0k0k0l0l0l0k0l0m06090b0c0d0g03050505050606060606060606060607070707080707080808080808090909090a090909090909090a0a0a0a0b0a0a0a0a0a0b0a0c0b0b0b0b0c0b0b0b0b0c0b0b0c0c0c0c0c0d0e0d0c0d0d0d0e0e0f0e0f0e0e0g0e0g0g0g0g0g0g0i0j0g0h0a0a0b0c0c0c0d0d0e0e0f0g0h0i0h0i0i0i0i0i0i0i0j0i0j0l0o0o0s0b0c0b0c0c0c0c0d0d0d0d0d0d0d0e0f0f0f0f0g0g0g0g0g0g0g0g0h0g0h0h0h0h0h0h0i0i0i0i0j0i0j0i0j0j0k0k0k0j0k0k0l0l0l0l0m0m0l0l0n0o0o0o0o0n0o0o0p0q0r0r0r0r0t13080c0d0e0e0f0g0i0c080e0g0l0n0b0c0c0c0c0c0c0c0d0d0d0c0d0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0g0g0g0f0g0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0h0i0i0j0i0j0j0j0j0j0k0k0l0l0j0l0m0m0m0l0m0n0o0o0n0p0t090c0e0e0f0f0f0g0h0h0h0i0i0i0i0i0j0j0j0i0j0j0j0l0m0n0o090c0f0g0h0j0d0e0g0i0h0j0j0k0k0k0m090b0b0b0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0g0g0f0f0f0f0f0f0f0g0g0g0g0g0f0g0g0g0g0g0g0g0g0g0g0g0i0i0h0h0h0h0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0i0i0j0j0j0j0j0j0j0i0j0k0k0k0k0k0l0l0l0l0l0m0m0m0n0m0n0n0o0p0p0r0q0c0c0d0d0d0f0f0i0k090c0c0d0d0e0e0e0e0e0f0f0g0g0h0h0i0i0i0j0i0j0i0j0j0k0k0k0k0l0l0l0l0l0l0m0q0r07090d0e0e0g090l0r090b0a0a0a0b0b0c0c0c0d0c0d0d0c0d0c0d0d0d0d0d0e0d0f0d0d0d0d0d0d0e0e0e0e0e0e0e0f0e0f0f0e0e0e0f0f0f0f0f0f0f0f0f0g0g0g0f0g0g0g0g0g0g0g0h0g0g0g0g0h0h0h0h0h0h0h0h0h0g0h0h0h0h0i0i0i0i0h0i0h0i0i0h0i0j0j0i0j0i0j0k0k0k0k0k0k0k0k0k0k0l0k0l0k0l0l0n0o0p0p0r0r0u03050607080909090a0a0a0b0c0c0d0d0d0f0p0d0e0e0e0g0g0g0h0h0h0i0j0i0l0n0r0a0c0c0d0d0d0d0d0d0d0e0e0e0e0d0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0j0j0j0j0j0j0j0j0j0i0j0j0j0j0j0j0j0j0j0i0j0j0j0k0k0j0k0k0k0k0j0k0k0k0k0j0k0l0l0l0l0l0l0l0k0k0l0l0l0l0k0l0m0l0k0m0n0m0m0m0m0m0m0m0m0m0n0n0n0n0n0n0n0o0o0o0q0q0q0q0r0q0r0r0s0r0t0u0709090a0a0b0b0c0k0b0c0c0c0c0c0d0e0e0f0e0f0f0g0g0f0i0i0j0j0j0j0i0k0k0k0l0l0m0n0n0p0b0e0f0i0m0n0c0d0e0e0e0e0e0e0e0f0f0f0f0f0f0f0g0g0g0g0g0h0h0h0h0h0h0h0i0i0i0g0j0j0j0j0j0j0j0k0k0k0k0k0l0l0l0m0m0m0m0m0n0n0o0o0r0a0e0f0g0i0k0l0p0o0r0r0t0g0h0i0i0j0k0l0l0c0d0d0d0e0h0h0h0h0j0k0j0l0k0n0n0n0b0d0d0d0d0e0e0e0e0f0f0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0g0g0g0h0g0g0g0g0g0g0g0g0g0g0g0g0g0f0g0g0g0g0h0h0h0h0h0h0h0h0h0h0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0i0i0i0i0i0h0i0i0i0i0i0i0i0i0i0i0h0i0i0i0i0i0i0i0i0h0i0i0i0i0i0j0j0j0i0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0k0k0k0k0j0k0k0i0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0j0k0k0k0k0k0k0k0k0k0k0j0k0k0l0l0l0l0k0l0l0l0l0l0k0l0l0l0l0l0l0l0l0l0k0l0l0m0m0m0m0l0m0m0m0m0m0m0m0m0k0l0m0l0m0m0m0m0m0m0n0m0m0n0n0n0o0m0n0n0n0n0n0n0n0n0n0n0m0n0o0o0o0o0o0o0o0o0o0o0p0o0n0o0p0p0o0o0o0p0q0q0p0q0p0r0r0s0u0x0a0b0c0c0c0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0f0f0g0g0g0g0g0h0h0h0h0h0h0h0h0h0h0i0i0j0j0j0j0j0l0l0l0m0b0c0d0d0d0d0d090d0d0d0d0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0f0f0f0f0g0g0g0g0g0f0g0g0g0g0g0g0g0h0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0i0i0i0g0i0i0i0i0i0i0i0i0i0i0j0i0i0i0i0j0h0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0k0j0k0k0k0k0k0k0k0k0j0k0k0k0k0k0k0k0k0k0k0j0k0k0k0k0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0k0l0l0l0k0k0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0m0m0m0m0l0m0m0m0m0m0m0m0m0l0m0m0m0n0n0n0n0n0n0n0l0m0n0o0m0n0n0n0n0n0n0n0n0m0n0n0n0o0o0n0n0o0o0o0o0o0o0o0o0o0o0o0o0o0o0p0o0p0p0o0p0p0o0q0q0r0r0r0s0s0s0s0t0u0u08090a0a0a0b0b0c0d0d0d0d0d0d0e0e0e0f0f0f0f0f0g0i0i0i0i0m0b0f0g0j0k0k0l0o0o0d0d0f0f0g0g0h0h0i0i0i0i0i0j0j0j0j0j0k0k0k0k0l0m0o0p0s0u0x0b0e0f0f0f0f0g0g0g0h0h0i0i0j0k0l0t0f0g0e0h0j0k0n0c0f0f0g0g0h0h0o0m0b0f0g0g0g0f0h0h0i0j0k0k0k0l0l0l0l0m0m0n0n0n0p0q0r0s0g0d0h0i0i0i0j0j0l0n0n0o0p0q0d0e0e0f0d0i0i0m0l0l0m0p0o0p080h0h0i0i0i0i0i0i0i0j0j0k0l0m0m0m0m0n0n0s0g0h0i0j0m0n0n0o0o0p0r100e0h0i0j0l0n0f0g0h0i0j0j0j0k0k0k0l0k0k0k0k0k0h0k0l0l0l0l0l0l0m0m0m0n0n0n0n0n0o0o0o0o0o0o0p0o0p0p0s0s0z0b0c0g0i0j0j0k0l0m0m0m0w0x1c0g0m0s0l0m0p0q0q0f0g0a0h090c0g0l0r0d04050i0g020404040506080j0h0f0d0b0l0d0i0c0a0h080807070b0h0c090b0c0l07090c0f0c07090c0d0g0o0m0r0k0c0l0x0e0f0i0m0n0p0r0t0h0g0a0a0d0g0f080e0m0d0f0f0h0j0j0c0i0i0d0c0e";
    var INDEX = {};
    for (i = 0; i < CHARS.length; i += 1) INDEX[CHARS.charAt(i)] = i;
    var i;
    function strokeOf(char) {
      var idx = INDEX[char];
      if (idx === void 0) return 0;
      return parseInt(STROKES.substr(idx * 2, 2), 36);
    }
    module.exports = { CHARS, STROKES, COUNT: CHARS.length, SOURCE: "Unicode Unihan kTotalStrokes", strokeOf };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/name/strokes.js
var require_strokes = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/name/strokes.js"(exports, module) {
    var CHARS = "\u4E28\u4E3F\u4E00\u4E59\u4E36\u516B\u5315\u5200\u5201\u4E01\u4E8C\u4E5D\u4E86\u529B\u4E5C\u4E43\u4E03\u4EBA\u5165\u5341\u53B6\u53C8\u53C9\u5F73\u4E8D\u5DDB\u5DDD\u5BF8\u5927\u51E1\u5E72\u5DE5\u5F13\u4E0C\u5DF1\u5B51\u5DFE\u4E45\u53E3\u5973\u4E5E\u5343\u5203\u4E09\u5C71\u4E0A\u52FA\u58EB\u5DF3\u571F\u4E47\u4E38\u5C22\u4EA1\u56D7\u5140\u5915\u4E0B\u5C0F\u4E2B\u5E7A\u4E5F\u5DF2\u5F0B\u4E8E\u4E08\u5B50\u5DF4\u6BD4\u535E\u4E0D\u624D\u5C3A\u4EC7\u6B79\u4E39\u4EC3\u6597\u5384\u53CD\u65B9\u5206\u592B\u7236\u4E10\u6208\u516C\u52FE\u4E92\u6237\u5316\u5E7B\u706B\u53CA\u4ECB\u4ECA\u65A4\u4E95\u4EA2\u5B54\u4EC2\u516D\u6BDB\u6BCD\u6728\u5185\u5EFF\u725B\u723F\u5339\u7247\u6534\u4E93\u6B20\u5207\u72AC\u4EC1\u58EC\u4ECD\u65E5\u5197\u5345\u5C11\u4EC0\u5347\u6C0F\u624B\u6BB3\u6C34\u592A\u5929\u5C6F\u738B\u6587\u6BCB\u4E94\u5348\u52FF\u516E\u5FC3\u7259\u592D\u723B\u5208\u5C39\u5F15\u5C24\u53CB\u4E88\u5143\u66F0\u6708\u5300\u5141\u4EC4\u4EC9\u722A\u4E4B\u652F\u6B62\u4E2D\u51F9\u53ED\u767D\u534A\u5305\u5317\u672C\u5FC5\u5F01\u4E19\u535F\u5E03\u53F1\u65A5\u51FA\u4EE3\u65E6\u53E8\u6C10\u53EE\u51AC\u4E4F\u5F17\u4ED8\u7518\u4EE1\u529F\u53E4\u74DC\u5B84\u592F\u79BE\u5F18\u4E4E\u5349\u52A0\u7532\u53EB\u5DE8\u53E5\u5361\u520A\u5C3B\u53EF\u53E9\u7ACB\u4EE4\u53E6\u77DB\u536F\u6C11\u76BF\u672B\u76EE\u5C3C\u5974\u4E15\u76AE\u5E80\u758B\u5E73\u53F5\u4EDF\u5DE7\u4E14\u4E18\u56DA\u53BB\u5189\u4EDE\u7533\u751F\u5931\u77F3\u53F2\u77E2\u4E16\u4ED5\u5E02\u793A\u53F8\u56DB\u4ED6\u5B83\u53F0\u7530\u4EDD\u51F8\u74E6\u5916\u672A\u620A\u4ED9\u5144\u7A74\u592E\u4EE5\u6C38\u7528\u7531\u53F3\u5E7C\u7389\u5B55\u531D\u672D\u4E4D\u5360\u4ED7\u53EC\u6B63\u536E\u53EA\u4E3B\u4ED4\u5DE6\u5B89\u6252\u767E\u51B0\u81E3\u4E1E\u5403\u5F1B\u5145\u821B\u6B64\u6B21\u5B58\u6253\u5FC9\u5730\u540A\u4E22\u591A\u6735\u800C\u8033\u4F10\u5E06\u72AF\u4EFF\u5983\u4EFD\u7F36\u4F0F\u65EE\u572A\u5404\u826E\u4E98\u5171\u5149\u572D\u4EA5\u597D\u5408\u540E\u51B1\u7070\u56DE\u4E69\u5409\u4F0E\u5978\u5C16\u56DD\u4EF6\u5320\u4EA4\u81FC\u4F09\u8003\u5321\u8001\u8012\u540F\u5C25\u5217\u52A3\u7C73\u8288\u7CF8\u540D\u725F\u56E1\u5E74\u4EF3\u725D\u4F01\u72B0\u6C42\u66F2\u5168\u4EFB\u6254\u620E\u8089\u5982\u8272\u820C\u5F0F\u6536\u5B88\u620D\u5981\u6B7B\u5BFA\u5919\u5979\u6C40\u540C\u5410\u6C3D\u5984\u5371\u5729\u520E\u572C\u4EF5\u4F0D\u897F\u5148\u5411\u56DF\u5211\u884C\u51F6\u5308\u4F11\u673D\u5401\u620C\u65ED\u8840\u65EC\u7F8A\u4EF0\u5406\u66F3\u4F0A\u8863\u572F\u5937\u4EA6\u5C79\u56E0\u5370\u6709\u5B87\u7FBD\u807F\u5216\u518D\u5728\u65E9\u5412\u54A4\u5B85\u5146\u5733\u6C41\u65E8\u81F3\u4EF2\u5DDE\u821F\u6731\u7AF9\u5B57\u81EA\u72B4\u5427\u4F34\u8D1D\u5B5B\u574C\u5421\u59A3\u5E87\u6753\u522B\u5175\u4F2F\u6B65\u6750\u91C7\u5C91\u6748\u6C4A\u5C94\u5435\u8F66\u8FB0\u6210\u5448\u6C60\u8D64\u521D\u4E32\u5E8A\u5439\u4F3A\u56F1\u6751\u5FD6\u5446\u4F46\u4F4E\u5F1F\u4F43\u7538\u738E\u7594\u76EF\u8C46\u5992\u675C\u5151\u56E4\u5443\u574A\u59A8\u5420\u5429\u5426\u544B\u4F5B\u5B5A\u670D\u752B\u5C2C\u6539\u6746\u65F0\u6760\u66F4\u653B\u6C5E\u4F5D\u4F30\u8C37\u5E8B\u542B\u6C57\u65F1\u4F55\u4EA8\u5B8F\u543C\u56EB\u573E\u5C8C\u5373\u5993\u5FCC\u5939\u4F3D\u89C1\u6C5F\u89D2\u52AB\u6212\u5997\u7A76\u7078\u5C40\u541B\u5747\u574E\u625B\u514B\u542D\u5751\u6263\u56F0\u7262\u51B7\u674E\u5229\u826F\u541D\u4F36\u5415\u5375\u5FD9\u6BCF\u514D\u5999\u7261\u5450\u80AD\u7537\u4F32\u5C3F\u4F5E\u599E\u5F04\u52AA\u5224\u5F77\u5228\u5C41\u573B\u5C90\u675E\u6C54\u6266\u5C8D\u5423\u52AC\u5FCD\u598A\u6C5D\u670A\u5220\u6749\u6C55\u52AD\u7572\u4F58\u4F38\u8EAB\u8C55\u675F\u542E\u79C1\u4F3C\u6C5C\u5B8B\u574D\u5FD0\u5FD1\u5FD2\u5EF7\u753A\u4F5F\u5F64\u79C3\u541E\u6258\u4F57\u59A5\u5B8C\u5FD8\u5C3E\u4F4D\u543B\u6211\u5DEB\u5434\u543E\u674C\u5438\u6C50\u5E0C\u7CFB\u5323\u5B5D\u4E9B\u8F9B\u5F62\u674F\u79C0\u5E8F\u5DE1\u6C5B\u5C88\u5440\u5EF6\u598D\u8A00\u5996\u51B6\u77E3\u4F5A\u5F79\u9091\u541F\u5432\u752C\u6538\u5363\u9149\u4F51\u4F59\u59A4\u707E\u7076\u7682\u6756\u5431\u5740\u5FD7\u8C78\u4F2B\u4F4F\u52A9\u5986\u58EE\u707C\u5B5C\u8D70\u8DB3\u4F50\u4F5C\u5750\u827E\u5CB8\u6602\u5773\u628A\u7238\u4F70\u6273\u677F\u7248\u626E\u5B62\u5351\u676F\u5F7C\u7540\u5FED\u6C74\u79C9\u5E1B\u660C\u6284\u7092\u626F\u577C\u5FF1\u6C89\u627F\u4F88\u51B2\u5FE1\u6775\u708A\u5782\u5472\u523A\u5F82\u59B2\u5CB1\u5B95\u5230\u7684\u72C4\u577B\u5E95\u5178\u576B\u5E97\u8035\u5B9A\u4E1C\u4F97\u6296\u6BD2\u6C8C\u5484\u627C\u513F\u678B\u623F\u653E\u975E\u6C1B\u6C7E\u5FFF\u5949\u6276\u5E9C\u65A7\u5490\u961C\u5769\u77F8\u5188\u6772\u7599\u5E9A\u4F9B\u5CA3\u5471\u59D1\u5B64\u6C69\u56FA\u522E\u5366\u4E56\u5B98\u679C\u51FD\u676D\u6C86\u660A\u5475\u52BE\u548C\u547C\u5FFD\u553F\u5F27\u864E\u5CB5\u623D\u660F\u6216\u808C\u6C72\u4E9F\u4F76\u6280\u5B63\u4F73\u5CAC\u620B\u827D\u4F7C\u59D0\u5C4A\u91D1\u537A\u4EAC\u7085\u7EA0\u7396\u548E\u759A\u5C45\u5480\u5177\u5377\u51B3\u6289\u4F83\u6297\u7095\u5777\u5CA2\u523B\u7A7A\u5233\u4F89\u5FEB\u72C2\u5764\u6606\u6765\u4F6C\u808B\u4F8B\u623E\u4E24\u51BD\u6797\u56F9\u5464\u4ED1\u6C13\u76F2\u6CA1\u679A\u59B9\u95E8\u5B5F\u6C68\u5B93\u6C94\u676A\u5CB7\u660E\u547D\u6B81\u4F94\u5776\u59C6\u6C90\u7267\u827F\u4F74\u5948\u5476\u5462\u59AE\u576D\u5FF5\u5FF8\u626D\u72C3\u5B65\u5F29\u6777\u722C\u5E15\u54CC\u5486\u5E96\u5478\u6C9B\u4F69\u5E14\u670B\u6279\u576F\u6787\u576A\u5761\u6C8F\u59BB\u7941\u5176\u5947\u6B67\u6C7D\u7F8C\u6215\u59BE\u6C81\u9752\u7A79\u866C\u5C48\u53D6\u5238\u7094\u4E73\u6798\u6C99\u5239\u59D7\u759D\u57A7\u820D\u793E\u547B\u6C88\u8671\u4F7F\u59CB\u4E8B\u4F8D\u67FF\u53D7\u6292\u53D4\u5237\u5155\u59D2\u7940\u5FEA\u6240\u6C70\u5766\u5E11\u5FDD\u4F7B\u5E16\u6295\u5154\u5768\u5B9B\u6C6A\u5F80\u6789\u65FA\u59D4\u5473\u6C76\u6C83\u5367\u5FE4\u6B66\u7269\u6614\u6790\u7A78\u5477\u7C7C\u5F26\u51BC\u4EAB\u534F\u5378\u5FFB\u6615\u6B23\u59D3\u5E78\u5CAB\u76F1\u8F67\u4E9A\u5CA9\u708E\u5944\u4F6F\u6773\u591C\u4F9D\u6C82\u5B9C\u6291\u4F7E\u6613\u548F\u5466\u4F91\u65BC\u76C2\u81FE\u96E8\u6C85\u6600\u72C1\u5482\u548B\u753E\u6603\u957F\u627E\u6298\u6795\u4E89\u5F81\u653F\u679D\u77E5\u4F84\u76F4\u5FEE\u5236\u5E19\u7099\u5FE0\u5468\u59AF\u5E1A\u5B99\u4F8F\u7AFA\u677C\u6293\u72B6\u96B9\u5353\u59CA\u5B97\u5352\u54C0\u62D7\u75A4\u62D4\u67CF\u62DC\u62CC\u4FDD\u62B1\u5954\u6CF5\u79D5\u6BD6\u6241\u4FBF\u8868\u73A2\u67C4\u70B3\u6CE2\u52C3\u6016\u67E5\u8869\u59F9\u62C6\u67F4\u6636\u600A\u62BB\u62BD\u6035\u61B7\u7A7F\u8221\u6625\u6B82\u4FC3\u8037\u601B\u5F85\u6020\u6B86\u7708\u62B5\u67E2\u5E1D\u57A4\u914A\u8BA2\u578C\u5CD2\u828F\u809A\u5EA6\u6BB5\u76F9\u76FE\u54C6\u579B\u4FC4\u57A1\u6CD5\u6CDB\u7548\u98DE\u6CB8\u72D2\u98CE\u5C01\u602B\u62C2\u4FD8\u62CA\u8BA3\u8D1F\u8D74\u9486\u5C1C\u5793\u809D\u6CD4\u67D1\u7AFF\u809B\u7F38\u54AF\u9769\u867C\u72D7\u67B8\u57A2\u6CBD\u726F\u6545\u62D0\u602A\u51A0\u54A3\u7688\u8F68\u7678\u5459\u54C8\u54B3\u5B69\u7F55\u7EA5\u6CB3\u66F7\u5F88\u54C4\u8A07\u7EA2\u6CD3\u8679\u4FAF\u539A\u5F8C\u72D0\u6019\u7809\u5F8A\u5942\u5BA6\u8093\u7687\u867A\u54AD\u59EC\u6025\u8BA1\u7EAA\u67B7\u67B6\u67EC\u5EFA\u726E\u59E3\u7686\u754C\u75A5\u77DC\u52B2\u522D\u6243\u70AF\u8D73\u97ED\u67E9\u62D8\u72D9\u6CAE\u62D2\u70AC\u73CF\u519B\u4FCA\u780D\u770B\u67EF\u79D1\u5BA2\u67AF\u51B5\u594E\u62C9\u524C\u59E5\u6CD0\u5398\u4FDA\u4FD0\u4EAE\u54A7\u62CE\u6CE0\u67C3\u67F3\u4FA3\u5F8B\u8292\u6CD6\u6634\u5192\u73AB\u7709\u7F8E\u6627\u867B\u54AA\u5F2D\u6CCC\u52C9\u7704\u9762\u7707\u79D2\u54A9\u62BF\u6CEF\u62B9\u6CAB\u62C7\u67F0\u8010\u5357\u6029\u6CE5\u6635\u62C8\u6012\u8650\u6015\u62CD\u62DA\u6CEE\u53DB\u76FC\u629B\u6CE1\u70AE\u76C6\u6026\u62A8\u62AB\u7812\u6BD7\u59D8\u54C1\u4FDC\u5C4F\u67B0\u6CCA\u530D\u67D2\u7948\u4FDF\u8291\u6CE3\u5951\u780C\u828A\u524D\u4FCF\u602F\u4FB5\u79CB\u6CC5\u4FC5\u914B\u6710\u6CC9\u754E\u5374\u67D3\u7EAB\u809C\u67D4\u7802\u886B\u828D\u538D\u54C2\u77E7\u751A\u7272\u7701\u5C38\u65BD\u98DF\u5C4E\u5BA4\u662F\u9996\u59DD\u6CAD\u800D\u5E05\u95E9\u601D\u6CD7\u4FD7\u62D3\u62AC\u70B1\u6CF0\u70AD\u5243\u754B\u6B84\u4EAD\u7A81\u5F56\u62D6\u6CB1\u6CB2\u67C1\u67DD\u5A03\u54C7\u6B6A\u7EA8\u8284\u73A9\u7F54\u5A01\u97E6\u754F\u739F\u5C4B\u4FAE\u4FA0\u72CE\u67D9\u7946\u76F8\u9999\u5EA0\u5DF7\u67B5\u8096\u6CC4\u4FE1\u661F\u578B\u6027\u828E\u54BB\u5EA5\u53D9\u5BA3\u6CEB\u70AB\u524A\u5CCB\u5F87\u62BC\u7811\u6CBF\u5156\u884D\u54BD\u5F66\u6CF1\u6B83\u5F89\u600F\u59DA\u54AC\u8981\u8036\u9875\u54BF\u6021\u54A6\u59E8\u5955\u5F08\u75AB\u7FBF\u59FB\u97F3\u57A0\u76C8\u6620\u6CF3\u4FD1\u52C7\u5E7D\u6CB9\u75A3\u56FF\u5BA5\u67DA\u7EA1\u4FDE\u79BA\u7AFD\u4FE3\u79B9\u828B\u6631\u57A3\u7230\u6028\u7EA6\u54C9\u54B1\u661D\u5219\u600E\u67DE\u6805\u6CBE\u62DB\u662D\u6CBC\u67D8\u8D1E\u6014\u7949\u54AB\u67B3\u6CBB\u5CD9\u81F4\u76C5\u91CD\u8098\u7EA3\u62C4\u6CE8\u67F1\u70B7\u7A80\u62D9\u65AB\u54A8\u59FF\u7C7D\u8014\u594F\u4FCE\u6628\u600D\u5509\u57C3\u6849\u4FFA\u6309\u6848\u80AE\u76CE\u82AD\u7B06\u8019\u822C\u8228\u868C\u8C79\u8DB5\u500D\u5457\u755A\u8298\u4FFE\u822D\u782D\u7A86\u82C4\u9ADF\u75C5\u73BB\u5265\u4EB3\u54FA\u8D22\u4ED3\u66F9\u5DEE\u8C7A\u4F25\u5021\u9B2F\u6641\u8016\u5BB8\u57CE\u4E58\u79E4\u54E7\u86A9\u6301\u803B\u7FC5\u81ED\u520D\u755C\u7EAF\u5507\u75B5\u7960\u539D\u73B3\u803D\u75B8\u5C9B\u5012\u7825\u5A23\u73B7\u51CB\u7239\u74DE\u9489\u51BB\u606B\u6D1E\u86AA\u5A25\u5CE8\u6069\u6D31\u781D\u82B3\u80AA\u7EBA\u822B\u80A5\u532A\u82BE\u80BA\u7EB7\u82AC\u7C89\u5CF0\u4FF8\u8299\u7953\u7F58\u7829\u86A8\u4FEF\u91DC\u75B3\u9150\u521A\u768B\u7F94\u9AD8\u54E5\u683C\u9B32\u54FF\u4E2A\u6839\u8015\u54FD\u57C2\u803F\u80B1\u5BAB\u606D\u86A3\u8EAC\u62F1\u8D21\u80A1\u9AA8\u681D\u500C\u6844\u9B3C\u6842\u5BB3\u9097\u822A\u8017\u6838\u76CD\u72E0\u6068\u54FC\u6052\u6841\u70D8\u6D2A\u8BA7\u5019\u795C\u7B0F\u82B1\u6D39\u6853\u604D\u6643\u6062\u6D04\u605A\u6D3B\u82A8\u525E\u5C50\u7B04\u7EA7\u7B08\u75BE\u8BB0\u82B0\u6D0E\u73C8\u5BB6\u75C2\u605D\u80A9\u517C\u8C47\u6D1A\u72E1\u8BA6\u62EE\u6840\u6854\u82A5\u501F\u86A7\u6D25\u887F\u664B\u5F84\u9152\u6855\u75BD\u77E9\u4FF1\u5028\u5A1F\u5026\u5014\u5CFB\u5494\u62F7\u6832\u73C2\u606A\u80AF\u5025\u6050\u82A4\u54ED\u5E93\u630E\u6846\u62EC\u782C\u6833\u70D9\u54E9\u5A0C\u6817\u4FE9\u51C9\u948C\u6599\u6D0C\u57D2\u70C8\u73B2\u74F4\u51CC\u6D41\u7559\u65C5\u4F26\u502E\u6D1B\u9A6C\u57CB\u9099\u65C4\u8004\u8882\u4EEC\u6549\u79D8\u7720\u5A29\u51A5\u79E3\u4EA9\u62FF\u54EA\u7EB3\u5A1C\u8872\u5B6C\u6041\u502A\u5A18\u81EC\u7EBD\u6067\u8844\u54E6\u4FF3\u6D3E\u7554\u65C1\u75B1\u65C6\u914D\u7830\u7EB0\u75B2\u868D\u62FC\u5A09\u948B\u73C0\u7834\u5256\u5703\u82AA\u8006\u5C82\u8D77\u6C14\u8BAB\u8FC4\u6070\u6D3D\u8654\u82A1\u5029\u5CED\u6308\u887E\u82A9\u82B9\u79E6\u909B\u795B\u62F3\u7F3A\u8F6B\u887D\u72E8\u5BB9\u8FB1\u6D33\u82AE\u868B\u5F31\u6D12\u6851\u7EB1\u829F\u57CF\u73CA\u95EA\u8BAA\u5261\u6247\u664C\u54E8\u5C04\u5A20\u795E\u771A\u5E08\u65F6\u62FE\u6043\u62ED\u8210\u72E9\u4E66\u7EBE\u500F\u6B8A\u79EB\u6055\u8870\u62F4\u6813\u6714\u51C7\u53DF\u7D20\u795F\u5B59\u96BC\u5506\u5A11\u7D22\u5510\u5018\u6D2E\u6843\u8BA8\u5957\u7279\u75BC\u5254\u501C\u606C\u6311\u5EAD\u6850\u5F92\u7823\u6316\u525C\u6845\u6D27\u5A13\u8ECE\u7EB9\u868A\u7D0A\u7FC1\u502D\u4E4C\u82B4\u550F\u595A\u606F\u5E2D\u6D17\u5CE1\u590F\u5C98\u5BB5\u54EE\u6548\u6821\u7B11\u5C51\u82AF\u6C79\u4FEE\u5F90\u6829\u6064\u6D2B\u8F69\u75C3\u7729\u6042\u6D35\u8BAD\u8BAF\u8FC5\u6B89\u82BD\u869C\u82AB\u5501\u5BB4\u664F\u79E7\u6D0B\u70CA\u6059\u80B4\u7A88\u8200\u7719\u501A\u914F\u76CA\u6D07\u6BB7\u6C24\u8693\u9095\u8FC2\u8201\u5A31\u5704\u80B2\u5CEA\u51A4\u7722\u5458\u539F\u8881\u57B8\u7EAD\u82B8\u8018\u62F6\u683D\u5BB0\u5958\u86A4\u54F3\u7728\u781F\u75C4\u7A84\u7826\u65C3\u5C55\u7AD9\u948A\u7B0A\u54F2\u8005\u9488\u73CD\u771F\u7827\u755B\u75B9\u6715\u62EF\u829D\u80A2\u7957\u7EB8\u82B7\u6307\u684E\u79E9\u8877\u6D32\u914E\u6D19\u682A\u795D\u75B0\u62FD\u80AB\u51C6\u502C\u684C\u914C\u79ED\u6063\u7726\u79DF\u7956\u795A\u5511\u5EA7\u554A\u6328\u5EB5\u57EF\u6556\u634C\u8307\u8D25\u73ED\u7ECA\u90A6\u6886\u6D5C\u82DE\u80DE\u72C8\u80CC\u6096\u88AB\u82EF\u7B28\u5D29\u6BD5\u95ED\u72F4\u5A62\u5EB3\u533E\u5F6A\u5A4A\u5F6C\u658C\u8236\u6661\u6355\u57E0\u5F69\u53C2\u4FA7\u6D94\u9497\u4EA7\u5A3C\u5E38\u5F9C\u5531\u5DE2\u6668\u665F\u7735\u7B1E\u830C\u8C49\u6555\u8202\u5D07\u5904\u7ECC\u555C\u8239\u948F\u8308\u74F7\u4ECE\u7C97\u5D14\u5550\u632B\u7B2A\u7ED0\u5E26\u57ED\u888B\u8043\u5556\u86CB\u5F97\u7F9D\u7B1B\u7B2C\u9493\u9876\u5CBD\u52A8\u7850\u515C\u5806\u8235\u5A40\u5C59\u8BB9\u8F6D\u57A9\u73E5\u9492\u8FD4\u8D29\u68B5\u90A1\u8BBF\u5561\u70FD\u552A\u8DBA\u7EC2\u7ECB\u82FB\u6D6E\u5310\u6874\u7B26\u8274\u5987\u526F\u82F7\u7EC0\u7F61\u5C97\u8238\u784C\u6897\u73D9\u82DF\u7B31\u591F\u86C4\u7F5F\u688F\u727F\u80CD\u5250\u8D2F\u89C4\u7845\u5326\u886E\u5D1E\u56FD\u6D77\u86B6\u6657\u608D\u634D\u710A\u6BEB\u6D69\u76D2\u86B5\u75D5\u73E9\u80E1\u659B\u552C\u6248\u74E0\u6D63\u60A3\u51F0\u6094\u5F57\u6666\u5A5A\u8D27\u57FA\u5048\u5BC2\u5BC4\u796D\u8304\u6D43\u7B33\u8888\u621B\u80DB\u5047\u575A\u526A\u8DBC\u5065\u5C06\u768E\u79F8\u5A55\u5807\u8FD1\u6D78\u6CFE\u65CC\u5A67\u7ADF\u6551\u82F4\u82E3\u6350\u6D93\u72F7\u7737\u8BC0\u5D1B\u6877\u89D6\u6343\u6D5A\u52D8\u5EB7\u82DB\u75B4\u5543\u5D06\u5BC7\u5800\u82E6\u7736\u609D\u76D4\u9997\u6083\u6346\u5D03\u5F95\u5A6A\u72FC\u6717\u6D6A\u52D2\u7D2F\u72F8\u68A8\u7281\u5533\u7B20\u7C92\u6881\u804A\u5549\u82D3\u7F9A\u7FCE\u8046\u86C9\u5A04\u5364\u9E7F\u634B\u7387\u7565\u56F5\u73DE\u9EBB\u9EA6\u66FC\u8305\u8306\u8302\u88A4\u6885\u6D7C\u772F\u89C5\u5BC6\u5195\u82D7\u82E0\u654F\u8309\u7738\u82DC\u90A3\u7847\u8BB7\u65CE\u533F\u9E1F\u634F\u6D85\u60A8\u632A\u5076\u5F98\u88A2\u80D6\u888D\u530F\u80DA\u57F9\u70F9\u580B\u57E4\u504F\u6B8D\u7968\u82E4\u8D2B\u74F6\u5A46\u7C95\u6D66\u621A\u5D0E\u7566\u542F\u9621\u948E\u7275\u4E7E\u5F3A\u6084\u537F\u570A\u9877\u86AF\u533A\u86C6\u5A36\u609B\u5708\u75CA\u96C0\u86BA\u82D2\u8F6F\u82E5\u504C\u6332\u57FD\u6740\u553C\u82EB\u9490\u5546\u634E\u68A2\u82D5\u7ECD\u86C7\u8BBE\u6D89\u8D66\u7EC5\u80C2\u7B19\u5269\u5319\u552E\u68B3\u5B70\u672F\u5EB6\u5530\u723D\u7B25\u801C\u5D27\u609A\u8BBC\u6D91\u5BBF\u72FB\u772D\u686B\u68AD\u8DBF\u80CE\u82D4\u8D2A\u8892\u5802\u5555\u68AF\u5C49\u608C\u6D95\u751C\u7967\u6761\u7B24\u7A95\u773A\u70C3\u505C\u633A\u6883\u6345\u6876\u5077\u8C5A\u5EB9\u553E\u70F7\u633D\u5A49\u665A\u671B\u504E\u552F\u5E37\u4F1F\u80C3\u5C09\u95EE\u6D6F\u68A7\u8FD5\u6342\u727E\u52A1\u9622\u609F\u6664\u6D60\u6089\u6B37\u70EF\u4E60\u5F99\u7EC6\u72ED\u6D8E\u8237\u7965\u67AD\u6D88\u5D24\u90AA\u631F\u5055\u659C\u68B0\u90A2\u784E\u7F9E\u8896\u80E5\u8BB8\u52D6\u9157\u65CB\u96EA\u57AD\u5D16\u54D1\u8BB6\u8FD3\u5A05\u5D26\u7109\u95EB\u5043\u773C\u75D2\u73E7\u91CE\u75CD\u79FB\u82E1\u6092\u6339\u57F8\u7FCA\u7FCC\u72FA\u5BC5\u80E4\u82F1\u8FCE\u5537\u5EB8\u607F\u60A0\u86B0\u86B4\u9C7C\u72F3\u96E9\u5709\u6D74\u57DF\u6B32\u5FA1\u82D1\u60A6\u8D23\u7B2E\u8234\u624E\u86B1\u7C98\u65A9\u5F20\u7AE0\u5E10\u5541\u6D59\u4FA6\u80D7\u632F\u5CE5\u6800\u80DD\u6267\u57F4\u8DBE\u75D4\u7A92\u7EC8\u4F17\u663C\u80C4\u73E0\u8233\u82CE\u86C0\u4E13\u6349\u8301\u6D5E\u5544\u7B2B\u6893\u7D2B\u65CF\u7EC4\u80D9\u505A\u6371\u80FA\u8DCB\u94AF\u636D\u6591\u962A\u5742\u94A3\u508D\u68D2\u5821\u62A5\u60B2\u90B6\u5907\u7119\u8D32\u7B14\u655D\u5F3C\u8D2C\u90B4\u535A\u8DDB\u731C\u88C1\u6B8B\u4F27\u8349\u5395\u7B56\u66FE\u832C\u8336\u89C7\u5B71\u7316\u573A\u60DD\u655E\u6005\u949E\u712F\u8D85\u671D\u7817\u63A3\u8D81\u67A8\u7A0B\u557B\u833A\u60C6\u5598\u7A97\u521B\u6376\u68F0\u6DF3\u8BCD\u8328\u6DD9\u731D\u8106\u60B4\u6DEC\u6BF3\u76B4\u75E4\u77EC\u63AA\u7B54\u8FE8\u8D37\u5355\u6DE1\u60BC\u76D7\u767B\u7B49\u5824\u8FEA\u8BCB\u90B8\u68E3\u7747\u6382\u5960\u8C82\u6389\u8DCC\u8FED\u558B\u581E\u800B\u680B\u80F4\u94AD\u75D8\u5835\u77ED\u6566\u949D\u6387\u6076\u8D30\u53D1\u7B4F\u756A\u94AB\u9632\u6249\u6DDD\u60B1\u6590\u8D39\u68FC\u711A\u51AF\u7A03\u8DD7\u832F\u6DAA\u88B1\u5E45\u5085\u5BCC\u79C6\u6562\u6DE6\u80F3\u88BC\u5272\u7ED9\u831B\u89DA\u8F9C\u9164\u8BC2\u96C7\u6302\u68FA\u6DAB\u80F1\u6677\u8D35\u68CD\u57DA\u8052\u7313\u86E4\u80F2\u9878\u9163\u90AF\u6DB5\u5BD2\u558A\u7ED7\u7693\u8BC3\u559D\u6DB8\u8D3A\u9ED1\u95F3\u5589\u5820\u60DA\u58F6\u753B\u6DEE\u5524\u8352\u9EC4\u5FA8\u8334\u86D4\u5599\u60E0\u6DF7\u8020\u60D1\u5D47\u7284\u68D8\u96C6\u51E0\u810A\u638E\u621F\u5D74\u60B8\u8FE6\u8DCF\u95F4\u78B1\u8333\u7EDB\u832D\u6912\u7126\u86DF\u7EDE\u7A96\u63A5\u5588\u8857\u6770\u7ED3\u6377\u7B4B\u6676\u9631\u666F\u51C0\u75C9\u8FE5\u7A98\u557E\u53A9\u5C31\u63AC\u6910\u8D84\u8BB5\u8DDD\u684A\u7EDD\u6398\u53A5\u94A7\u7AE3\u5580\u5F00\u51EF\u5240\u582A\u95F6\u8F72\u68F5\u58F3\u63A7\u7B58\u80EF\u6B3E\u7B50\u8D36\u5080\u559F\u86DE\u5587\u6D9E\u5C9A\u7405\u7A02\u52B3\u6CEA\u68F1\u7406\u8354\u5088\u75E2\u8A48\u690B\u667E\u91CF\u6369\u88C2\u6DCB\u7409\u786B\u864F\u6E0C\u7A06\u63A0\u62A1\u6CA6\u7EDC\u4E70\u8109\u832B\u8D38\u5E3D\u5A92\u5D4B\u5A9A\u5BD0\u626A\u95F7\u52D0\u731B\u68C9\u6DFC\u95F5\u8317\u86D1\u94A0\u637A\u5583\u8D67\u6DD6\u80FD\u730A\u752F\u94AE\u558F\u5594\u6392\u724C\u8DD1\u5F6D\u68DA\u6367\u90B3\u75DE\u6DE0\u80FC\u8BC4\u8FEB\u638A\u666E\u51C4\u6816\u671F\u6B39\u6B3A\u6DC7\u68CB\u5F03\u6390\u88B7\u94A4\u6D45\u831C\u5D4C\u4E54\u94A6\u60C5\u6674\u7B47\u86E9\u90B1\u7403\u8BCE\u86D0\u8343\u7B4C\u7136\u834F\u97E7\u7ED2\u8338\u8339\u962E\u95F0\u4F1E\u6563\u4E27\u626B\u68EE\u8DDA\u5584\u7A0D\u90B5\u5962\u6DF1\u7525\u80DC\u76DB\u89C6\u8D33\u5F11\u6388\u6DD1\u758F\u8212\u9ECD\u8FF0\u6DAE\u7A0E\u987A\u821C\u4E1D\u65AF\u6DDE\u7AE6\u9165\u8BC9\u7C9F\u98E7\u7B0B\u7743\u90B0\u8DC6\u8983\u6BEF\u63A2\u68E0\u6DCC\u638F\u6DD8\u8351\u557C\u60D5\u66FF\u6DFB\u8FE2\u8D34\u5A77\u833C\u7AE5\u7EDF\u7B52\u75DB\u5C60\u63A8\u8DCE\u9161\u5A32\u86D9\u5D34\u60CB\u7696\u60D8\u56F4\u5E0F\u60DF\u5582\u96EF\u5E44\u786A\u65E0\u5A7A\u75E6\u60DC\u6DC5\u6670\u7280\u7A00\u7C9E\u7FD5\u559C\u7856\u6380\u95F2\u7B45\u73B0\u7FA1\u53A2\u7FD4\u9879\u8C61\u785D\u6DC6\u80C1\u7EC1\u8347\u60BB\u80F8\u96C4\u987B\u865A\u5A7F\u7D6E\u55A7\u7EDA\u5BFB\u8340\u5FAA\u5DFD\u6860\u740A\u6DAF\u96C5\u80ED\u6DF9\u63A9\u781A\u5830\u7130\u7131\u96C1\u86D8\u5C27\u8F7A\u5D3E\u6396\u6DB2\u7317\u58F9\u8BD2\u8FE4\u8D3B\u80F0\u6905\u5F02\u8F76\u8335\u5591\u5819\u6DEB\u831A\u786C\u5581\u91C9\u6DE4\u5D5B\u5EBE\u9A6D\u5BD3\u6E0A\u5A9B\u7CA4\u8D8A\u4E91\u5D3D\u67A3\u8FEE\u8BC8\u6808\u638C\u8BCF\u68F9\u5E27\u8BCA\u8F78\u6323\u72F0\u8102\u690D\u6B96\u8F75\u9EF9\u5F58\u667A\u75E3\u86ED\u7CA5\u8F74\u8331\u86DB\u8D2E\u690E\u6DBF\u5179\u8D40\u6DC4\u7CA2\u89DC\u8A3E\u68D5\u8BC5\u6700\u5C0A\u9162\u963F\u77EE\u7231\u55CC\u63DE\u6697\u5AAA\u50B2\u5965\u9776\u7A17\u9881\u7ED1\u96F9\u7891\u8FF8\u8378\u94CB\u610E\u75F9\u7980\u94B9\u94C2\u8116\u6E24\u94B8\u8865\u74FF\u776C\u7CB2\u607B\u6D4B\u63D2\u8BE7\u741B\u55D4\u88CE\u584D\u55E4\u5AB8\u9A70\u996C\u50BA\u6101\u7A20\u916C\u870D\u696E\u695A\u63E3\u4F20\u693D\u693F\u8F9E\u96CC\u742E\u51D1\u50AC\u7601\u5D6F\u811E\u55D2\u5F53\u837B\u7535\u963D\u94BF\u6BBF\u7889\u63F2\u7252\u9F0E\u7887\u7763\u6E21\u6934\u7893\u987F\u8EB2\u60F0\u83AA\u86FE\u6115\u70E6\u996D\u75F1\u67AB\u8702\u5B75\u51EB\u83A9\u8709\u9644\u8BE5\u8D45\u6224\u611F\u6E2F\u55DD\u5865\u8DDF\u7EE0\u89E5\u94A9\u8BDF\u5ABE\u5F40\u94B4\u9F13\u75FC\u8BD6\u839E\u8BE1\u8DEA\u9883\u8C89\u53F7\u8377\u7334\u9005\u6E56\u7322\u7425\u8BDD\u90C7\u6362\u6DA3\u7115\u8C62\u60F6\u6E5F\u714C\u5E4C\u8BD9\u6325\u6656\u6BC1\u6C47\u4F1A\u8D3F\u6D51\u7578\u6781\u6222\u6B9B\u5AC9\u696B\u9E82\u8FF9\u835A\u86F1\u8D3E\u94BE\u5AC1\u6E54\u728D\u714E\u62E3\u7B15\u51CF\u6957\u6BFD\u90CA\u8DE4\u6E6B\u656B\u8F83\u55DF\u63ED\u8BD8\u776B\u89E3\u4EC5\u7981\u9773\u7ECF\u830E\u775B\u7CB3\u80EB\u656C\u9756\u9E20\u63EA\u8205\u741A\u96CE\u8392\u949C\u7EE2\u96BD\u63E9\u57B2\u6977\u6221\u94B6\u55D1\u7A1E\u7AA0\u6E34\u7A9F\u5938\u8DE8\u5757\u8BD3\u63C6\u668C\u8DEC\u7428\u9AE1\u7750\u5ECA\u83A8\u916A\u96F7\u8BD4\u695E\u870A\u91CC\u8389\u5EC9\u70BC\u695D\u7CB1\u8D94\u7433\u8D41\u94C3\u96F6\u65D2\u507B\u8D42\u8F82\u7984\u788C\u8DEF\u4E71\u5988\u5417\u94C6\u8393\u6E44\u7338\u6963\u7164\u76DF\u8FF7\u6E4E\u63CF\u6E3A\u9EFE\u610D\u9169\u83AB\u8C8A\u52DF\u7766\u6960\u7331\u607C\u94CC\u9006\u7768\u8885\u519C\u6696\u7436\u7B62\u6E43\u9004\u812C\u6E53\u787C\u9642\u94CD\u7435\u5AB2\u7765\u8F9F\u728F\u527D\u8058\u88D2\u8386\u812F\u9880\u7426\u742A\u797A\u4F65\u94C5\u6106\u94B3\u545B\u7F9F\u6100\u60EC\u7434\u79BD\u52E4\u503E\u8315\u8DEB\u6978\u88D8\u6E20\u8BE0\u8F81\u88D9\u7FA4\u60F9\u7A14\u996A\u63C9\u585E\u55D3\u5AC2\u556C\u838E\u715E\u88DF\u50BB\u53A6\u55C4\u6B43\u4F24\u7B72\u8244\u86F8\u8BDC\u8398\u6939\u8703\u5723\u8BD7\u57D8\u52BF\u8BD5\u8F7C\u94C8\u55DC\u7B6E\u6BF9\u6691\u8700\u9F20\u7761\u55E3\u8086\u5D69\u9001\u9882\u55D6\u8083\u55C9\u5851\u837D\u7762\u7EE5\u5C81\u788E\u55CD\u7FA7\u94CA\u584C\u5854\u75F0\u6C64\u5858\u9003\u7EE8\u63D0\u8DF3\u839B\u8713\u8247\u916E\u6D82\u837C\u6E4D\u9000\u717A\u8715\u9968\u8131\u9A6E\u9640\u987D\u8118\u742C\u7579\u5FAE\u7168\u5D6C\u709C\u7325\u75FF\u6E2D\u55E1\u6DA1\u63E1\u6E25\u545C\u8708\u575E\u7699\u7199\u5AB3\u6687\u5ACC\u86AC\u8DE3\u82CB\u6E58\u8BE6\u60F3\u7EE1\u7B71\u6954\u6B47\u6E2B\u65B0\u6B46\u60FA\u7329\u8C85\u55C5\u987C\u8BE9\u7166\u63CE\u6684\u714A\u94C9\u6E32\u6966\u9774\u57D9\u8BE2\u9A6F\u775A\u8859\u63E0\u70DF\u6E6E\u7B75\u8712\u7430\u626C\u6768\u7080\u5FAD\u6930\u7237\u63F6\u4E1A\u63D6\u4E49\u8BE3\u610F\u8084\u88D4\u8314\u6979\u5AB5\u4F63\u96CD\u6D8C\u86F9\u72B9\u94C0\u6E38\u7337\u83A0\u7600\u6109\u63C4\u6E1D\u611A\u6986\u865E\u4F1B\u996B\u90C1\u94B0\u9884\u88D5\u6108\u715C\u6BD3\u56ED\u5706\u63F4\u63BE\u94BA\u6655\u7B60\u607D\u8F7D\u8D3C\u6E23\u6942\u95F8\u503A\u8A79\u76CF\u6E5B\u7167\u8707\u6D48\u6862\u659F\u94B2\u7741\u90C5\u8F7E\u7A1A\u96C9\u51A2\u8BDB\u90BE\u7603\u6E1A\u5E84\u88C5\u8FFD\u60F4\u8D44\u5B73\u5D6B\u8D91\u506C\u63CD\u6971\u963B\u7422\u963C\u55F7\u5ED2\u83DD\u642C\u699C\u9971\u9F3B\u54D4\u8406\u88E8\u78A7\u7B85\u78A5\u98D1\u88F1\u5BBE\u83E0\u9A73\u640F\u7B94\u900B\u83DC\u6CA7\u5608\u69CE\u5BDF\u83D6\u82CC\u5C1D\u5AE6\u7545\u5C18\u79F0\u8BDA\u9172\u901E\u5880\u94F3\u7EF8\u6EC1\u6410\u640B\u6006\u69CC\u7EF0\u6148\u69B1\u8403\u7CB9\u7FE0\u6413\u642D\u977C\u8BDE\u840F\u7800\u83EA\u6363\u51F3\u6DA4\u5600\u5AE1\u7FDF\u6EC7\u57AB\u94EB\u789F\u9017\u7779\u7AEF\u5BF9\u88F0\u593A\u7F0D\u8BF6\u5C14\u94D2\u9600\u7EEF\u83F2\u871A\u8153\u69A7\u7FE1\u507E\u75AF\u9022\u51E4\u90DB\u83D4\u798F\u8F85\u8151\u6ECF\u8150\u560E\u9654\u8D76\u7EB2\u777E\u641E\u69C1\u85C1\u8BF0\u90DC\u6B4C\u9601\u94EC\u6C9F\u6784\u83C7\u83F0\u7B8D\u560F\u5BE1\u7BA1\u901B\u95FA\u7EF2\u5E3C\u873E\u88F9\u94EA\u83E1\u8C6A\u90DD\u9602\u83CF\u8D6B\u760A\u745A\u534E\u6ED1\u733E\u5212\u69D0\u8411\u75EA\u614C\u8BF2\u73F2\u9B42\u6EB7\u5925\u7978\u7B95\u8DFD\u5609\u90CF\u7615\u76D1\u7B3A\u83C5\u641B\u622C\u50ED\u964D\u50EC\u4FA5\u94F0\u9175\u622A\u78A3\u7AED\u8BEB\u9AB1\u5C3D\u7D27\u5ED1\u8346\u83C1\u8148\u5162\u7CBE\u8FF3\u5883\u50E6\u88FE\u83CA\u6998\u805A\u5282\u76B2\u83CC\u90E1\u607A\u5FFE\u7292\u6E98\u7B9C\u9177\u8BF3\u9B41\u777D\u532E\u6127\u5ED3\u760C\u8FA3\u83B1\u6994\u94D1\u5AD8\u9179\u5AE0\u6EA7\u5941\u8FDE\u8E09\u50DA\u5BE5\u5ED6\u7CBC\u7EEB\u83F1\u9886\u6E9C\u69B4\u7EFA\u55BD\u5D5D\u964B\u5C61\u7EFF\u7EB6\u88F8\u8366\u96D2\u6769\u5881\u5E54\u83BD\u9AE6\u7441\u7780\u8C8C\u4E48\u9176\u840C\u824B\u8722\u68A6\u871C\u7EF5\u706D\u73C9\u95FD\u9E23\u94ED\u6E9F\u669D\u5AEB\u9EBD\u964C\u5BDE\u5893\u5E55\u7459\u5AE9\u6EBA\u57DD\u5B81\u6426\u5455\u6EC2\u88F4\u813E\u8731\u5AD6\u560C\u840D\u9887\u4EC6\u83E9\u6EA5\u6864\u840B\u5601\u9F50\u8401\u65D7\u7DA6\u871E\u7EEE\u6434\u7B9D\u5811\u614A\u6B49\u6217\u67AA\u8154\u8723\u62A2\u5281\u6572\u4FA8\u8BEE\u90C4\u6EB1\u5BDD\u8F7B\u873B\u7B90\u7DAE\u928E\u9011\u8D47\u5C96\u94E8\u8737\u7EFB\u60AB\u69B7\u9021\u8BA4\u8363\u6EB6\u6995\u94F7\u6EBD\u745E\u777F\u98D2\u6421\u6414\u745F\u50E7\u717D\u5892\u88F3\u97F6\u8D4A\u80BE\u72EE\u5B9E\u9970\u901D\u8A93\u5BFF\u7EF6\u83FD\u587E\u5885\u8BF4\u7855\u6420\u69CA\u53AE\u9972\u83D8\u8BF5\u641C\u6EB2\u55FE\u55FD\u901F\u612B\u6EAF\u89EB\u9178\u7B97\u72F2\u635F\u69AB\u6EBB\u69BB\u6001\u642A\u6E8F\u6ED4\u8404\u9F17\u6ED5\u9016\u88FC\u8146\u8214\u8729\u901A\u94DC\u50EE\u9AB0\u900F\u56FE\u9014\u9174\u83DF\u56E2\u6D3C\u873F\u7EFE\u83C0\u8155\u7F51\u7EF4\u73AE\u840E\u6E29\u95FB\u7A9D\u65A1\u8BEC\u821E\u8BEF\u5BE4\u90D7\u83E5\u6EAA\u50D6\u7184\u8725\u89CB\u94E3\u5C63\u798A\u7455\u8854\u9650\u50CF\u900D\u698D\u69AD\u8365\u718A\u6EB4\u5618\u9700\u8E05\u718F\u83F8\u5AE3\u7F68\u538C\u9785\u75A1\u6447\u814B\u9974\u7591\u65D6\u6EA2\u8734\u94F6\u5924\u7AA8\u745B\u8367\u90E2\u5889\u8BF1\u745C\u7AAC\u4E0E\u8BED\u7610\u59AA\u72F1\u872E\u9E22\u7BA2\u6E90\u733F\u7457\u613F\u6C32\u6B92\u6120\u81E7\u9020\u5567\u5E3B\u69A8\u5BE8\u5D2D\u640C\u7EFD\u5ADC\u5F70\u80C0\u5D82\u8D75\u7F69\u8087\u8F84\u8FD9\u796F\u7504\u699B\u8D48\u7B5D\u8718\u7F6E\u79CD\u78A1\u94E2\u9010\u7F00\u7F01\u6ECB\u6ED3\u7EFC\u7CBD\u83F9\u7F6A\u7691\u978D\u71AC\u7352\u9B43\u7622\u78C5\u8912\u9E28\u8446\u8913\u66B4\u94A1\u8F88\u8919\u5E01\u965B\u5F0A\u7F16\u8759\u890A\u7F0F\u6807\u997C\u6452\u8E23\u90E8\u8E29\u60ED\u60E8\u6F15\u69FD\u564C\u5C42\u7625\u63BA\u5A75\u5EDB\u8C04\u80A0\u5382\u5632\u5F7B\u90F4\u8E1F\u9F7F\u761B\u6A17\u9664\u53A8\u9504\u891A\u75AE\u5E62\u9187\u8E14\u8F8D\u78C1\u8D50\u679E\u8160\u918B\u6467\u78CB\u9509\u902E\u9A80\u510B\u8D55\u5F39\u7A3B\u5FB7\u5654\u5D9D\u6EF4\u654C\u9AB6\u7F14\u8482\u8C03\u8776\u8463\u9661\u561F\u7F0E\u58A9\u5815\u9507\u843C\u9975\u7F5A\u5E61\u6A0A\u8303\u9C82\u8BFD\u5E9F\u575F\u8451\u950B\u9EB8\u6577\u8760\u5452\u9A78\u590D\u8D4B\u8179\u876E\u7A3F\u845B\u8D53\u5DE9\u7F11\u63B4\u60EF\u63BC\u5E7F\u7470\u523D\u523F\u8F8A\u6EDA\u90ED\u8662\u6901\u6C49\u988C\u8910\u563F\u836D\u7BCC\u6EF9\u846B\u69F2\u7CCA\u8774\u6D52\u6CAA\u54D7\u8E1D\u7F13\u902D\u6F36\u7BC1\u8757\u54B4\u8F89\u9EBE\u6167\u8364\u53FD\u7F09\u757F\u7A3D\u7620\u7A37\u846D\u94D7\u4EF7\u9A7E\u7A3C\u7F04\u4FED\u7FE6\u5251\u8D31\u6E10\u8171\u8DF5\u7BAD\u6D46\u50F5\u5956\u6868\u5A07\u997A\u811A\u5CE4\u564D\u8282\u9889\u7FAF\u69FF\u8FDB\u5106\u9753\u734D\u9A79\u9514\u5267\u8E1E\u6168\u6177\u9760\u988F\u778C\u78D5\u874C\u8BFE\u7F02\u62A0\u9AB7\u4FA9\u5BBD\u9035\u8475\u8770\u9603\u8D49\u7F71\u9512\u9606\u5520\u5D02\u4E50\u78CA\u6F13\u9ECE\u5389\u6D9F\u7EC3\u8C05\u8F86\u5639\u5BEE\u5D99\u51DB\u5218\u7624\u697C\u6402\u6F0F\u9C81\u902F\u6F09\u622E\u95FE\u94DD\u5C65\u8651\u950A\u8F6E\u8BBA\u8136\u843D\u645E\u6F2F\u739B\u7801\u52A2\u5356\u6EE1\u6162\u6F2B\u6F2D\u7266\u8765\u9B45\u7F05\u7F08\u5E99\u7F17\u7791\u6478\u6479\u6A21\u6469\u6F20\u58A8\u6155\u66AE\u9F10\u8169\u8111\u95F9\u8F87\u78BE\u4FAC\u9A7D\u759F\u6B27\u6BB4\u8026\u6004\u6CA4\u8469\u76D8\u78D0\u9185\u8D54\u9708\u562D\u5288\u90EB\u50FB\u7BC7\u7FE9\u6F02\u9B44\u8461\u94FA\u6F06\u847A\u69ED\u845C\u60AD\u6920\u7BA7\u9513\u8BF7\u5E86\u7A77\u8764\u8DA3\u786E\u9AEF\u5A06\u70ED\u845A\u7CC5\u9510\u7BAC\u816E\u6BF5\u78C9\u7619\u9655\u6B87\u8D4F\u8C01\u5BA1\u8C02\u6E17\u8680\u9A76\u824F\u7626\u67A2\u719F\u7F72\u7AD6\u6570\u8167\u6F31\u6454\u7F0C\u5636\u9A77\u6002\u778D\u8C07\u7410\u8E0F\u8C08\u90EF\u53F9\u746D\u6A18\u8D9F\u615D\u9511\u8E22\u7F07\u9AEB\u8476\u9706\u94E4\u6078\u629F\u9A7C\u8C4C\u4E07\u8F8B\u9036\u8473\u7EAC\u82C7\u8BFF\u536B\u732C\u6170\u761F\u83B4\u8717\u59A9\u5E91\u92C8\u563B\u5B09\u8478\u867E\u778E\u8D24\u5A34\u7EBF\u7F03\u8459\u7BB1\u9977\u54D3\u9500\u9704\u5578\u52F0\u978B\u5199\u950C\u8165\u9649\u5174\u589F\u7CC8\u8431\u5107\u6F29\u9E26\u814C\u6F14\u517B\u6837\u6F3E\u8170\u7A91\u7476\u564E\u53F6\u6F2A\u4EEA\u9890\u4EBF\u8C0A\u9038\u7617\u6BC5\u71A0\u83B9\u988D\u5F71\u6175\u5FE7\u90AE\u8763\u7256\u6E14\u8438\u8174\u8753\u7AB3\u7F18\u9662\u9605\u71A8\u6682\u9A75\u846C\u589E\u6458\u6F33\u7350\u6A1F\u6DA8\u647A\u78D4\u7740\u7BB4\u7A39\u9635\u9E29\u9707\u8BE4\u646D\u5FB5\u5E1C\u8D28\u965F\u631A\u6EDE\u80BF\u76B1\u9A7B\u8457\u7B51\u7BB8\u7FE5\u7BC6\u6869\u5760\u8C06\u8BFC\u799A\u8F8E\u9AED\u6E0D\u8BF9\u5634\u9189\u562C\u9515\u55F3\u8C19\u7F62\u529E\u8180\u84A1\u9C8D\u60EB\u84D3\u951B\u903C\u6ED7\u58C1\u5B16\u7BE6\u904D\u8FA8\u762D\u618B\u50A7\u62E8\u997D\u64AD\u818A\u9910\u82CD\u4FAA\u6F7A\u960A\u6C05\u6F6E\u64A4\u6F88\u9648\u8C0C\u789C\u6491\u77A0\u6F84\u6A59\u9E31\u7BEA\u892B\u70BD\u61A7\u7633\u4FE6\u8E39\u9044\u9672\u9524\u7481\u8F8F\u7BE1\u7480\u64AE\u9519\u54D2\u8921\u8FBE\u6B9A\u63B8\u60EE\u5BFC\u9053\u706F\u8C1B\u975B\u96D5\u8C0D\u8E40\u952D\u90FD\u7B03\u8D4C\u619D\u5428\u7096\u9041\u8E31\u997F\u8C14\u9102\u904F\u5669\u84BD\u71D4\u970F\u7BDA\u594B\u6124\u8BBD\u8F90\u9EFB\u629A\u7F1A\u9C8B\u5676\u76D6\u6F89\u6A44\u94A2\u818F\u7BD9\u7CD5\u7F1F\u8188\u9ABC\u7BDD\u9E2A\u9522\u76E5\u9F9F\u8FC7\u9AB8\u9A87\u61A8\u9894\u6496\u7FF0\u84BF\u7FEE\u6A2A\u8861\u9ABA\u9190\u6866\u571C\u5BF0\u9051\u6F62\u8BB3\u54D5\u960D\u8BE8\u5290\u970D\u673A\u79EF\u58BC\u84BA\u8F91\u5242\u66A8\u5180\u9AFB\u988A\u7F23\u84B9\u8C0F\u8E3A\u8029\u6D47\u6322\u5FBC\u6D01\u9526\u747E\u7F19\u5664\u9888\u61AC\u9759\u6A58\u8E3D\u952F\u7AAD\u9529\u9104\u6485\u7357\u6A5B\u9E87\u951E\u57A6\u84AF\u54D9\u7AA5\u6126\u6E83\u951F\u8D56\u8782\u8497\u635E\u6D9D\u7483\u5386\u8385\u7BE5\u601C\u740F\u64A9\u6F66\u7360\u71CE\u9716\u5EEA\u9675\u9F99\u7618\u5362\u9646\u5F55\u6F5E\u8182\u7630\u9A86\u8682\u9A82\u7792\u9794\u732B\u951A\u8499\u750D\u5E42\u817C\u60AF\u879F\u78E8\u763C\u9ED8\u8C0B\u7A46\u6320\u9981\u9713\u637B\u51DD\u54DD\u8028\u8BFA\u5662\u74EF\u6F58\u8783\u72CD\u966A\u55B7\u6F8E\u9674\u9A88\u8E41\u8C1D\u74E2\u779F\u6487\u9891\u51ED\u6CFC\u6251\u84B2\u6734\u6C06\u789B\u5668\u61A9\u8930\u94B1\u6F5C\u9ED4\u80B7\u9516\u5AF1\u6A47\u6865\u6194\u6A35\u64AC\u9798\u4EB2\u8793\u78EC\u9052\u9F3D\u7CD7\u9E32\u7638\u71C3\u6861\u84C9\u878D\u8E42\u5112\u7F1B\u84D0\u8925\u6DA6\u6492\u6DA9\u970E\u7B5B\u6F78\u5B17\u70E7\u6F72\u6B59\u84CD\u83B3\u8C25\u566C\u8F93\u6811\u6F8D\u84B4\u86F3\u6495\u6F8C\u8258\u878B\u7A23\u849C\u9042\u836A\u84D1\u9C90\u575B\u6619\u952C\u6F6D\u7CD6\u8797\u70EB\u9676\u8E44\u918D\u6F7C\u5934\u817F\u892A\u66BE\u9E35\u6A50\u692D\u817D\u8FDD\u6DA0\u8C13\u960C\u84CA\u6003\u9521\u6A28\u71B9\u8785\u9050\u66B9\u53BF\u5BAA\u9677\u6A61\u6653\u8C10\u5EE8\u9192\u9AF9\u9191\u84C4\u8C16\u5B66\u5671\u52CB\u6D54\u9E2D\u9609\u960F\u960E\u90FE\u8C1A\u71D5\u9E2F\u6654\u8C12\u566B\u5CC4\u7F22\u5293\u6BAA\u9634\u8424\u8426\u9896\u58C5\u8E0A\u8C00\u903E\u89CE\u8C15\u9608\u9047\u8C6B\u9E33\u8788\u6A3E\u8FD0\u90D3\u566A\u618E\u7635\u6218\u748B\u7634\u8D6D\u84C1\u81FB\u7F1C\u94EE\u84B8\u8E35\u7EC9\u8BF8\u732A\u9E88\u7816\u64B0\u649E\u9525\u7F12\u8C18\u9531\u966C\u6A3D\u6499\u66A7\u8071\u87AF\u61CA\u6FB3\u5E2E\u8C24\u7EF7\u750F\u835C\u7B5A\u8198\u8C73\u64D8\u6A97\u535C\u8521\u707F\u64CD\u7CD9\u825A\u87AC\u9538\u7985\u6FB6\u507F\u9F80\u67FD\u9A8B\u87AD\u5E31\u4E11\u9EDC\u82C1\u8471\u806A\u851F\u7C07\u8E49\u6C93\u9EDB\u62C5\u7605\u6FB9\u6321\u6863\u8E48\u77AA\u78F4\u9012\u70B9\u6DC0\u61C2\u7BFC\u72EC\u9540\u953B\u961F\u9537\u9E38\u9C95\u7E41\u9F22\u7CAA\u7F1D\u80A4\u8D59\u64C0\u9E3D\u8D2D\u9058\u89CF\u6BC2\u9E39\u9986\u9C91\u7C0B\u6867\u9505\u8748\u9998\u91A2\u9F3E\u97E9\u61BE\u64BC\u5686\u568E\u58D5\u58D1\u9E3F\u89F3\u953E\u64D0\u968D\u749C\u7640\u78FA\u8C0E\u5FBD\u6D4D\u9984\u8C41\u56AF\u51FB\u7391\u77F6\u6FC0\u54DC\u89CA\u7EE9\u8270\u6361\u68C0\u8B07\u8E47\u996F\u952E\u8BB2\u848B\u80F6\u9C9B\u77EB\u9636\u9C92\u97A0\u636E\u98D3\u5C66\u9A8F\u9534\u77B0\u7CE0\u9897\u6073\u72EF\u4E8F\u9614\u9611\u75E8\u7F27\u64C2\u6A91\u5121\u7F21\u7F79\u6FA7\u52B1\u96B6\u83B2\u8054\u6FC2\u655B\u6B93\u7597\u84FC\u4E34\u77B5\u78F7\u6AA9\u5CAD\u905B\u9686\u7643\u7ABF\u848C\u8027\u877C\u7BD3\u63B3\u7490\u7C0F\u7F15\u891B\u87BA\u87C6\u7F26\u8513\u87CA\u61CB\u5F25\u8C1C\u7CDC\u7E3B\u9E8B\u8C27\u6E11\u8511\u7BFE\u819C\u5B37\u7F2A\u936A\u852B\u9ECF\u8311\u5B32\u9667\u549B\u6D53\u84EC\u7BF7\u8C94\u64D7\u7F25\u87B5\u77A5\u5AD4\u76A4\u749E\u8E4A\u8C26\u9063\u5899\u6A2F\u8941\u8DC4\u7857\u9539\u77A7\u9532\u64D2\u6A8E\u64CE\u6AA0\u7F44\u8D8B\u78F2\u9612\u919B\u9615\u5D58\u5685\u5B7A\u8D5B\u7CC1\u7F2B\u64C5\u58F0\u87AB\u852C\u87C0\u971C\u77AC\u9536\u8038\u8C21\u850C\u7C0C\u867D\u6FC9\u968B\u71E7\u7A57\u7F29\u631E\u8E4B\u9062\u6A80\u819B\u87B3\u8A8A\u77B3\u7583\u9688\u95F1\u9C94\u851A\u631D\u90AC\u819D\u7FB2\u87CB\u6A84\u84F0\u79A7\u620F\u8F96\u971E\u5413\u7F45\u9C9C\u75EB\u7303\u9985\u8944\u9B48\u4EB5\u8C22\u61C8\u736C\u71EE\u9E3A\u84FF\u6CF6\u8C11\u900A\u538B\u9633\u8C23\u9065\u7E47\u5DB7\u5FC6\u603F\u7FF3\u836B\u5E94\u5A74\u8425\u62E5\u4F18\u839C\u9EDD\u9685\u8206\u5C7F\u71E0\u9F0B\u8F95\u8FDC\u5CB3\u9FA0\u90E7\u915D\u7CDF\u6FA1\u71E5\u62E9\u6CFD\u7BA6\u8D5C\u7511\u94E1\u658B\u6BE1\u8F97\u86F0\u9517\u8936\u8517\u7D77\u81A3\u953A\u87BD\u8BCC\u70DB\u8D5A\u6D4A\u603B\u7EB5\u90B9\u9698\u7477\u9068\u9551\u9119\u6BD9\u8DF8\u853D\u6FDE\u9AC0\u74A7\u97AD\u6EE8\u69DF\u6448\u6BA1\u8543\u9E41\u64E6\u74A8\u6AAB\u8749\u8487\u8FDF\u825F\u866B\u96CF\u7840\u50A8\u81AA\u95EF\u6233\u4E1B\u8E59\u7A9C\u6234\u7BAA\u8361\u7C26\u765C\u7C1F\u65AD\u603C\u9E45\u989D\u989A\u7FFB\u4E30\u5E5E\u8986\u99A5\u9550\u9694\u9549\u9CA0\u9E44\u77BD\u5F52\u67DC\u9CA7\u6FE0\u9616\u7CC7\u73AF\u9CA9\u7C27\u87E5\u79FD\u7F0B\u8559\u87EA\u83B7\u9E21\u866E\u6324\u6D4E\u7751\u7913\u9171\u7CE8\u8549\u8C28\u70EC\u89D0\u65E7\u97AB\u9E43\u8568\u7235\u94E0\u69DB\u9AC1\u9A92\u5739\u8489\u7BD1\u8069\u6F24\u6EE5\u91AA\u5792\u793C\u9CA4\u75A0\u7CAE\u9B49\u7F2D\u81A6\u954F\u938F\u565C\u8F98\u8C29\u87D2\u61D1\u6726\u6AAC\u8C2C\u8C1F\u8C98\u86F2\u62DF\u817B\u8042\u62E7\u72DE\u67E0\u6CDE\u61E6\u8BB4\u8E52\u87E0\u81A8\u87DB\u7656\u7513\u6FEE\u9A90\u9A91\u835E\u7A8D\u7FD8\u82D8\u8B26\u8EAF\u8556\u74A9\u77BF\u9B08\u9619\u835B\u7ED5\u97A3\u6FE1\u8564\u854A\u7A51\u94E9\u9CA8\u7F2E\u81B3\u87EE\u89DE\u5A76\u6E7F\u9002\u66D9\u53CC\u677E\u953C\u9501\u6D9B\u7118\u9E48\u9898\u9617\u992E\u9B4D\u6F4D\u9697\u97EA\u9B4F\u74EE\u94A8\u829C\u9E49\u960B\u9699\u9EE0\u71F9\u87D3\u8427\u7BAB\u9967\u64E4\u7EE3\u736F\u66DB\u8368\u8548\u9122\u66DC\u533B\u9EDF\u5F5D\u9552\u7FFC\u7654\u911E\u84E5\u83B8\u9F2C\u6B24\u9E46\u9668\u6742\u7C2A\u906D\u7F2F\u7F7E\u77BB\u9123\u906E\u8C2A\u9547\u7EC7\u804C\u8DD6\u8D3D\u989B\u8F6C\u9A93\u8D58\u64E2\u6FEF\u8E2A\u9B03\u855E\u788D\u9E4C\u93D6\u8884\u93CA\u6446\u74E3\u8584\u7206\u9E4E\u97B4\u859C\u81C2\u895E\u9556\u8E69\u762A\u7C38\u91AD\u7C3F\u8E6D\u867F\u87FE\u94F2\u9CB3\u86CF\u60E9\u75F4\u5BA0\u7574\u9E51\u8E74\u90F8\u80C6\u88C6\u7977\u8E6C\u9093\u955D\u98A0\u9CB7\u9E2B\u6E0E\u691F\u724D\u728A\u8E72\u8E6F\u9CB1\u9EFC\u7FB9\u97B2\u5173\u72B7\u8585\u85A8\u857B\u574F\u7F33\u7ED8\u835F\u8BA5\u857A\u9645\u84DF\u8327\u8350\u6E85\u59DC\u7586\u7F34\u8F7F\u91AE\u895F\u9CB8\u7ADE\u955C\u8C32\u8E76\u94FF\u810D\u65F7\u9CB2\u6269\u7FB8\u857E\u7C7B\u79BB\u4E3D\u5456\u575C\u680E\u5E18\u81C1\u880A\u8138\u88E3\u94FE\u8FBD\u730E\u90BB\u9074\u8F9A\u9CAE\u6D4F\u998F\u5499\u5784\u9542\u64B8\u5E90\u5786\u6A79\u9E93\u6C07\u6988\u6EE4\u9559\u8803\u6CFA\u9558\u791E\u7962\u9761\u9546\u96BE\u9CB5\u8113\u6500\u5E9E\u9E4F\u9A97\u9131\u8E7C\u7011\u66DD\u9E92\u9AC2\u8FC1\u7B7E\u9535\u8537\u8DF7\u7F32\u8C2F\u9CAD\u9EB4\u9EE2\u529D\u9E4A\u6270\u8428\u98A1\u81CA\u81BB\u912F\u6E16\u7EF3\u8BC6\u517D\u6445\u70C1\u998A\u98D5\u64DE\u8C2D\u9557\u97EC\u81C0\u8587\u7A33\u74BA\u8579\u9A9B\u96FE\u91AF\u73BA\u9969\u83B6\u8297\u874E\u64B7\u6CFB\u85A4\u87F9\u85AA\u7487\u9009\u955F\u859B\u6A90\u53A3\u9057\u8223\u8681\u7ECE\u858F\u81C6\u972A\u81BA\u6EE2\u8747\u955B\u81C3\u84E3\u6A7C\u97EB\u97F5\u8D5E\u933E\u8C2E\u8D60\u969C\u8F99\u8BC1\u90D1\u6809\u63B7\u89EF\u9CBB\u9CB0\u955E\u9075\u9F85\u5B9D\u907F\u8FAB\u7F24\u6FD2\u8191\u7924\u85CF\u9561\u9610\u6987\u7B79\u8E87\u89E6\u515A\u956B\u9CBD\u7AA6\u9566\u8DB8\u9E57\u77FE\u9CC6\u8FD8\u701A\u869D\u9E55\u94E7\u6000\u9CC7\u6509\u8816\u85C9\u7C4D\u8360\u7EE7\u9CAB\u8230\u7596\u9991\u8369\u8B66\u9F83\u907D\u91B5\u89C9\u77CD\u961A\u55BE\u90D0\u77FF\u5CBF\u6FD1\u84DD\u8934\u7BEE\u61D2\u94F9\u9EE7\u91B4\u6CA5\u67A5\u783A\u783E\u9563\u9F84\u9A9D\u6CF7\u680A\u80E7\u62E2\u6CF8\u7089\u680C\u9732\u7F57\u8FC8\u989F\u9992\u8268\u61F5\u8813\u85D0\u94D9\u5B7D\u804D\u7CEF\u7F74\u8B6C\u98D8\u9564\u8C31\u8110\u86F4\u9A9E\u7F31\u956A\u9EE5\u743C\u9CC5\u766F\u58E4\u877E\u85B7\u8966\u8815\u9CC3\u9A9A\u9A9F\u8D61\u91CA\u85AF\u5B40\u9083\u736D\u85B9\u94F4\u817E\u9F86\u9F2F\u9E5C\u727A\u66E6\u54B8\u732E\u9730\u6F47\u9082\u7023\u99A8\u9990\u9508\u60AC\u85B0\u4E25\u9080\u8000\u90BA\u8BAE\u8BD1\u5624\u7F42\u6F46\u8D62\u701B\u8E81\u8C35\u75C7\u9A98\u949F\u69E0\u6F74\u6A65\u8E85\u9F87\u9A7A\u7E82\u9EEF\u9A9C\u9738\u943E\u8FA9\u9AA0\u98D9\u9A96\u6400\u7F20\u5FCF\u7FBC\u9B51\u8E0C\u8822\u9E5A\u9AA2\u9E7E\u94DB\u94CE\u8FE9\u85E9\u7035\u9E58\u987E\u9CCF\u98A2\u9E64\u8F70\u62A4\u9965\u8DFB\u6B7C\u9E63\u8D46\u954C\u56BC\u7EA9\u9988\u814A\u8721\u765E\u62E6\u680F\u6F9C\u6593\u70C2\u956D\u85DC\u8821\u4FEA\u7C9D\u86CE\u9570\u6F4B\u73D1\u783B\u9AC5\u9AA1\u7315\u9088\u881B\u9B54\u84E6\u66E9\u556E\u55EB\u50A9\u85D5\u9739\u9F19\u9CCD\u8C34\u9A71\u6518\u9976\u9E9D\u9CA5\u5C5E\u85AE\u968F\u96A7\u9CCE\u95FC\u85E4\u94C1\u889C\u5DCD\u9669\u56A3\u7F2C\u7EED\u91BA\u9CD0\u836F\u9E5E\u827A\u9F88\u83BA\u6484\u6A31\u8A89\u8DC3\u7039\u8D43\u556D\u9994\u956F\u9139\u853C\u8FB9\u9CD4\u9554\u7934\u8E94\u9AA3\u5181\u98A4\u886C\u8E70\u9F8A\u64BA\u9791\u7C74\u89CC\u53E0\u8BFB\u6CA3\u9F9A\u704C\u8605\u9A85\u6B22\u737E\u956C\u85FF\u9701\u9CA3\u9274\u7F30\u9A84\u60E7\u721D\u9F9B\u909D\u908B\u7C41\u89C8\u9CD3\u82C8\u8F79\u8DDE\u9CA2\u8E90\u853A\u9E68\u7B3C\u804B\u82A6\u80EA\u823B\u5A08\u5B6A\u5CE6\u973E\u9CD7\u8031\u56CA\u9E25\u8F94\u82F9\u8572\u7A83\u6C0D\u6743\u79B3\u74E4\u7A70\u6151\u6444\u6EE0\u8D4E\u82CF\u50A5\u9955\u9CA6\u542C\u7BA8\u5F2F\u88AD\u96B0\u54CD\u98E8\u9A81\u643A\u7663\u4FE8\u9F39\u8D5D\u5453\u61FF\u9690\u763E\u748E\u763F\u9954\u9F89\u9B3B\u8574\u85FB\u9E67\u8E2F\u9E37\u8E2C\u94F8\u9CCC\u53D8\u9573\u9CD6\u9EEA\u96E0\u9AD1\u8629\u86CA\u9CDC\u9B1F\u96B3\u9F51\u9E6A\u60CA\u9E6B\u8832\u5914\u5170\u8539\u604B\u9E69\u9CDE\u9E9F\u830F\u8F73\u9E6D\u631B\u683E\u7321\u6924\u9709\u8616\u8627\u6652\u9CDD\u94C4\u9E36\u9AD3\u644A\u6EE9\u4F53\u9F37\u7EA4\u8DF9\u9E47\u663E\u85D3\u9C9F\u9A8C\u990D\u9765\u9A7F\u7F28\u9E70\u75C8\u9E6C\u6512\u810F\u6525\u9CDF\u972D\u575D\u7B3E\u9ACC\u9B13\u8695\u8C17\u8C36\u77D7\u766B\u8839\u816D\u8D63\u7F50\u9C8E\u7877\u6405\u652B\u8C30\u9CE2\u96F3\u7075\u9143\u9647\u917F\u98A6\u8862\u9F8B\u8BA9\u762B\u9F8C\u8E9E\u946B\u76D0\u9B47\u8273\u74D2\u9AA4\u5631\u705E\u7E9B\u9146\u89C2\u704F\u9EC9\u7F81\u9C9A\u9ACB\u9567\u63FD\u6984\u84E0\u7BF1\u9B23\u9885\u8114\u841D\u7BA9\u86EE\u863C\u8E51\u897B\u7C9C\u5385\u9F0D\u9576\u8845\u94A5\u8638\u7F35\u998B\u97AF\u9026\u90E6\u9A74\u903B\u652E\u954A\u883C\u917E\u6E7E\u8DB1\u77A9\u8E9C\u8C20\u9EE9\u9CC4\u9AA5\u9604\u7F06\u8E8F\u9E2C\u9C88\u6EE6\u92AE\u9523\u989E\u98A7\u9AA7\u917D\u8C33\u51FF\u94BB\u6206\u68C2\u9E66\u7228\u9E73\u9A8A\u9E42\u9CA1\u9E3E";
    var STROKES = "0101010101020202020202020202020202020202020203030303030303030303030303030303030303030303030303030303030303030303030303030303030303030304040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050506060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080808080909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090909090a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0d0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0e0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0f0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0g0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0h0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0i0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0j0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0k0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0l0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0m0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0n0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0o0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0p0q0q0q0q0q0q0q0q0q0q0q0q0q0q0r0r0r0r0r0r0r0r0r0r0r0r0r0r0r0r0r0r0r0s0s0s0t0t0t0u0u0u";
    var extraStrokes = null;
    function strokeOf(char) {
      var index = CHARS.indexOf(char);
      if (index >= 0) return parseInt(STROKES.substr(index * 2, 2), 36);
      if (!extraStrokes) {
        try {
          extraStrokes = require_strokes_extra();
        } catch (e) {
          extraStrokes = { strokeOf: function() {
            return 0;
          } };
        }
      }
      return extraStrokes.strokeOf(char) || 0;
    }
    module.exports = {
      CHARS,
      STROKES,
      COUNT: 6346,
      SOURCE: "shunshi-kangxi-core@0.1.1 (MIT)",
      strokeOf
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/name/wuge.js
var require_wuge = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/name/wuge.js"(exports, module) {
    var strokes = require_strokes();
    var COMPOUND = [
      "\u6B27\u9633",
      "\u592A\u53F2",
      "\u7AEF\u6728",
      "\u4E0A\u5B98",
      "\u53F8\u9A6C",
      "\u4E1C\u65B9",
      "\u72EC\u5B64",
      "\u5357\u5BAB",
      "\u4E07\u4FDF",
      "\u95FB\u4EBA",
      "\u590F\u4FAF",
      "\u8BF8\u845B",
      "\u5C09\u8FDF",
      "\u516C\u7F8A",
      "\u8D6B\u8FDE",
      "\u6FB9\u53F0",
      "\u7687\u752B",
      "\u5B97\u653F",
      "\u6FEE\u9633",
      "\u516C\u51B6",
      "\u592A\u53D4",
      "\u7533\u5C60",
      "\u516C\u5B59",
      "\u6155\u5BB9",
      "\u4EF2\u5B59",
      "\u949F\u79BB",
      "\u957F\u5B59",
      "\u5B87\u6587",
      "\u53F8\u5F92",
      "\u9C9C\u4E8E",
      "\u53F8\u7A7A",
      "\u95FE\u4E18",
      "\u5B50\u8F66",
      "\u4E93\u5B98",
      "\u53F8\u5BC7",
      "\u5DEB\u9A6C",
      "\u516C\u897F",
      "\u989B\u5B59",
      "\u58E4\u9A77",
      "\u516C\u826F",
      "\u6F06\u96D5",
      "\u4E50\u6B63",
      "\u5BB0\u7236",
      "\u8C37\u6881",
      "\u62D3\u8DCB",
      "\u5939\u8C37",
      "\u8F69\u8F95",
      "\u4EE4\u72D0",
      "\u6BB5\u5E72",
      "\u767E\u91CC",
      "\u547C\u5EF6",
      "\u4E1C\u90ED",
      "\u5357\u95E8",
      "\u7F8A\u820C",
      "\u5FAE\u751F",
      "\u6881\u4E18",
      "\u5DE6\u4E18",
      "\u4E1C\u95E8",
      "\u897F\u95E8",
      "\u5357\u8363"
    ];
    var ROLES = {
      tian: "\u5BB6\u65CF\u4E0E\u957F\u8F88",
      ren: "\u6027\u683C\u4E0E\u81EA\u6211",
      di: "\u65E9\u5E74\u4E0E\u57FA\u7840",
      wai: "\u793E\u4EA4\u4E0E\u5916\u90E8",
      zong: "\u6574\u4F53\u7ED3\u6784"
    };
    var GRID_NAMES = { tian: "\u5929\u683C", ren: "\u4EBA\u683C", di: "\u5730\u683C", wai: "\u5916\u683C", zong: "\u603B\u683C" };
    var ELEMENT_BY_DIGIT = ["\u6C34", "\u6728", "\u6728", "\u706B", "\u706B", "\u571F", "\u571F", "\u91D1", "\u91D1", "\u6C34"];
    function splitName(raw) {
      var clean = String(raw || "").replace(/\s+/g, "");
      if (clean.length < 2 || clean.length > 4) {
        return { ok: false, error: "\u8BF7\u8F93\u5165 2-4 \u4E2A\u6C49\u5B57\u7684\u59D3\u540D" };
      }
      var surnameLen = COMPOUND.indexOf(clean.substr(0, 2)) >= 0 ? 2 : 1;
      var givenLen = clean.length - surnameLen;
      if (givenLen < 1 || givenLen > 3) {
        return { ok: false, error: "\u59D3\u4E0E\u540D\u7684\u7EC4\u5408\u6682\u4E0D\u652F\u6301\uFF0C\u8BF7\u8F93\u5165 2-4 \u5B57\u59D3\u540D" };
      }
      return { ok: true, clean, surnameLen, givenLen };
    }
    function elementOf(number) {
      var n = Number(number);
      if (!isFinite(n)) return "";
      return ELEMENT_BY_DIGIT[(n % 10 + 10) % 10];
    }
    function computeWuge(name) {
      var split = splitName(name);
      if (!split.ok) return split;
      var chars = split.clean.split("");
      var strokeList = [];
      var missing = [];
      chars.forEach(function(ch) {
        var n = strokes.strokeOf(ch);
        if (!n) missing.push(ch);
        strokeList.push({ char: ch, strokes: n });
      });
      if (missing.length) {
        return { ok: false, error: "\u300C" + missing.join("\u3001") + "\u300D\u672A\u6536\u5F55\u5EB7\u7199\u7B14\u753B" };
      }
      var values = strokeList.map(function(item) {
        return item.strokes;
      });
      var s = values.slice(0, split.surnameLen);
      var g = values.slice(split.surnameLen);
      var tian = split.surnameLen === 1 ? s[0] + 1 : s[0] + s[1];
      var ren = s[s.length - 1] + g[0];
      var di = split.givenLen === 1 ? g[0] + 1 : g.reduce(function(sum, n) {
        return sum + n;
      }, 0);
      var wai;
      if (split.surnameLen === 1 && split.givenLen === 1) wai = 2;
      else if (split.surnameLen === 1) wai = g[g.length - 1] + 1;
      else if (split.givenLen === 1) wai = s[0] + 1;
      else wai = s[0] + g[g.length - 1];
      var zong = values.reduce(function(sum, n) {
        return sum + n;
      }, 0);
      var grids = { tian, ren, di, wai, zong };
      var details = ["tian", "ren", "di", "wai", "zong"].map(function(key) {
        return {
          key,
          name: GRID_NAMES[key],
          label: GRID_NAMES[key],
          value: grids[key],
          role: ROLES[key],
          element: elementOf(grids[key])
        };
      });
      var sancai = {
        tian: elementOf(tian),
        ren: elementOf(ren),
        di: elementOf(di),
        label: elementOf(tian) + elementOf(ren) + elementOf(di),
        note: "\u4E09\u624D\u6309\u5929\u683C\u3001\u4EBA\u683C\u3001\u5730\u683C\u7684\u672B\u4F4D\u4E94\u884C\u7EC4\u5408\uFF0C\u4EC5\u4F5C\u4F20\u7EDF\u7ED3\u6784\u53C2\u8003\u3002"
      };
      return {
        ok: true,
        fullName: split.clean,
        surname: split.clean.substr(0, split.surnameLen),
        given: split.clean.substr(split.surnameLen),
        surnameLen: split.surnameLen,
        givenLen: split.givenLen,
        strokeList,
        grids,
        sancai,
        details,
        gridList: details,
        strokeSource: "\u5EB7\u7199\u7B14\u753B",
        note: "\u91C7\u7528\u5EB7\u7199\u7B14\u753B\u53E3\u5F84\uFF0C\u4E0E\u7B80\u4F53\u7B14\u753B\u4E0D\u540C\uFF1B\u4E94\u683C\u4E3A\u5E38\u89C1\u6C11\u4FD7\u7ED3\u6784\uFF0C\u4E0D\u505A\u7ED3\u679C\u5224\u65AD\u3002"
      };
    }
    module.exports = {
      COMPOUND,
      ROLES,
      GRID_NAMES,
      elementOf,
      computeWuge
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/western/tarot/cards.js
var require_cards = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/western/tarot/cards.js"(exports, module) {
    var CARDS = [
      {
        "id": "fool",
        "name": "\u611A\u8005",
        "en": "The Fool",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u5F00\u59CB",
            "\u597D\u5947",
            "\u81EA\u7531"
          ],
          "text": "\u8C61\u5F81\u4E00\u6BB5\u65B0\u7684\u51FA\u53D1\uFF0C\u4FDD\u6301\u597D\u5947\uFF0C\u4E5F\u7ED9\u81EA\u5DF1\u7559\u597D\u9000\u8DEF\u3002"
        },
        "reversed": {
          "keywords": [
            "\u72B9\u8C6B",
            "\u51C6\u5907\u4E0D\u8DB3",
            "\u5192\u8FDB"
          ],
          "text": "\u63D0\u793A\u5148\u68C0\u67E5\u51C6\u5907\u662F\u5426\u5145\u5206\uFF0C\u522B\u628A\u51B2\u52A8\u5F53\u6210\u52C7\u6C14\u3002"
        }
      },
      {
        "id": "magician",
        "name": "\u9B54\u672F\u5E08",
        "en": "The Magician",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u4E3B\u52A8",
            "\u8D44\u6E90",
            "\u8868\u8FBE"
          ],
          "text": "\u8C61\u5F81\u628A\u60F3\u6CD5\u53D8\u6210\u884C\u52A8\uFF0C\u7528\u624B\u8FB9\u7684\u8D44\u6E90\u5148\u505A\u51FA\u4E00\u4E2A\u5C0F\u7ED3\u679C\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5206\u5FC3",
            "\u7A7A\u8C08",
            "\u8D44\u6E90\u9519\u914D"
          ],
          "text": "\u63D0\u793A\u6CE8\u610F\u529B\u5206\u6563\u6216\u53EA\u8BF4\u4E0D\u505A\uFF0C\u5148\u6536\u62E2\u4E00\u4EF6\u4E8B\u3002"
        }
      },
      {
        "id": "priestess",
        "name": "\u5973\u796D\u53F8",
        "en": "The High Priestess",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u76F4\u89C9",
            "\u9759\u89C2",
            "\u5185\u5728"
          ],
          "text": "\u8C61\u5F81\u5148\u89C2\u5BDF\u518D\u5224\u65AD\uFF0C\u7B54\u6848\u53EF\u80FD\u85CF\u5728\u6CA1\u6709\u8BF4\u51FA\u53E3\u7684\u90E8\u5206\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5FFD\u7565\u76F4\u89C9",
            "\u4FE1\u606F\u4E0D\u660E",
            "\u81EA\u6211\u6000\u7591"
          ],
          "text": "\u63D0\u793A\u522B\u6025\u7740\u4E0B\u7ED3\u8BBA\uFF0C\u5148\u628A\u4FE1\u606F\u8865\u5168\u3002"
        }
      },
      {
        "id": "empress",
        "name": "\u7687\u540E",
        "en": "The Empress",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u6ECB\u517B",
            "\u4E30\u76DB",
            "\u521B\u9020"
          ],
          "text": "\u8C61\u5F81\u7167\u987E\u4E0E\u521B\u9020\uFF0C\u628A\u7CBE\u529B\u653E\u5728\u80FD\u957F\u671F\u751F\u957F\u7684\u4E8B\u60C5\u4E0A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u5EA6\u7167\u987E",
            "\u505C\u6EDE",
            "\u4F9D\u8D56"
          ],
          "text": "\u63D0\u793A\u7167\u987E\u522B\u4EBA\u4E4B\u524D\uFF0C\u5148\u786E\u8BA4\u81EA\u5DF1\u7684\u4F59\u91CF\u3002"
        }
      },
      {
        "id": "emperor",
        "name": "\u7687\u5E1D",
        "en": "The Emperor",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u79E9\u5E8F",
            "\u8D23\u4EFB",
            "\u8FB9\u754C"
          ],
          "text": "\u8C61\u5F81\u5EFA\u7ACB\u89C4\u5219\u4E0E\u8FB9\u754C\uFF0C\u7528\u7ED3\u6784\u628A\u6DF7\u4E71\u6536\u4F4F\u3002"
        },
        "reversed": {
          "keywords": [
            "\u50F5\u5316",
            "\u63A7\u5236\u8FC7\u5EA6",
            "\u5931\u5E8F"
          ],
          "text": "\u63D0\u793A\u89C4\u5219\u592A\u786C\u4F1A\u5931\u53BB\u5F39\u6027\uFF0C\u7559\u4E00\u70B9\u5546\u91CF\u7A7A\u95F4\u3002"
        }
      },
      {
        "id": "hierophant",
        "name": "\u6559\u7687",
        "en": "The Hierophant",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u4F20\u7EDF",
            "\u5B66\u4E60",
            "\u6307\u5F15"
          ],
          "text": "\u8C61\u5F81\u5411\u7ECF\u9A8C\u4E0E\u4F20\u7EDF\u501F\u529B\uFF0C\u627E\u4E00\u4F4D\u9760\u8C31\u7684\u5F15\u8DEF\u4EBA\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6559\u6761",
            "\u76F2\u4ECE",
            "\u8131\u79BB\u5B9E\u9645"
          ],
          "text": "\u63D0\u793A\u522B\u628A\u201C\u4E00\u76F4\u5982\u6B64\u201D\u5F53\u6210\u552F\u4E00\u7B54\u6848\u3002"
        }
      },
      {
        "id": "lovers",
        "name": "\u604B\u4EBA",
        "en": "The Lovers",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u9009\u62E9",
            "\u5173\u7CFB",
            "\u4EF7\u503C"
          ],
          "text": "\u8C61\u5F81\u4E00\u6B21\u57FA\u4E8E\u4EF7\u503C\u7684\u9009\u62E9\uFF0C\u5173\u7CFB\u91CC\u9700\u8981\u5766\u8BDA\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6447\u6446",
            "\u4EF7\u503C\u51B2\u7A81",
            "\u9003\u907F\u9009\u62E9"
          ],
          "text": "\u63D0\u793A\u62D6\u5EF6\u9009\u62E9\u672C\u8EAB\u4E5F\u662F\u4E00\u79CD\u9009\u62E9\u3002"
        }
      },
      {
        "id": "chariot",
        "name": "\u6218\u8F66",
        "en": "The Chariot",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u63A8\u8FDB",
            "\u610F\u5FD7",
            "\u65B9\u5411"
          ],
          "text": "\u8C61\u5F81\u96C6\u4E2D\u610F\u5FD7\u5411\u524D\uFF0C\u5148\u5B9A\u65B9\u5411\u518D\u52A0\u901F\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u63A7",
            "\u6025\u8E81",
            "\u65B9\u5411\u4E0D\u660E"
          ],
          "text": "\u63D0\u793A\u51B2\u5F97\u592A\u5FEB\u65F6\uFF0C\u5148\u505C\u4E0B\u6765\u6821\u51C6\u8DEF\u7EBF\u3002"
        }
      },
      {
        "id": "strength",
        "name": "\u529B\u91CF",
        "en": "Strength",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u8010\u5FC3",
            "\u52C7\u6C14",
            "\u67D4\u97E7"
          ],
          "text": "\u8C61\u5F81\u7528\u6E29\u548C\u800C\u6301\u7EED\u7684\u65B9\u5F0F\u5904\u7406\u96BE\u9898\uFF0C\u4E0D\u5FC5\u786C\u78B0\u786C\u3002"
        },
        "reversed": {
          "keywords": [
            "\u81EA\u6211\u6000\u7591",
            "\u538B\u6291",
            "\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u63D0\u793A\u522B\u628A\u60C5\u7EEA\u538B\u5230\u5E95\uFF0C\u627E\u5230\u5B89\u5168\u7684\u51FA\u53E3\u3002"
        }
      },
      {
        "id": "hermit",
        "name": "\u9690\u58EB",
        "en": "The Hermit",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u72EC\u5904",
            "\u53CD\u601D",
            "\u5185\u5728"
          ],
          "text": "\u8C61\u5F81\u6682\u65F6\u9000\u540E\u4E00\u6B65\uFF0C\u6574\u7406\u81EA\u5DF1\u7684\u60F3\u6CD5\u4E0E\u8282\u594F\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5C01\u95ED",
            "\u9003\u907F",
            "\u5B64\u7ACB"
          ],
          "text": "\u63D0\u793A\u72EC\u5904\u4E0D\u7B49\u4E8E\u5207\u65AD\u8054\u7CFB\uFF0C\u522B\u628A\u95E8\u5173\u592A\u4E45\u3002"
        }
      },
      {
        "id": "wheel",
        "name": "\u547D\u8FD0\u4E4B\u8F6E",
        "en": "Wheel of Fortune",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u53D8\u5316",
            "\u5468\u671F",
            "\u8F6C\u673A"
          ],
          "text": "\u8C61\u5F81\u9636\u6BB5\u5728\u8F6C\u52A8\uFF0C\u987A\u52BF\u8C03\u6574\u6BD4\u786C\u625B\u66F4\u6709\u6548\u3002"
        },
        "reversed": {
          "keywords": [
            "\u91CD\u590D",
            "\u88AB\u52A8",
            "\u8282\u594F\u9519\u4F4D"
          ],
          "text": "\u63D0\u793A\u65E7\u6A21\u5F0F\u5728\u91CD\u590D\uFF0C\u5148\u6539\u4E00\u4E2A\u5C0F\u4E60\u60EF\u3002"
        }
      },
      {
        "id": "justice",
        "name": "\u6B63\u4E49",
        "en": "Justice",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u5E73\u8861",
            "\u56E0\u679C",
            "\u5224\u65AD"
          ],
          "text": "\u8C61\u5F81\u628A\u4E8B\u5B9E\u6446\u6E05\u695A\uFF0C\u6309\u89C4\u5219\u4E0E\u516C\u5E73\u505A\u5224\u65AD\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u8861",
            "\u504F\u5DEE",
            "\u9003\u907F\u8D23\u4EFB"
          ],
          "text": "\u63D0\u793A\u5148\u68C0\u67E5\u81EA\u5DF1\u662F\u5426\u5E26\u4E86\u504F\u89C1\u3002"
        }
      },
      {
        "id": "hanged",
        "name": "\u5012\u540A\u4EBA",
        "en": "The Hanged Man",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u6682\u505C",
            "\u6362\u4F4D",
            "\u653E\u4E0B"
          ],
          "text": "\u8C61\u5F81\u6362\u4E2A\u89D2\u5EA6\u770B\u95EE\u9898\uFF0C\u6682\u505C\u4E5F\u662F\u4E00\u79CD\u63A8\u8FDB\u3002"
        },
        "reversed": {
          "keywords": [
            "\u62D6\u5EF6",
            "\u56FA\u6267",
            "\u65E0\u8C13\u727A\u7272"
          ],
          "text": "\u63D0\u793A\u6682\u505C\u592A\u4E45\u4F1A\u53D8\u6210\u62D6\u5EF6\uFF0C\u7ED9\u81EA\u5DF1\u8BBE\u4E2A\u671F\u9650\u3002"
        }
      },
      {
        "id": "death",
        "name": "\u6B7B\u795E",
        "en": "Death",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u7ED3\u675F",
            "\u8F6C\u53D8",
            "\u6E05\u7406"
          ],
          "text": "\u8C61\u5F81\u4E00\u4E2A\u9636\u6BB5\u7ED3\u675F\uFF0C\u817E\u51FA\u7A7A\u95F4\u8FCE\u63A5\u65B0\u7684\u5B89\u6392\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6297\u62D2",
            "\u62D6\u5EF6",
            "\u65E7\u4E8B\u672A\u4E86"
          ],
          "text": "\u63D0\u793A\u820D\u4E0D\u5F97\u7ED3\u675F\uFF0C\u53CD\u800C\u8BA9\u6D88\u8017\u7EE7\u7EED\u3002"
        }
      },
      {
        "id": "temperance",
        "name": "\u8282\u5236",
        "en": "Temperance",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u8C03\u548C",
            "\u8282\u594F",
            "\u9002\u5EA6"
          ],
          "text": "\u8C61\u5F81\u628A\u4E0D\u540C\u7684\u529B\u91CF\u8C03\u5230\u5408\u9002\u7684\u6BD4\u4F8B\uFF0C\u6162\u4E00\u70B9\u66F4\u7A33\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u8861",
            "\u8FC7\u5EA6",
            "\u6025\u4E8E\u6C42\u6210"
          ],
          "text": "\u63D0\u793A\u67D0\u4EF6\u4E8B\u7528\u529B\u8FC7\u5934\uFF0C\u9700\u8981\u51CF\u91CF\u3002"
        }
      },
      {
        "id": "devil",
        "name": "\u6076\u9B54",
        "en": "The Devil",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u6B32\u671B",
            "\u675F\u7F1A",
            "\u60EF\u6027"
          ],
          "text": "\u8C61\u5F81\u770B\u89C1\u8BA9\u81EA\u5DF1\u4E0A\u763E\u6216\u53D7\u56F0\u7684\u6A21\u5F0F\uFF0C\u5148\u627F\u8BA4\u5B83\u3002"
        },
        "reversed": {
          "keywords": [
            "\u89C9\u5BDF",
            "\u677E\u7ED1",
            "\u91CD\u5EFA\u8FB9\u754C"
          ],
          "text": "\u63D0\u793A\u677E\u7ED1\u6B63\u5728\u53D1\u751F\uFF0C\u7EE7\u7EED\u628A\u8FB9\u754C\u7ACB\u6E05\u695A\u3002"
        }
      },
      {
        "id": "tower",
        "name": "\u5854",
        "en": "The Tower",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u7A81\u53D8",
            "\u6253\u7834",
            "\u91CD\u5EFA"
          ],
          "text": "\u8C61\u5F81\u65E7\u7ED3\u6784\u88AB\u6253\u7834\uFF0C\u6E05\u7406\u4E4B\u540E\u624D\u6709\u91CD\u5EFA\u7684\u7A7A\u95F4\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5EF6\u8FDF",
            "\u4F59\u9707",
            "\u52C9\u5F3A\u7EF4\u6301"
          ],
          "text": "\u63D0\u793A\u95EE\u9898\u88AB\u6682\u65F6\u538B\u4F4F\uFF0C\u4ECD\u9700\u6B63\u9762\u5904\u7406\u3002"
        }
      },
      {
        "id": "star",
        "name": "\u661F\u661F",
        "en": "The Star",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u5E0C\u671B",
            "\u7597\u6108",
            "\u613F\u666F"
          ],
          "text": "\u8C61\u5F81\u5728\u4F4E\u8C37\u91CC\u4FDD\u7559\u4E00\u70B9\u5E0C\u671B\uFF0C\u5148\u505A\u80FD\u6062\u590D\u81EA\u5DF1\u7684\u5C0F\u4E8B\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u671B",
            "\u8FF7\u5931",
            "\u4FE1\u5FC3\u4E0D\u8DB3"
          ],
          "text": "\u63D0\u793A\u522B\u56E0\u4E3A\u4E00\u6B21\u843D\u7A7A\u5C31\u5426\u5B9A\u5168\u90E8\u52AA\u529B\u3002"
        }
      },
      {
        "id": "moon",
        "name": "\u6708\u4EAE",
        "en": "The Moon",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u6A21\u7CCA",
            "\u60C5\u7EEA",
            "\u6F5C\u610F\u8BC6"
          ],
          "text": "\u8C61\u5F81\u4FE1\u606F\u8FD8\u4E0D\u660E\u6717\uFF0C\u60C5\u7EEA\u4F1A\u653E\u5927\u4E0D\u786E\u5B9A\u611F\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6F84\u6E05",
            "\u7126\u8651\u51CF\u8F7B",
            "\u771F\u76F8\u6D6E\u73B0"
          ],
          "text": "\u63D0\u793A\u8FF7\u96FE\u6B63\u5728\u6563\u5F00\uFF0C\u5148\u6838\u5BF9\u4E8B\u5B9E\u3002"
        }
      },
      {
        "id": "sun",
        "name": "\u592A\u9633",
        "en": "The Sun",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u660E\u6717",
            "\u6D3B\u529B",
            "\u6210\u5C31"
          ],
          "text": "\u8C61\u5F81\u72B6\u6001\u660E\u6717\u3001\u613F\u610F\u5206\u4EAB\uFF0C\u9002\u5408\u628A\u6210\u679C\u62FF\u51FA\u6765\u3002"
        },
        "reversed": {
          "keywords": [
            "\u77ED\u6682\u4F4E\u843D",
            "\u8FC7\u5EA6\u4E50\u89C2",
            "\u5149\u8292\u88AB\u906E"
          ],
          "text": "\u63D0\u793A\u522B\u53EA\u770B\u597D\u7684\u4E00\u9762\uFF0C\u7EC6\u8282\u4E5F\u8981\u843D\u5730\u3002"
        }
      },
      {
        "id": "judgement",
        "name": "\u5BA1\u5224",
        "en": "Judgement",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u56DE\u987E",
            "\u5524\u9192",
            "\u51B3\u5B9A"
          ],
          "text": "\u8C61\u5F81\u5BF9\u8FC7\u53BB\u505A\u4E00\u6B21\u603B\u7ED3\uFF0C\u7136\u540E\u7ED9\u51FA\u660E\u786E\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56DE\u907F",
            "\u81EA\u8D23",
            "\u8FDF\u8FDF\u4E0D\u51B3"
          ],
          "text": "\u63D0\u793A\u53CD\u590D\u81EA\u8D23\u6CA1\u6709\u5E2E\u52A9\uFF0C\u5148\u505A\u80FD\u6539\u53D8\u7684\u90E8\u5206\u3002"
        }
      },
      {
        "id": "world",
        "name": "\u4E16\u754C",
        "en": "The World",
        "suit": "major",
        "rank": "major",
        "upright": {
          "keywords": [
            "\u5B8C\u6210",
            "\u6574\u5408",
            "\u8FDC\u884C"
          ],
          "text": "\u8C61\u5F81\u4E00\u4E2A\u5468\u671F\u5B8C\u6210\uFF0C\u9002\u5408\u6574\u5408\u7ECF\u9A8C\u3001\u5411\u4E0B\u4E00\u4E2A\u9636\u6BB5\u51FA\u53D1\u3002"
        },
        "reversed": {
          "keywords": [
            "\u672A\u7ADF",
            "\u6536\u5C3E",
            "\u5DEE\u6700\u540E\u4E00\u6B65"
          ],
          "text": "\u63D0\u793A\u8FD8\u5DEE\u6536\u5C3E\uFF0C\u628A\u6700\u540E\u4E00\u6B65\u8865\u4E0A\u3002"
        }
      },
      {
        "id": "wands-ace",
        "name": "\u6743\u6756\u4E00",
        "en": "Ace of Wands",
        "suit": "wands",
        "rank": "ace",
        "upright": {
          "keywords": [
            "\u5F00\u59CB",
            "\u673A\u4F1A",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u4E00\u4E2A\u65B9\u5411\u521A\u521A\u6253\u5F00\uFF0C\u5148\u8FC8\u51FA\u6700\u5C0F\u7684\u4E00\u6B65\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51C6\u5907\u4E0D\u8DB3",
            "\u9519\u8FC7",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u673A\u4F1A\u8FD8\u5728\uFF0C\u4F46\u51C6\u5907\u548C\u843D\u5730\u8FD8\u4E0D\u591F\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-2",
        "name": "\u6743\u6756\u4E8C",
        "en": "Two of Wands",
        "suit": "wands",
        "rank": "2",
        "upright": {
          "keywords": [
            "\u5E73\u8861",
            "\u9009\u62E9",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u4E24\u80A1\u529B\u91CF\u9700\u8981\u534F\u8C03\uFF0C\u5148\u770B\u6E05\u53D6\u820D\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6447\u6446",
            "\u5931\u8861",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u9009\u62E9\u8FDF\u8FDF\u4E0D\u843D\u5730\uFF0C\u5BB9\u6613\u6D88\u8017\u5728\u53CD\u590D\u6BD4\u8F83\u91CC\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-3",
        "name": "\u6743\u6756\u4E09",
        "en": "Three of Wands",
        "suit": "wands",
        "rank": "3",
        "upright": {
          "keywords": [
            "\u6210\u957F",
            "\u534F\u4F5C",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u5F00\u59CB\u770B\u5230\u521D\u6B65\u6210\u679C\uFF0C\u9002\u5408\u501F\u52A9\u534F\u4F5C\u5F80\u524D\u63A8\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5206\u6563",
            "\u914D\u5408\u4E0D\u7545",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u65B9\u5411\u591A\u4F46\u529B\u91CF\u6563\uFF0C\u5148\u6536\u62E2\u4E00\u4E2A\u91CD\u70B9\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-4",
        "name": "\u6743\u6756\u56DB",
        "en": "Four of Wands",
        "suit": "wands",
        "rank": "4",
        "upright": {
          "keywords": [
            "\u7A33\u5B9A",
            "\u7ED3\u6784",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u7ED3\u6784\u9010\u6E10\u7A33\u5B9A\uFF0C\u9002\u5408\u5B88\u4F4F\u8282\u594F\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u50F5\u5316",
            "\u505C\u6EDE",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u7A33\u5B9A\u53D8\u6210\u4E86\u505C\u6EDE\uFF0C\u9700\u8981\u5C0F\u5E45\u677E\u52A8\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-5",
        "name": "\u6743\u6756\u4E94",
        "en": "Five of Wands",
        "suit": "wands",
        "rank": "5",
        "upright": {
          "keywords": [
            "\u51B2\u7A81",
            "\u53D8\u5316",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u51FA\u73B0\u6469\u64E6\uFF0C\u6B63\u597D\u66B4\u9732\u9700\u8981\u8C03\u6574\u7684\u5730\u65B9\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56DE\u907F",
            "\u5185\u8017",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u51B2\u7A81\u88AB\u538B\u4E0B\u53BB\u4E86\uFF0C\u4F46\u95EE\u9898\u8FD8\u5728\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-6",
        "name": "\u6743\u6756\u516D",
        "en": "Six of Wands",
        "suit": "wands",
        "rank": "6",
        "upright": {
          "keywords": [
            "\u548C\u8C10",
            "\u7ED9\u4E88",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u5173\u7CFB\u6216\u8282\u594F\u6709\u4FEE\u590D\u7A7A\u95F4\uFF0C\u5148\u505A\u4E00\u6B21\u5766\u8BDA\u6C9F\u901A\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u8861",
            "\u65E7\u8D26",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u4ED8\u51FA\u548C\u56DE\u62A5\u4E0D\u5BF9\u7B49\uFF0C\u5148\u628A\u81EA\u5DF1\u7684\u8FB9\u754C\u8BF4\u6E05\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-7",
        "name": "\u6743\u6756\u4E03",
        "en": "Seven of Wands",
        "suit": "wands",
        "rank": "7",
        "upright": {
          "keywords": [
            "\u8BC4\u4F30",
            "\u7B49\u5F85",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u5148\u8BC4\u4F30\u518D\u884C\u52A8\uFF0C\u7B49\u5F85\u4E5F\u662F\u7B56\u7565\u7684\u4E00\u90E8\u5206\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u62D6\u5EF6",
            "\u6000\u7591",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u8BC4\u4F30\u53D8\u6210\u4E86\u62D6\u5EF6\uFF0C\u7ED9\u81EA\u5DF1\u8BBE\u4E00\u4E2A\u622A\u6B62\u70B9\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-8",
        "name": "\u6743\u6756\u516B",
        "en": "Eight of Wands",
        "suit": "wands",
        "rank": "8",
        "upright": {
          "keywords": [
            "\u63A8\u8FDB",
            "\u719F\u7EC3",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u8FDB\u5165\u53EF\u63A8\u8FDB\u7684\u8282\u594F\uFF0C\u9760\u6301\u7EED\u52A8\u4F5C\u79EF\u7D2F\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5361\u4F4F",
            "\u91CD\u590D",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u52A8\u4F5C\u91CD\u590D\u5374\u6CA1\u6709\u8FDB\u5C55\uFF0C\u5148\u6362\u4E00\u4E2A\u65B9\u6CD5\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-9",
        "name": "\u6743\u6756\u4E5D",
        "en": "Nine of Wands",
        "suit": "wands",
        "rank": "9",
        "upright": {
          "keywords": [
            "\u63A5\u8FD1\u5B8C\u6210",
            "\u575A\u6301",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u5DF2\u7ECF\u63A5\u8FD1\u9636\u6BB5\u7EC8\u70B9\uFF0C\u6536\u597D\u6700\u540E\u4E00\u6BB5\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u75B2\u60EB",
            "\u7126\u8651",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u8D8A\u63A5\u8FD1\u7EC8\u70B9\u8D8A\u5BB9\u6613\u7126\u8651\uFF0C\u5148\u964D\u4F4E\u6D88\u8017\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-10",
        "name": "\u6743\u6756\u5341",
        "en": "Ten of Wands",
        "suit": "wands",
        "rank": "10",
        "upright": {
          "keywords": [
            "\u5B8C\u6210",
            "\u6574\u5408",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u4E00\u4E2A\u5468\u671F\u8D70\u5230\u5B8C\u6574\uFF0C\u9002\u5408\u6574\u5408\u7ECF\u9A8C\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u8F7D",
            "\u6536\u5C3E",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u627F\u62C5\u8FC7\u591A\uFF0C\u5148\u5378\u6389\u4E0D\u5FC5\u8981\u7684\u90E8\u5206\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-page",
        "name": "\u6743\u6756\u4F8D\u4ECE",
        "en": "Page of Wands",
        "suit": "wands",
        "rank": "page",
        "upright": {
          "keywords": [
            "\u5B66\u4E60",
            "\u6D88\u606F",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u4EE5\u5B66\u4E60\u8005\u59FF\u6001\u5148\u8BD5\u4E00\u5C0F\u6B65\uFF0C\u8FB9\u505A\u8FB9\u4FEE\u6B63\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u4E0D\u6210\u719F",
            "\u5206\u5FC3",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u60F3\u6CD5\u5F88\u591A\u4F46\u7ECF\u9A8C\u4E0D\u8DB3\uFF0C\u5148\u8865\u57FA\u672C\u529F\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-knight",
        "name": "\u6743\u6756\u9A91\u58EB",
        "en": "Knight of Wands",
        "suit": "wands",
        "rank": "knight",
        "upright": {
          "keywords": [
            "\u884C\u52A8",
            "\u8FFD\u6C42",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u9002\u5408\u4E3B\u52A8\u51FA\u51FB\uFF0C\u4F46\u5148\u786E\u8BA4\u65B9\u5411\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51B2\u52A8",
            "\u53CD\u590D",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u884C\u52A8\u529B\u591F\uFF0C\u65B9\u5411\u548C\u8282\u594F\u8FD8\u8981\u518D\u6821\u51C6\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-queen",
        "name": "\u6743\u6756\u738B\u540E",
        "en": "Queen of Wands",
        "suit": "wands",
        "rank": "queen",
        "upright": {
          "keywords": [
            "\u6ECB\u517B",
            "\u6D1E\u5BDF",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u7528\u7A33\u5B9A\u548C\u6D1E\u5BDF\u627F\u63A5\u4E8B\u60C5\uFF0C\u5148\u7167\u987E\u597D\u81EA\u5DF1\u7684\u8282\u594F\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u5EA6\u7167\u987E",
            "\u60C5\u7EEA\u5316",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u7167\u987E\u522B\u4EBA\u4E4B\u524D\uFF0C\u5148\u786E\u8BA4\u81EA\u5DF1\u7684\u80FD\u91CF\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "wands-king",
        "name": "\u6743\u6756\u56FD\u738B",
        "en": "King of Wands",
        "suit": "wands",
        "rank": "king",
        "upright": {
          "keywords": [
            "\u638C\u63A7",
            "\u8D23\u4EFB",
            "\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8"
          ],
          "text": "\u627F\u62C5\u4E3B\u5BFC\u8D23\u4EFB\uFF0C\u7528\u6E05\u6670\u89C4\u5219\u63A8\u8FDB\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u628A\u70ED\u60C5\u8F6C\u6210\u5177\u4F53\u884C\u52A8\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56FA\u6267",
            "\u63A7\u5236",
            "\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B"
          ],
          "text": "\u63A7\u5236\u6B32\u8FC7\u5F3A\u4F1A\u8BA9\u5408\u4F5C\u53D8\u7A84\uFF0C\u9002\u5F53\u653E\u6743\u3002\u5728\u884C\u52A8\u4E0E\u70ED\u60C5\u4E0A\uFF0C\u884C\u52A8\u88AB\u62D6\u5EF6\u6216\u7528\u529B\u8FC7\u731B\u3002"
        }
      },
      {
        "id": "cups-ace",
        "name": "\u5723\u676F\u4E00",
        "en": "Ace of Cups",
        "suit": "cups",
        "rank": "ace",
        "upright": {
          "keywords": [
            "\u5F00\u59CB",
            "\u673A\u4F1A",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u4E00\u4E2A\u65B9\u5411\u521A\u521A\u6253\u5F00\uFF0C\u5148\u8FC8\u51FA\u6700\u5C0F\u7684\u4E00\u6B65\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51C6\u5907\u4E0D\u8DB3",
            "\u9519\u8FC7",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u673A\u4F1A\u8FD8\u5728\uFF0C\u4F46\u51C6\u5907\u548C\u843D\u5730\u8FD8\u4E0D\u591F\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-2",
        "name": "\u5723\u676F\u4E8C",
        "en": "Two of Cups",
        "suit": "cups",
        "rank": "2",
        "upright": {
          "keywords": [
            "\u5E73\u8861",
            "\u9009\u62E9",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u4E24\u80A1\u529B\u91CF\u9700\u8981\u534F\u8C03\uFF0C\u5148\u770B\u6E05\u53D6\u820D\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6447\u6446",
            "\u5931\u8861",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u9009\u62E9\u8FDF\u8FDF\u4E0D\u843D\u5730\uFF0C\u5BB9\u6613\u6D88\u8017\u5728\u53CD\u590D\u6BD4\u8F83\u91CC\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-3",
        "name": "\u5723\u676F\u4E09",
        "en": "Three of Cups",
        "suit": "cups",
        "rank": "3",
        "upright": {
          "keywords": [
            "\u6210\u957F",
            "\u534F\u4F5C",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u5F00\u59CB\u770B\u5230\u521D\u6B65\u6210\u679C\uFF0C\u9002\u5408\u501F\u52A9\u534F\u4F5C\u5F80\u524D\u63A8\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5206\u6563",
            "\u914D\u5408\u4E0D\u7545",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u65B9\u5411\u591A\u4F46\u529B\u91CF\u6563\uFF0C\u5148\u6536\u62E2\u4E00\u4E2A\u91CD\u70B9\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-4",
        "name": "\u5723\u676F\u56DB",
        "en": "Four of Cups",
        "suit": "cups",
        "rank": "4",
        "upright": {
          "keywords": [
            "\u7A33\u5B9A",
            "\u7ED3\u6784",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u7ED3\u6784\u9010\u6E10\u7A33\u5B9A\uFF0C\u9002\u5408\u5B88\u4F4F\u8282\u594F\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u50F5\u5316",
            "\u505C\u6EDE",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u7A33\u5B9A\u53D8\u6210\u4E86\u505C\u6EDE\uFF0C\u9700\u8981\u5C0F\u5E45\u677E\u52A8\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-5",
        "name": "\u5723\u676F\u4E94",
        "en": "Five of Cups",
        "suit": "cups",
        "rank": "5",
        "upright": {
          "keywords": [
            "\u51B2\u7A81",
            "\u53D8\u5316",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u51FA\u73B0\u6469\u64E6\uFF0C\u6B63\u597D\u66B4\u9732\u9700\u8981\u8C03\u6574\u7684\u5730\u65B9\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56DE\u907F",
            "\u5185\u8017",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u51B2\u7A81\u88AB\u538B\u4E0B\u53BB\u4E86\uFF0C\u4F46\u95EE\u9898\u8FD8\u5728\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-6",
        "name": "\u5723\u676F\u516D",
        "en": "Six of Cups",
        "suit": "cups",
        "rank": "6",
        "upright": {
          "keywords": [
            "\u548C\u8C10",
            "\u7ED9\u4E88",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u5173\u7CFB\u6216\u8282\u594F\u6709\u4FEE\u590D\u7A7A\u95F4\uFF0C\u5148\u505A\u4E00\u6B21\u5766\u8BDA\u6C9F\u901A\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u8861",
            "\u65E7\u8D26",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u4ED8\u51FA\u548C\u56DE\u62A5\u4E0D\u5BF9\u7B49\uFF0C\u5148\u628A\u81EA\u5DF1\u7684\u8FB9\u754C\u8BF4\u6E05\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-7",
        "name": "\u5723\u676F\u4E03",
        "en": "Seven of Cups",
        "suit": "cups",
        "rank": "7",
        "upright": {
          "keywords": [
            "\u8BC4\u4F30",
            "\u7B49\u5F85",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u5148\u8BC4\u4F30\u518D\u884C\u52A8\uFF0C\u7B49\u5F85\u4E5F\u662F\u7B56\u7565\u7684\u4E00\u90E8\u5206\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u62D6\u5EF6",
            "\u6000\u7591",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u8BC4\u4F30\u53D8\u6210\u4E86\u62D6\u5EF6\uFF0C\u7ED9\u81EA\u5DF1\u8BBE\u4E00\u4E2A\u622A\u6B62\u70B9\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-8",
        "name": "\u5723\u676F\u516B",
        "en": "Eight of Cups",
        "suit": "cups",
        "rank": "8",
        "upright": {
          "keywords": [
            "\u63A8\u8FDB",
            "\u719F\u7EC3",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u8FDB\u5165\u53EF\u63A8\u8FDB\u7684\u8282\u594F\uFF0C\u9760\u6301\u7EED\u52A8\u4F5C\u79EF\u7D2F\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5361\u4F4F",
            "\u91CD\u590D",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u52A8\u4F5C\u91CD\u590D\u5374\u6CA1\u6709\u8FDB\u5C55\uFF0C\u5148\u6362\u4E00\u4E2A\u65B9\u6CD5\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-9",
        "name": "\u5723\u676F\u4E5D",
        "en": "Nine of Cups",
        "suit": "cups",
        "rank": "9",
        "upright": {
          "keywords": [
            "\u63A5\u8FD1\u5B8C\u6210",
            "\u575A\u6301",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u5DF2\u7ECF\u63A5\u8FD1\u9636\u6BB5\u7EC8\u70B9\uFF0C\u6536\u597D\u6700\u540E\u4E00\u6BB5\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u75B2\u60EB",
            "\u7126\u8651",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u8D8A\u63A5\u8FD1\u7EC8\u70B9\u8D8A\u5BB9\u6613\u7126\u8651\uFF0C\u5148\u964D\u4F4E\u6D88\u8017\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-10",
        "name": "\u5723\u676F\u5341",
        "en": "Ten of Cups",
        "suit": "cups",
        "rank": "10",
        "upright": {
          "keywords": [
            "\u5B8C\u6210",
            "\u6574\u5408",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u4E00\u4E2A\u5468\u671F\u8D70\u5230\u5B8C\u6574\uFF0C\u9002\u5408\u6574\u5408\u7ECF\u9A8C\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u8F7D",
            "\u6536\u5C3E",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u627F\u62C5\u8FC7\u591A\uFF0C\u5148\u5378\u6389\u4E0D\u5FC5\u8981\u7684\u90E8\u5206\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-page",
        "name": "\u5723\u676F\u4F8D\u4ECE",
        "en": "Page of Cups",
        "suit": "cups",
        "rank": "page",
        "upright": {
          "keywords": [
            "\u5B66\u4E60",
            "\u6D88\u606F",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u4EE5\u5B66\u4E60\u8005\u59FF\u6001\u5148\u8BD5\u4E00\u5C0F\u6B65\uFF0C\u8FB9\u505A\u8FB9\u4FEE\u6B63\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u4E0D\u6210\u719F",
            "\u5206\u5FC3",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u60F3\u6CD5\u5F88\u591A\u4F46\u7ECF\u9A8C\u4E0D\u8DB3\uFF0C\u5148\u8865\u57FA\u672C\u529F\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-knight",
        "name": "\u5723\u676F\u9A91\u58EB",
        "en": "Knight of Cups",
        "suit": "cups",
        "rank": "knight",
        "upright": {
          "keywords": [
            "\u884C\u52A8",
            "\u8FFD\u6C42",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u9002\u5408\u4E3B\u52A8\u51FA\u51FB\uFF0C\u4F46\u5148\u786E\u8BA4\u65B9\u5411\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51B2\u52A8",
            "\u53CD\u590D",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u884C\u52A8\u529B\u591F\uFF0C\u65B9\u5411\u548C\u8282\u594F\u8FD8\u8981\u518D\u6821\u51C6\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-queen",
        "name": "\u5723\u676F\u738B\u540E",
        "en": "Queen of Cups",
        "suit": "cups",
        "rank": "queen",
        "upright": {
          "keywords": [
            "\u6ECB\u517B",
            "\u6D1E\u5BDF",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u7528\u7A33\u5B9A\u548C\u6D1E\u5BDF\u627F\u63A5\u4E8B\u60C5\uFF0C\u5148\u7167\u987E\u597D\u81EA\u5DF1\u7684\u8282\u594F\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u5EA6\u7167\u987E",
            "\u60C5\u7EEA\u5316",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u7167\u987E\u522B\u4EBA\u4E4B\u524D\uFF0C\u5148\u786E\u8BA4\u81EA\u5DF1\u7684\u80FD\u91CF\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "cups-king",
        "name": "\u5723\u676F\u56FD\u738B",
        "en": "King of Cups",
        "suit": "cups",
        "rank": "king",
        "upright": {
          "keywords": [
            "\u638C\u63A7",
            "\u8D23\u4EFB",
            "\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7"
          ],
          "text": "\u627F\u62C5\u4E3B\u5BFC\u8D23\u4EFB\uFF0C\u7528\u6E05\u6670\u89C4\u5219\u63A8\u8FDB\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u5148\u7167\u987E\u771F\u5B9E\u611F\u53D7\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56FA\u6267",
            "\u63A7\u5236",
            "\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165"
          ],
          "text": "\u63A7\u5236\u6B32\u8FC7\u5F3A\u4F1A\u8BA9\u5408\u4F5C\u53D8\u7A84\uFF0C\u9002\u5F53\u653E\u6743\u3002\u5728\u60C5\u611F\u4E0E\u5173\u7CFB\u4E0A\uFF0C\u60C5\u7EEA\u88AB\u538B\u4F4F\u6216\u8FC7\u5EA6\u5377\u5165\u3002"
        }
      },
      {
        "id": "swords-ace",
        "name": "\u5B9D\u5251\u4E00",
        "en": "Ace of Swords",
        "suit": "swords",
        "rank": "ace",
        "upright": {
          "keywords": [
            "\u5F00\u59CB",
            "\u673A\u4F1A",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u4E00\u4E2A\u65B9\u5411\u521A\u521A\u6253\u5F00\uFF0C\u5148\u8FC8\u51FA\u6700\u5C0F\u7684\u4E00\u6B65\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51C6\u5907\u4E0D\u8DB3",
            "\u9519\u8FC7",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u673A\u4F1A\u8FD8\u5728\uFF0C\u4F46\u51C6\u5907\u548C\u843D\u5730\u8FD8\u4E0D\u591F\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-2",
        "name": "\u5B9D\u5251\u4E8C",
        "en": "Two of Swords",
        "suit": "swords",
        "rank": "2",
        "upright": {
          "keywords": [
            "\u5E73\u8861",
            "\u9009\u62E9",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u4E24\u80A1\u529B\u91CF\u9700\u8981\u534F\u8C03\uFF0C\u5148\u770B\u6E05\u53D6\u820D\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6447\u6446",
            "\u5931\u8861",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u9009\u62E9\u8FDF\u8FDF\u4E0D\u843D\u5730\uFF0C\u5BB9\u6613\u6D88\u8017\u5728\u53CD\u590D\u6BD4\u8F83\u91CC\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-3",
        "name": "\u5B9D\u5251\u4E09",
        "en": "Three of Swords",
        "suit": "swords",
        "rank": "3",
        "upright": {
          "keywords": [
            "\u6210\u957F",
            "\u534F\u4F5C",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u5F00\u59CB\u770B\u5230\u521D\u6B65\u6210\u679C\uFF0C\u9002\u5408\u501F\u52A9\u534F\u4F5C\u5F80\u524D\u63A8\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5206\u6563",
            "\u914D\u5408\u4E0D\u7545",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u65B9\u5411\u591A\u4F46\u529B\u91CF\u6563\uFF0C\u5148\u6536\u62E2\u4E00\u4E2A\u91CD\u70B9\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-4",
        "name": "\u5B9D\u5251\u56DB",
        "en": "Four of Swords",
        "suit": "swords",
        "rank": "4",
        "upright": {
          "keywords": [
            "\u7A33\u5B9A",
            "\u7ED3\u6784",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u7ED3\u6784\u9010\u6E10\u7A33\u5B9A\uFF0C\u9002\u5408\u5B88\u4F4F\u8282\u594F\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u50F5\u5316",
            "\u505C\u6EDE",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u7A33\u5B9A\u53D8\u6210\u4E86\u505C\u6EDE\uFF0C\u9700\u8981\u5C0F\u5E45\u677E\u52A8\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-5",
        "name": "\u5B9D\u5251\u4E94",
        "en": "Five of Swords",
        "suit": "swords",
        "rank": "5",
        "upright": {
          "keywords": [
            "\u51B2\u7A81",
            "\u53D8\u5316",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u51FA\u73B0\u6469\u64E6\uFF0C\u6B63\u597D\u66B4\u9732\u9700\u8981\u8C03\u6574\u7684\u5730\u65B9\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56DE\u907F",
            "\u5185\u8017",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u51B2\u7A81\u88AB\u538B\u4E0B\u53BB\u4E86\uFF0C\u4F46\u95EE\u9898\u8FD8\u5728\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-6",
        "name": "\u5B9D\u5251\u516D",
        "en": "Six of Swords",
        "suit": "swords",
        "rank": "6",
        "upright": {
          "keywords": [
            "\u548C\u8C10",
            "\u7ED9\u4E88",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u5173\u7CFB\u6216\u8282\u594F\u6709\u4FEE\u590D\u7A7A\u95F4\uFF0C\u5148\u505A\u4E00\u6B21\u5766\u8BDA\u6C9F\u901A\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u8861",
            "\u65E7\u8D26",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u4ED8\u51FA\u548C\u56DE\u62A5\u4E0D\u5BF9\u7B49\uFF0C\u5148\u628A\u81EA\u5DF1\u7684\u8FB9\u754C\u8BF4\u6E05\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-7",
        "name": "\u5B9D\u5251\u4E03",
        "en": "Seven of Swords",
        "suit": "swords",
        "rank": "7",
        "upright": {
          "keywords": [
            "\u8BC4\u4F30",
            "\u7B49\u5F85",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u5148\u8BC4\u4F30\u518D\u884C\u52A8\uFF0C\u7B49\u5F85\u4E5F\u662F\u7B56\u7565\u7684\u4E00\u90E8\u5206\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u62D6\u5EF6",
            "\u6000\u7591",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u8BC4\u4F30\u53D8\u6210\u4E86\u62D6\u5EF6\uFF0C\u7ED9\u81EA\u5DF1\u8BBE\u4E00\u4E2A\u622A\u6B62\u70B9\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-8",
        "name": "\u5B9D\u5251\u516B",
        "en": "Eight of Swords",
        "suit": "swords",
        "rank": "8",
        "upright": {
          "keywords": [
            "\u63A8\u8FDB",
            "\u719F\u7EC3",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u8FDB\u5165\u53EF\u63A8\u8FDB\u7684\u8282\u594F\uFF0C\u9760\u6301\u7EED\u52A8\u4F5C\u79EF\u7D2F\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5361\u4F4F",
            "\u91CD\u590D",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u52A8\u4F5C\u91CD\u590D\u5374\u6CA1\u6709\u8FDB\u5C55\uFF0C\u5148\u6362\u4E00\u4E2A\u65B9\u6CD5\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-9",
        "name": "\u5B9D\u5251\u4E5D",
        "en": "Nine of Swords",
        "suit": "swords",
        "rank": "9",
        "upright": {
          "keywords": [
            "\u63A5\u8FD1\u5B8C\u6210",
            "\u575A\u6301",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u5DF2\u7ECF\u63A5\u8FD1\u9636\u6BB5\u7EC8\u70B9\uFF0C\u6536\u597D\u6700\u540E\u4E00\u6BB5\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u75B2\u60EB",
            "\u7126\u8651",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u8D8A\u63A5\u8FD1\u7EC8\u70B9\u8D8A\u5BB9\u6613\u7126\u8651\uFF0C\u5148\u964D\u4F4E\u6D88\u8017\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-10",
        "name": "\u5B9D\u5251\u5341",
        "en": "Ten of Swords",
        "suit": "swords",
        "rank": "10",
        "upright": {
          "keywords": [
            "\u5B8C\u6210",
            "\u6574\u5408",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u4E00\u4E2A\u5468\u671F\u8D70\u5230\u5B8C\u6574\uFF0C\u9002\u5408\u6574\u5408\u7ECF\u9A8C\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u8F7D",
            "\u6536\u5C3E",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u627F\u62C5\u8FC7\u591A\uFF0C\u5148\u5378\u6389\u4E0D\u5FC5\u8981\u7684\u90E8\u5206\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-page",
        "name": "\u5B9D\u5251\u4F8D\u4ECE",
        "en": "Page of Swords",
        "suit": "swords",
        "rank": "page",
        "upright": {
          "keywords": [
            "\u5B66\u4E60",
            "\u6D88\u606F",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u4EE5\u5B66\u4E60\u8005\u59FF\u6001\u5148\u8BD5\u4E00\u5C0F\u6B65\uFF0C\u8FB9\u505A\u8FB9\u4FEE\u6B63\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u4E0D\u6210\u719F",
            "\u5206\u5FC3",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u60F3\u6CD5\u5F88\u591A\u4F46\u7ECF\u9A8C\u4E0D\u8DB3\uFF0C\u5148\u8865\u57FA\u672C\u529F\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-knight",
        "name": "\u5B9D\u5251\u9A91\u58EB",
        "en": "Knight of Swords",
        "suit": "swords",
        "rank": "knight",
        "upright": {
          "keywords": [
            "\u884C\u52A8",
            "\u8FFD\u6C42",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u9002\u5408\u4E3B\u52A8\u51FA\u51FB\uFF0C\u4F46\u5148\u786E\u8BA4\u65B9\u5411\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51B2\u52A8",
            "\u53CD\u590D",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u884C\u52A8\u529B\u591F\uFF0C\u65B9\u5411\u548C\u8282\u594F\u8FD8\u8981\u518D\u6821\u51C6\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-queen",
        "name": "\u5B9D\u5251\u738B\u540E",
        "en": "Queen of Swords",
        "suit": "swords",
        "rank": "queen",
        "upright": {
          "keywords": [
            "\u6ECB\u517B",
            "\u6D1E\u5BDF",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u7528\u7A33\u5B9A\u548C\u6D1E\u5BDF\u627F\u63A5\u4E8B\u60C5\uFF0C\u5148\u7167\u987E\u597D\u81EA\u5DF1\u7684\u8282\u594F\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u5EA6\u7167\u987E",
            "\u60C5\u7EEA\u5316",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u7167\u987E\u522B\u4EBA\u4E4B\u524D\uFF0C\u5148\u786E\u8BA4\u81EA\u5DF1\u7684\u80FD\u91CF\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "swords-king",
        "name": "\u5B9D\u5251\u56FD\u738B",
        "en": "King of Swords",
        "suit": "swords",
        "rank": "king",
        "upright": {
          "keywords": [
            "\u638C\u63A7",
            "\u8D23\u4EFB",
            "\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A"
          ],
          "text": "\u627F\u62C5\u4E3B\u5BFC\u8D23\u4EFB\uFF0C\u7528\u6E05\u6670\u89C4\u5219\u63A8\u8FDB\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u628A\u95EE\u9898\u8BF4\u6E05\u695A\u518D\u51B3\u5B9A\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56FA\u6267",
            "\u63A7\u5236",
            "\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510"
          ],
          "text": "\u63A7\u5236\u6B32\u8FC7\u5F3A\u4F1A\u8BA9\u5408\u4F5C\u53D8\u7A84\uFF0C\u9002\u5F53\u653E\u6743\u3002\u5728\u601D\u8003\u4E0E\u6C9F\u901A\u4E0A\uFF0C\u60F3\u6CD5\u8FC7\u591A\u6216\u8868\u8FBE\u53D8\u5C16\u9510\u3002"
        }
      },
      {
        "id": "pentacles-ace",
        "name": "\u661F\u5E01\u4E00",
        "en": "Ace of Pentacles",
        "suit": "pentacles",
        "rank": "ace",
        "upright": {
          "keywords": [
            "\u5F00\u59CB",
            "\u673A\u4F1A",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u4E00\u4E2A\u65B9\u5411\u521A\u521A\u6253\u5F00\uFF0C\u5148\u8FC8\u51FA\u6700\u5C0F\u7684\u4E00\u6B65\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51C6\u5907\u4E0D\u8DB3",
            "\u9519\u8FC7",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u673A\u4F1A\u8FD8\u5728\uFF0C\u4F46\u51C6\u5907\u548C\u843D\u5730\u8FD8\u4E0D\u591F\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-2",
        "name": "\u661F\u5E01\u4E8C",
        "en": "Two of Pentacles",
        "suit": "pentacles",
        "rank": "2",
        "upright": {
          "keywords": [
            "\u5E73\u8861",
            "\u9009\u62E9",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u4E24\u80A1\u529B\u91CF\u9700\u8981\u534F\u8C03\uFF0C\u5148\u770B\u6E05\u53D6\u820D\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u6447\u6446",
            "\u5931\u8861",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u9009\u62E9\u8FDF\u8FDF\u4E0D\u843D\u5730\uFF0C\u5BB9\u6613\u6D88\u8017\u5728\u53CD\u590D\u6BD4\u8F83\u91CC\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-3",
        "name": "\u661F\u5E01\u4E09",
        "en": "Three of Pentacles",
        "suit": "pentacles",
        "rank": "3",
        "upright": {
          "keywords": [
            "\u6210\u957F",
            "\u534F\u4F5C",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u5F00\u59CB\u770B\u5230\u521D\u6B65\u6210\u679C\uFF0C\u9002\u5408\u501F\u52A9\u534F\u4F5C\u5F80\u524D\u63A8\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5206\u6563",
            "\u914D\u5408\u4E0D\u7545",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u65B9\u5411\u591A\u4F46\u529B\u91CF\u6563\uFF0C\u5148\u6536\u62E2\u4E00\u4E2A\u91CD\u70B9\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-4",
        "name": "\u661F\u5E01\u56DB",
        "en": "Four of Pentacles",
        "suit": "pentacles",
        "rank": "4",
        "upright": {
          "keywords": [
            "\u7A33\u5B9A",
            "\u7ED3\u6784",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u7ED3\u6784\u9010\u6E10\u7A33\u5B9A\uFF0C\u9002\u5408\u5B88\u4F4F\u8282\u594F\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u50F5\u5316",
            "\u505C\u6EDE",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u7A33\u5B9A\u53D8\u6210\u4E86\u505C\u6EDE\uFF0C\u9700\u8981\u5C0F\u5E45\u677E\u52A8\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-5",
        "name": "\u661F\u5E01\u4E94",
        "en": "Five of Pentacles",
        "suit": "pentacles",
        "rank": "5",
        "upright": {
          "keywords": [
            "\u51B2\u7A81",
            "\u53D8\u5316",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u51FA\u73B0\u6469\u64E6\uFF0C\u6B63\u597D\u66B4\u9732\u9700\u8981\u8C03\u6574\u7684\u5730\u65B9\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56DE\u907F",
            "\u5185\u8017",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u51B2\u7A81\u88AB\u538B\u4E0B\u53BB\u4E86\uFF0C\u4F46\u95EE\u9898\u8FD8\u5728\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-6",
        "name": "\u661F\u5E01\u516D",
        "en": "Six of Pentacles",
        "suit": "pentacles",
        "rank": "6",
        "upright": {
          "keywords": [
            "\u548C\u8C10",
            "\u7ED9\u4E88",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u5173\u7CFB\u6216\u8282\u594F\u6709\u4FEE\u590D\u7A7A\u95F4\uFF0C\u5148\u505A\u4E00\u6B21\u5766\u8BDA\u6C9F\u901A\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5931\u8861",
            "\u65E7\u8D26",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u4ED8\u51FA\u548C\u56DE\u62A5\u4E0D\u5BF9\u7B49\uFF0C\u5148\u628A\u81EA\u5DF1\u7684\u8FB9\u754C\u8BF4\u6E05\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-7",
        "name": "\u661F\u5E01\u4E03",
        "en": "Seven of Pentacles",
        "suit": "pentacles",
        "rank": "7",
        "upright": {
          "keywords": [
            "\u8BC4\u4F30",
            "\u7B49\u5F85",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u5148\u8BC4\u4F30\u518D\u884C\u52A8\uFF0C\u7B49\u5F85\u4E5F\u662F\u7B56\u7565\u7684\u4E00\u90E8\u5206\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u62D6\u5EF6",
            "\u6000\u7591",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u8BC4\u4F30\u53D8\u6210\u4E86\u62D6\u5EF6\uFF0C\u7ED9\u81EA\u5DF1\u8BBE\u4E00\u4E2A\u622A\u6B62\u70B9\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-8",
        "name": "\u661F\u5E01\u516B",
        "en": "Eight of Pentacles",
        "suit": "pentacles",
        "rank": "8",
        "upright": {
          "keywords": [
            "\u63A8\u8FDB",
            "\u719F\u7EC3",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u8FDB\u5165\u53EF\u63A8\u8FDB\u7684\u8282\u594F\uFF0C\u9760\u6301\u7EED\u52A8\u4F5C\u79EF\u7D2F\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u5361\u4F4F",
            "\u91CD\u590D",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u52A8\u4F5C\u91CD\u590D\u5374\u6CA1\u6709\u8FDB\u5C55\uFF0C\u5148\u6362\u4E00\u4E2A\u65B9\u6CD5\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-9",
        "name": "\u661F\u5E01\u4E5D",
        "en": "Nine of Pentacles",
        "suit": "pentacles",
        "rank": "9",
        "upright": {
          "keywords": [
            "\u63A5\u8FD1\u5B8C\u6210",
            "\u575A\u6301",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u5DF2\u7ECF\u63A5\u8FD1\u9636\u6BB5\u7EC8\u70B9\uFF0C\u6536\u597D\u6700\u540E\u4E00\u6BB5\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u75B2\u60EB",
            "\u7126\u8651",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u8D8A\u63A5\u8FD1\u7EC8\u70B9\u8D8A\u5BB9\u6613\u7126\u8651\uFF0C\u5148\u964D\u4F4E\u6D88\u8017\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-10",
        "name": "\u661F\u5E01\u5341",
        "en": "Ten of Pentacles",
        "suit": "pentacles",
        "rank": "10",
        "upright": {
          "keywords": [
            "\u5B8C\u6210",
            "\u6574\u5408",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u4E00\u4E2A\u5468\u671F\u8D70\u5230\u5B8C\u6574\uFF0C\u9002\u5408\u6574\u5408\u7ECF\u9A8C\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u8F7D",
            "\u6536\u5C3E",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u627F\u62C5\u8FC7\u591A\uFF0C\u5148\u5378\u6389\u4E0D\u5FC5\u8981\u7684\u90E8\u5206\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-page",
        "name": "\u661F\u5E01\u4F8D\u4ECE",
        "en": "Page of Pentacles",
        "suit": "pentacles",
        "rank": "page",
        "upright": {
          "keywords": [
            "\u5B66\u4E60",
            "\u6D88\u606F",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u4EE5\u5B66\u4E60\u8005\u59FF\u6001\u5148\u8BD5\u4E00\u5C0F\u6B65\uFF0C\u8FB9\u505A\u8FB9\u4FEE\u6B63\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u4E0D\u6210\u719F",
            "\u5206\u5FC3",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u60F3\u6CD5\u5F88\u591A\u4F46\u7ECF\u9A8C\u4E0D\u8DB3\uFF0C\u5148\u8865\u57FA\u672C\u529F\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-knight",
        "name": "\u661F\u5E01\u9A91\u58EB",
        "en": "Knight of Pentacles",
        "suit": "pentacles",
        "rank": "knight",
        "upright": {
          "keywords": [
            "\u884C\u52A8",
            "\u8FFD\u6C42",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u9002\u5408\u4E3B\u52A8\u51FA\u51FB\uFF0C\u4F46\u5148\u786E\u8BA4\u65B9\u5411\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u51B2\u52A8",
            "\u53CD\u590D",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u884C\u52A8\u529B\u591F\uFF0C\u65B9\u5411\u548C\u8282\u594F\u8FD8\u8981\u518D\u6821\u51C6\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-queen",
        "name": "\u661F\u5E01\u738B\u540E",
        "en": "Queen of Pentacles",
        "suit": "pentacles",
        "rank": "queen",
        "upright": {
          "keywords": [
            "\u6ECB\u517B",
            "\u6D1E\u5BDF",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u7528\u7A33\u5B9A\u548C\u6D1E\u5BDF\u627F\u63A5\u4E8B\u60C5\uFF0C\u5148\u7167\u987E\u597D\u81EA\u5DF1\u7684\u8282\u594F\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u8FC7\u5EA6\u7167\u987E",
            "\u60C5\u7EEA\u5316",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u7167\u987E\u522B\u4EBA\u4E4B\u524D\uFF0C\u5148\u786E\u8BA4\u81EA\u5DF1\u7684\u80FD\u91CF\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      },
      {
        "id": "pentacles-king",
        "name": "\u661F\u5E01\u56FD\u738B",
        "en": "King of Pentacles",
        "suit": "pentacles",
        "rank": "king",
        "upright": {
          "keywords": [
            "\u638C\u63A7",
            "\u8D23\u4EFB",
            "\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65"
          ],
          "text": "\u627F\u62C5\u4E3B\u5BFC\u8D23\u4EFB\uFF0C\u7528\u6E05\u6670\u89C4\u5219\u63A8\u8FDB\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u628A\u8BA1\u5212\u843D\u5230\u53EF\u4EA4\u4ED8\u7684\u4E00\u6B65\u3002"
        },
        "reversed": {
          "keywords": [
            "\u56FA\u6267",
            "\u63A7\u5236",
            "\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C"
          ],
          "text": "\u63A7\u5236\u6B32\u8FC7\u5F3A\u4F1A\u8BA9\u5408\u4F5C\u53D8\u7A84\uFF0C\u9002\u5F53\u653E\u6743\u3002\u5728\u8D44\u6E90\u4E0E\u843D\u5730\u4E0A\uFF0C\u53EA\u76EF\u7ED3\u679C\u6216\u5FFD\u7565\u73B0\u5B9E\u6210\u672C\u3002"
        }
      }
    ];
    var BY_ID = {};
    CARDS.forEach(function(card) {
      BY_ID[card.id] = card;
    });
    function byId(id) {
      return BY_ID[id] || null;
    }
    module.exports = {
      CARDS,
      byId
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/western/tarot/draw.js
var require_draw = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/western/tarot/draw.js"(exports, module) {
    var cards = require_cards();
    var POSITIONS = {
      1: ["\u6307\u5F15"],
      3: ["\u8FC7\u53BB", "\u73B0\u5728", "\u672A\u6765"]
    };
    function normalizeSeed(seed) {
      var state = Number(seed);
      if (!isFinite(state)) state = 1;
      return Math.floor(Math.abs(state)) % 4294967296;
    }
    function nextSeed(seed) {
      return (seed * 1664525 + 1013904223) % 4294967296;
    }
    function shuffle(seed) {
      var state = normalizeSeed(seed);
      var deck = cards.CARDS.map(function(card, index) {
        state = nextSeed(state);
        var copy = {};
        Object.keys(card).forEach(function(key) {
          copy[key] = card[key];
        });
        copy.isReversed = state % 100 < 40;
        copy.originalIndex = index;
        return copy;
      });
      for (var i = deck.length - 1; i > 0; i -= 1) {
        state = nextSeed(state);
        var j = state % (i + 1);
        var temp = deck[i];
        deck[i] = deck[j];
        deck[j] = temp;
      }
      return deck;
    }
    function pickIndexOf(deck, pick) {
      if (typeof pick === "number") return pick;
      if (pick && typeof pick.index === "number") return pick.index;
      if (pick && pick.id) {
        for (var i = 0; i < deck.length; i += 1) {
          if (deck[i].id === pick.id) return i;
        }
      }
      return -1;
    }
    function drawSelected(deck, picks) {
      var source = deck && deck.length ? deck : cards.CARDS;
      if (!Array.isArray(picks) || !picks.length) return [];
      var names = POSITIONS[picks.length] || [];
      var result = [];
      picks.forEach(function(pick, order) {
        var index = pickIndexOf(source, pick);
        if (index < 0 || index >= source.length) return;
        var card = source[index];
        var reversed = pick && typeof pick.reversed === "boolean" ? pick.reversed : !!card.isReversed;
        var meaning = reversed ? card.reversed : card.upright;
        result.push({
          id: card.id,
          name: card.name,
          en: card.en,
          suit: card.suit,
          rank: card.rank,
          position: names[order] || "\u7B2C " + (order + 1) + " \u5F20",
          reversed,
          keywords: meaning.keywords.slice(),
          text: meaning.text
        });
      });
      return result;
    }
    module.exports = {
      POSITIONS,
      shuffle,
      drawSelected
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/western/natal.js
var require_natal = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/western/natal.js"(exports, module) {
    var SIGNS = [
      { key: "aries", name: "\u767D\u7F8A\u5EA7", element: "fire" },
      { key: "taurus", name: "\u91D1\u725B\u5EA7", element: "earth" },
      { key: "gemini", name: "\u53CC\u5B50\u5EA7", element: "air" },
      { key: "cancer", name: "\u5DE8\u87F9\u5EA7", element: "water" },
      { key: "leo", name: "\u72EE\u5B50\u5EA7", element: "fire" },
      { key: "virgo", name: "\u5904\u5973\u5EA7", element: "earth" },
      { key: "libra", name: "\u5929\u79E4\u5EA7", element: "air" },
      { key: "scorpio", name: "\u5929\u874E\u5EA7", element: "water" },
      { key: "sagittarius", name: "\u5C04\u624B\u5EA7", element: "fire" },
      { key: "capricorn", name: "\u6469\u7FAF\u5EA7", element: "earth" },
      { key: "aquarius", name: "\u6C34\u74F6\u5EA7", element: "air" },
      { key: "pisces", name: "\u53CC\u9C7C\u5EA7", element: "water" }
    ];
    var ELEMENT_KEYS = ["fire", "earth", "air", "water"];
    var ELEMENT_NAMES = { fire: "\u706B", earth: "\u571F", air: "\u98CE", water: "\u6C34" };
    var RAD = Math.PI / 180;
    function normalize(deg) {
      var d = deg % 360;
      return d < 0 ? d + 360 : d;
    }
    function daysSinceJ2000(year, month, day, hour, minute, tz) {
      var utc = Date.UTC(year, month - 1, day, hour - tz, minute);
      return (utc - Date.UTC(2e3, 0, 1, 12, 0, 0)) / 864e5;
    }
    function sunLongitude(n) {
      var mean = 280.46 + 0.9856474 * n;
      var anomaly = (357.528 + 0.9856003 * n) * RAD;
      return normalize(mean + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly));
    }
    function moonLongitude(n) {
      var mean = 218.316 + 13.176396 * n;
      var anomaly = (134.963 + 13.064993 * n) * RAD;
      var elongation = (297.85 + 12.190749 * n) * RAD;
      var latitude = (93.272 + 13.22935 * n) * RAD;
      var sunAnomaly = (357.528 + 0.9856003 * n) * RAD;
      return normalize(
        mean + 6.289 * Math.sin(anomaly) + 1.274 * Math.sin(2 * elongation - anomaly) + 0.658 * Math.sin(2 * elongation) + 0.214 * Math.sin(2 * anomaly) - 0.186 * Math.sin(sunAnomaly) - 0.114 * Math.sin(2 * latitude)
      );
    }
    function julianDay(year, month, day, hour, minute, tz) {
      return 24405875e-1 + Date.UTC(year, month - 1, day, hour - tz, minute) / 864e5;
    }
    function siderealTime(jd, longitude) {
      var t = (jd - 2451545) / 36525;
      var gmst = 280.46061837 + 360.98564736629 * (jd - 2451545) + 387933e-9 * t * t - t * t * t / 3871e4;
      return normalize(gmst + Number(longitude || 0));
    }
    function ascendantLongitude(jd, lat, lon) {
      var ramc = siderealTime(jd, lon) * RAD;
      var eps = (23.439291 - 0.0130042 * ((jd - 2451545) / 36525)) * RAD;
      var phi = Number(lat || 0) * RAD;
      var asc = Math.atan2(
        Math.cos(ramc),
        -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))
      );
      return normalize(asc / RAD);
    }
    function signOf(longitude) {
      var lon = normalize(longitude);
      var index = Math.floor(lon / 30) % 12;
      var sign = SIGNS[index];
      return {
        key: sign.key,
        name: sign.name,
        element: sign.element,
        longitude: Math.round(lon * 100) / 100,
        degree: Math.round(lon % 30 * 100) / 100
      };
    }
    function isValidDate(year, month, day) {
      if (year < 1900 || year > 2100) return false;
      if (month < 1 || month > 12) return false;
      var d = new Date(Date.UTC(year, month - 1, day));
      return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
    }
    function computeNatal(input) {
      if (!input || typeof input !== "object") return null;
      var year = Number(input.year);
      var month = Number(input.month);
      var day = Number(input.day);
      var hour = Number(input.hour);
      var minute = Number(input.minute);
      var lat = input.lat === void 0 ? 30 : Number(input.lat);
      var lon = input.lon === void 0 ? 120 : Number(input.lon);
      var tz = input.tz === void 0 ? 8 : Number(input.tz);
      if (!isValidDate(year, month, day)) return null;
      if (!isFinite(hour) || hour < 0 || hour > 23 || !isFinite(minute) || minute < 0 || minute > 59) return null;
      if (!isFinite(lat) || lat < -90 || lat > 90 || !isFinite(lon) || lon < -180 || lon > 180) return null;
      if (!isFinite(tz) || tz < -12 || tz > 14) return null;
      var n = daysSinceJ2000(year, month, day, hour, minute, tz);
      var jd = julianDay(year, month, day, hour, minute, tz);
      var sun = signOf(sunLongitude(n));
      var moon = signOf(moonLongitude(n));
      var ascendant = signOf(ascendantLongitude(jd, lat, lon));
      var houses = [];
      for (var i = 0; i < 12; i += 1) {
        houses.push(signOf(ascendant.longitude + i * 30));
      }
      var counts = { fire: 0, earth: 0, air: 0, water: 0 };
      [sun, moon, ascendant].forEach(function(point) {
        if (counts[point.element] !== void 0) counts[point.element] += 1;
      });
      var percents = {};
      ELEMENT_KEYS.forEach(function(key) {
        percents[key] = counts[key] / 3 * 100;
      });
      return {
        sun,
        moon,
        ascendant,
        houses,
        elements: { counts, percents, names: ELEMENT_NAMES },
        note: "\u7B80\u5316\u661F\u76D8\uFF1A\u592A\u9633/\u6708\u4EAE\u9EC4\u7ECF\u4E0E\u4E0A\u5347\u70B9\u7528\u4F4E\u9636\u516C\u5F0F\uFF0C\u5BAB\u4F4D\u7528\u7B49\u5BAB\u5236\uFF1B\u4E0D\u542B\u884C\u661F\u76F8\u4F4D\u3001\u5BAB\u4E3B\u661F\u4E0E\u661F\u5386\u8868\u3002"
      };
    }
    module.exports = {
      SIGNS,
      ELEMENT_KEYS,
      ELEMENT_NAMES,
      computeNatal,
      sunLongitude,
      moonLongitude,
      ascendantLongitude,
      siderealTime,
      signOf
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/bazi/solar-terms-data.js
var require_solar_terms_data = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/bazi/solar-terms-data.js"(exports, module) {
    var DATA = [
      "5nfm0k3z3kgp5xxmo3534m3r5x7n7g652nlf7qmp7o86qpiv8aspdw8zpps77zroiz7mvo0h",
      "5x5ma448rkq867mmxn5cwmdd672nh46f0nv380jphb8gmpsj8kmpnk99iq1y89most7wsoac",
      "673mjz4iql036hjn7g5mpmn46gqnqt6ojo4r89ypqx8pyq258typx79ixqbn8j5p2n86hokb",
      "6gvmu14sjla46ranhe5wdmwy6qdo0l6y7oeg8joq0m8zrqbt93uq6v9stqlb8t1pc98gbotw",
      "6qpn3l52cljo5x3mmy526m2i5w6n64640nk37pjp6d85npho89ppcs8ynpr77ysoi37m1nzp",
      "5wfm9f483kpk66xmwx5c2mcj662ng76dtnu37z7pg98f8prg8j9pmh987q0v88dors7vmo9f",
      "661mj74hrkze6gon6s5lvmmf6fwnq06noo3t893ppw8p3q118t4pw29i2qai8iap1h85loj5",
      "6fzmsu4rml8y6qfng85vimvt6phnzf6x8oda8inpzh8ynqar92qq5w9rqqkf8s0pbg8fbot3",
      "6ppn2s51blit5w1mm3513m1n5v2n5a62vnj77ocp5e84epgk88gpbm8xepq07xmogy7kvnyl",
      "5v9m8a46wkoe65omvo5atmb964unew6cpnst7y7pf08eapq78iapl8977pzm87doqk7umo87",
      "651mhy4grky46fkn5e5kmmkx6ejnoi6m8o2c87lpoi8nlpzr8rmpuu9glq9b8gtp0a844ohz",
      "6ekmrr4qal7w6p2nf65u4mun6o0ny66vpobz8h4py48x8q9c91dq4h9qeqiy8qnp9v8dvorh",
      "6o7n154ztlh75ukmkh4zom005tnn3l61fnhg7mwp3p831pf1875pa78w6poq7weofo7jmnx8",
      "5txm6v45ikmw648mu559bm9q63andd6b1nr97wepdf8cfpoo8gipjs95jpya85topb7t5o6y",
      "63imgn4f5kwp6dvn3y5ixmjh6cwnn16kno0v863pmy8m5py58q8pt99faq7t8fnoyw831ogm",
      "6dgmqb4p1l6b6nondf5slmss6menwa6u4oa58fjpwe8vnq7q8ztq2z9owqhl8p9p8p8cnoqf",
      "6n3n054yplg55tdmja4y9lyo5s1n255zpng07l5p2981apdk85gp8q8ujpn97uuoe97i6nvy",
      "5slm5p449kls630mt1581m8h61xnby69nnpq7v2pbv8b6pn58fbpic94epwv84oonw7s0o5l",
      "62gmfc4e5kvg6cwn2p5hxmi56bqnll6janzb84kplf8kjpwp8onprx9dsq6k8e6oxq81mofh",
      "6c3mp84nrl5b6mhncj5rgmry6lanvf6swo958e8pv88uaq6g8yfq1n9nlqg98nzp7d8bdop3",
      "6lsmys4xeles5s3mhz4x2lxf5qzn0x5yqner7k6p0y80apc984ep7g8thpm07tsod37h6nus",
      "5rlm4i438kkj61xmrq56wm7860snas68hnon7tupau89vpm38dxph792ypvq839oms7qno4j",
      "614meb4cukug6bln1o5gmmh46agnkm6i6nye83lpkj8jppvs8nupqx9cxq5g8d9owj80moe8",
      "6b2mny4mol3z6lcnb45q9mqh6k2ntx6rqo7q8d6pu08tcq5f8xlq0r9mrqfe8n4p6h8agoo5",
      "6ktmxs4wdldr5r0mgw4vxlwa5ppmzs5xdndn7itozx7z0pbb839p6m8sgpl87stoca7g4ntx",
      "5qhm3k420kji60nmqo55mm635zhn9k678nnd7sop9k88vpkx8d4pg792bpuv82qolz7q4o3o",
      "60imdc4c2kta6ann0d5fimfo698nj26gtnwt825pj08i8pud8mfppq9boq4i8c7ovr7zqodl",
      "6a8mnb4lul3a6kenab5p6mpj6itnsv6qco6m8bppss8rvq458w5pzg9lfqe68lwp5d89eon6",
      "6jvmww4vglcv5q1mfw4uulv45ojmyg5w5nc67hkoye7xrp9t821p558r9pju7rpob07f5nsr",
      "5pmm2i418kii5zvmpm54rm4y5ygn8b65ynm07r7p85878pjh8bfpes90npth813oko7oko2g",
      "5z2mc84arksb69gmzh5edmet682ni56fmnvs80vpht8gwpt28l4pob9adq318awoua7yeoc3",
      "68vmlt4kgl1s6j2n8u5nwmo36hlnrf6p5o548ahpr98qkq2m8utpxz9k2qcr8klp40884olt",
      "6ilmvi4u5lbg5opmeh4tilts5n7mx65urnay7g4ox57w7p8i80ep3r8plpif7q1o9m7dinre",
      "5nzm143zlkh45y7mo7532m3i5wtn6w64hnkn7pwp6t861pi48a9pdd8zfps07zuoj57nbo0x",
      "5xsmao49fkqp682mxr5cvmd066inga6e1ntz7zcpg68ffprk8jopmx98wq1o89eosw7wwoap",
      "67emkg4j0l0f6hmn7h5memmq6g0nq06nho3p88tppw8ozq1b8tcpwq9inqbh8j5p2n86kokd",
      "6gymu04shl9x5n1mcx4ruls75lkmvj5t6n997emovh7uvp6y7z8p2d8okph67p2o8d7cinq2",
      "5mvlzo3ydkfk5wwmml51pm1v5ven5962yniz7o9p5684dpgl88npc08xypqu7yjoi47m2nzx",
      "5wjm9m482kpj66lmwj5bcmbq64znf26cinsr7xvpex8e0pq98icpln97pq0h88coru7vxo9p",
      "66fmje4hykz96gen645l1ml76elnoe6m3o2387ipoc8nrpzv8s6pvd9hkqa98i7p1m85tojh",
      "6gbmt84rvl935mbmbz4qylr25kgmub5rwn807d8oua7tfp5s7xtp198n6pg37nqo7c7b9np6",
      "5lrlyx3xdkew5vymlw50om125u9n4a61rnhx7n3p42839pfg87npaw8x2ppr7xooh17l7nyw",
      "5vqm8n47ckom65xmvm5anmar646ndw6bknrg7wrpdj8cupoy8h6pkg96lpzf87boqu7uyo8r",
      "65imii4h4kyg6fmn5e5kbmkj6dtnnq6l6o1c86epng8mipyu8qvpub9gaq988gyp0l84koih",
      "6f3ms74qml835l4mb04ptlq55jfmte5qyn727ccot77sip4m7wvp018m8pev7muo677afno2",
      "5kylxt3wjkdq5v1mkp4zrlzu5tcn3460tngs7m2p2x825peb86ep9p8vppoj7waofv7jvnxr",
      "5ugm7k463knk64omuk59em9q62xncx6acnqk7vmpcp8brpo28g3pjg95gpya863opm7too7h",
      "646mh74fqkx36e7n405iwmj36cenm96jvnzu857pm28lgpxk8pxpt49fdq818g0ozd83koh6",
      "6e0mqu4pil6o5jxm9k4olloo5i4mrx5pkn5m7avorv7r2p3e7vgoyx8kwpdt7lio54791nmx",
      "5jhlwk3uykcf5tfmjc4y3lyh5ron1q5z6nfe7kjp1k80qpd0856p8h8unpne7vboes7ixnwm",
      "5tem6b44wkm563bmsz57wm7z61cnb368rnoo7u1pat8a7pmb8elphv943pww84vooe7slo6d",
      "636mg44epkvx6d2n2p5hkmho6axnkr6i8nyc83hpkk8jppw48o6pro9doq6o8eeoy3822og0",
      "6clmpq4o4l5k5ijm8d4n3lnc5gimqf5nwn40798oq77pip1q7u1oxb8jkpca7k9o3n77vnlj",
      "5ielv93txkb55semi04x0lx15qgn045xsndn7iyozs7z2pb983gp6t8syplu7tooda7hcnv7",
      "5rxm4z43ikkw620mrt56nm6v602n9z67cnni7sjp9k88npkz8d1pgj92lpvk83eon27r4o50",
      "61nmep4d5kui6bin1b5g2mg969hnjc6gvnwv825pj08iepui8mvpq49cgq578d9owo80yoem",
      "6bimoc4mzl445hcm6w4lvllv5f9mp05mnn2n77xoov7o4p0e7siovz8hzpay7ipo2d76enkb",
      "5gylu23sik9x5qymgs4vilvt5oymyy5wcnck7hooyq7xwpa782cp5q8rtpko7skoc37g7nu0",
      "5qsm3s42dkjo60smqh55cm5e5ypn8f660nlw7r9p8287hpjl8bypf891jpub82bolt7q1o3r",
      "60mmdi4c6ktd6akn065f3mf468eni66fonvp80vphx8h4ptj8lnpp89b9q4a8c2ovq7zpodm",
      "6a6mna4lnl325g0m5u4kjlkt5dymnx5lcn1i76oonp7mzoza7rlouy8h8pa17i2o1i75pnjd",
      "5g6lt13rmk8s5pymfk4uiluj5nxmxm5vanb67gioxb7wop8u815p4i8qqpjn7rmob77fdnt7",
      "5pym2x41hkiq5ztmph54am4e5xln7g64vnl07q3p75869pio8arpeb90dptf81aol17p4o33",
      "5zqmct4b7ksk69hmz75dume0673ngy6eenug7zppgn8g1ps98knpnz9acq348b8oup7z0ocp",
      "69mmmh4l4l295ffm4x4juljr5d3mmp5kbn0875komg7lsoy37qbots8fxp8w7gro0e74hnid",
      "5f1ls43qmk7z5p0mes4tiltq5mtmwq5u2na77f9owc7vgp7u7zzp3h8pnpil7qioa57e9ns4",
      "5oum1v40dkhp5yrmog538m3b5win6863pnjl7oup5n850ph589kpcv8z8ps2807ojq7o1o1s",
      "5yombj4a6krb68hmy05cwmcv665nft6dcnta7yhpff8empr08j5pmq98tq1v89potg7xhobg",
      "682ml64jjl0x5dtm3m4i8lih5bjmlh5ivmz1745ol77kfowq7ozose8emp7h7fhnz0738ngz",
      "5dslqq3pak6i5nmmd84s2ls25ldmv15snn8j7dvouo7u2p677yjp1u8o4pgz7ozo8j7crnqj",
      "5ndm0b3yxkg55xammw51pm1q5uxn4p624ni67nap4c83ipfx881pbm8xppqs7yloic7mdo0b",
      "5wxma048dkpq66mmwe5b0mb6648ne26bgnrj7wrpdq8d4ppf8hupl897mq0h88kos17wbo9z",
      "66tmjm4i8kzb5cgm1x4gslgp5a1mjn5h9mx672ioje7isov37nfoqw8d5p657e3nxq71unfo",
      "5cdlpc3nsk515m0mbo4qdlqi5jmmth5qun707c3ot77scp4t7wzp0l8mrpfu7nro7i7bmnpj",
      "5m7lz93xokey5vvmli505m065t9n3060fngd7lnp2i81xpe486lp9y8weppa7xhoh27lgnz7",
      "5w5m9047nkop65tmv85a1m9v633ncn6a6nq27vbpc98bkpnz8g9pjv962pz6872oqu7uyo8x",
      "65lmip4h3kyf5bcm114fmlfq58qmil5fvmw0712oi67heotu7m4opo8byp4y7cynwl70snen",
      "5bfloe3mxk465l8mau4pllpl5ismse5pwn5p7azorr7r6p3c7vroz58ljpeg7mlo667ainob",
      "5l7ly33wqkdw5v2mkl4zflzd5skn285znnfl7kop1o80tpd885ep918v6pod7waog47k8ny8",
      "5uvm7z46cknp64jmu958tm8z61znbt695np87ucpbc8ampmy8fbpis956py3868opu7u5o7x",
      "64smho4g9kxd5aglzx4eqlem57wmhi5f3muz70boh57gkoss7l5ook8avp3t7bunvh6zpndk",
      "5aclnb3lvk335k5m9q4ohloi5hmmrf5osn4w79zor37q9p2q7uvoyh8klpdo7lko5b79fnne",
      "5k2lx63vlkcy5tumjj4y4ly75r7n0y5ybnea7jip0f7ztpc384jp7y8uepn97vgoez7jcnx2",
      "5tym6s45fkmi63nmt257wm7q60ynai681nnw7t7pa489hplv8e8pht943px6854oou7sxo6t",
      "63gmgh4eukw4590lyo4dalde56emg95dkmtq6ytofy7f5oro7jxonk89up2x7axnum6ysncm",
      "59blm93knk1v5ism8d4n1ln15g6mpu5nbn3878iopc7osp0z7thowv8jcpc97kho4278gnm7",
      "5j4lvy3ujkbl5somi24wulwo5pumzf5wwnct7i0oz07y9pap82yp6m8supm27u0odw7i0nw2",
      "5spm5s443kld625mrr568m695z5n8y666nma7rep8i87tpk98copg992npvo83tonh7rso5l",
      "62fmfc4dukuz57ylxe4c3lbw551mek5c2mrw6x8oe37dkopu7ibols888p1879cnsz6xanb3",
      "57xlku3jfk0k5hmm744ltllq5etmoh5ltn1t76vonx7n3ozm7rtovj8hrpaz7ixo2s76wnky",
      "5hllup3t2kae5r7mgv4vclve5obmy15vanb87gcox97wlp8w81dp4v8rdpkd7snoca7gqnui",
      "5rgm4b42wkjy610mqd554m4w5y2n7k652nku7q4p6z86dpio8b3peo911pu5827olz7q8o45",
      "60wmdw4ccktj56glw04allak53kmdc5ammqq6vsocw7c3oom7guoki86rozx77xnrp6vwn9v",
      "56kljm3i1jzb5g6m5s4kdlkd5ddmn15kfn0b75kome7ltoy27qjoty8ggp9d7hlo1675lnjd",
      "5gclt73ruk8x5q1mfg4u7lu05n6mwo5u4n9z7f7ow57vgp7v807p3v8q5pjc7rbob57fanta",
      "5pym3041ckim5zgmp253km3l5win6a63injm7opp5t853phm8a0pdp903pt781bol17pao34",
      "5zvmcs4b7ksc559lur49el9952embz59gmpb6uoobi7b0ona7fuojc85uoyu772nqp6v2n8t",
      "55olii3h1jy35f4m4i4j8lj25c7mlt5j8mz774dolf7koox77pgot78fhp8q7gqo0n74sniv",
      "5filsm3qwk865oxmei4swlsw5lrmvh5spn8q7duouv7u7p6m7z3p2p8p7pia7qkoaa7epnsk",
      "5phm2d40xkhy5yxmo952wm2m5vpn5462lnid7nop4k842pgf88xpcj8z0ps4809ok07obo27",
      "5z0mbz4agkrl54iltz48jl8f51emb158amob6tdoai79qomc7enoif84qoxz760npv6u1n81",
      "54plhs3g4jxf5e8m3u4iclib5b8mkw5i5my1736ok27jgovr7oaors8edp7d7fonzc73snhl",
      "5ejlre3q0k715o3mdg4s6lrw5l1muh5rwn7o7cwotq7t3p5g7xvp1j8nxph57p9o957denre",
      "5o3m143zhkgo5xgmmz51gm1e5uan40617nha7mbp3g82opf887kpba8xopqw7z1oiv7n5o13",
      "5xumau498kqd537lso477l72502m9n571mmw6s7o9278jokt7dcogt83dowc74mno96son6h",
      "53elg93evjvv5cxm294gylgp59smjb5gpmwm71sois7i3oul7mwoqn8cxp667e6ny2728nga",
      "5cylq33ofk5p5mgmc14qflqe5j6msv5q0n617b3os57rgp3y7wfp038mlpfq7nyo7p7c2npy",
      "5mslzo3y6kf85w5mlj504lzv5swn2b5zrnfi7ktp1o817pdj865p9r8wbppf7xoohd7lqnzj",
      "5wcm9747okop51mlr045ll5f4yfm8055bmlb6qeo7i76soje7bqofk81wov873ann86ren5f",
      "522lf43ddjum5bbm0v4f9lf8582mhr5ezmux701ogz7gdosq7l9oou8bgp4j7cwnwm714ney",
      "5bwlor3nbk4b5lamak4p6lot5hwmr95opn4g79qoql7q1p2e7uwoyl8l2peb7mio6e7aqnoq",
      "5lilyi3wwke15utmk84ynlyh5rbn0x5y3ne47j6p0b7zlpc884mp8g8uvpo67waog77khnyi",
      "5v7m8946mknt50llq244hl4c4x7m6r541mjw6p4o6075iohu7ahoe080notp721nlq6q6n3z",
      "50xldr3cdjtd5aelzp4eele3576mgl5dzmtr6yyofv7f8orp7k4onw8aap3l7bpnvo6zwndz",
      "5aolnr3m3k3b5k2m9l4nylnv5gnmqb5nfn3f78eoph7oqp197tpoxh8jzpd97lio5e79snnr",
      "5kklxj3vykd15tvmj94xrlxh5qgmzw5xand17icoz67yppb183np788tupmy7vaof17jhnxb",
      "5u8m7345mkml4zjlou43fl354w5m5o530miy6o3o5674hoh279fod97zlosx70znky6p5n38",
      "4zvlcz3bajsj598lys4d5ld355vmfi5comso6xqoer7e4oqk7j2omp89ap2e7apnug6ywncr",
      "59olml3l4k265j4m8f4n0lmo5fpmp25mhn2777hooc7nup087stowi8j2pca7kjo4d78pnmm",
      "5jelwb3uqkbr5slmhy4wflw75p2myn5vunbu7gwoy27xdpa282gp6e8stpm77ucoea7iinwj",
      "5t6m6644fkll4y8lnp422l1x4urm4d51mmhj6mqo3o736ofk788obu7yjorn701njr6o9n22",
      "4yzlbr3aajr7585lxd4bzlbl54nme15bgmr86whode7ctopa7hsoll883p1f79mntl6xxnbz",
      "58qllr3k2k175hvm794lkllc5e1mnm5kpn0p75qomv7m5oys7r8ov38hmpaz7j9o3877mnlo",
      "5iglvh3tukay5romh04vdlv15numx95uina97fiowe7vyp8d812p4p8rfpkk7szocq7h8nv3",
      "5s1m4v43fkkd4xalmi412l0n4tmm2z509mg36l8o2871loe776noaj7wzoqe6yknik6mtn0w",
      "4xklao38yjq656vlwd4aolak539mcu59wmpu6usobt7b3onl7g3ojv86hozq784nrz6wgnaf",
      "57blk83iqjzr5gnm5x4kglk35d0mmc5jomzc74kold7kuox67ptoth8g5p9d7hso1n764nk2",
      "5gxltt3sak995q3mfc4ttlth5mdmvu5t1n8y7e1ov47uep727zgp3d8ptpj87reobg7fpntu",
      "5qim3l41vkj24voll53zfkz94s0m1l4ysmeq6juo0t709oco75ao8x7vkoop6x3ngu6lcmz7",
      "4w5l9037kjoj55hlup49al8v51vmb758lmoc6tmoai79zomf7ezoiq85aoyk76snqp6v1n92",
      "55uliu3h8jyb5f3m4g4itlij5bamkt5hwmxv72vok07jbow07ogose8exp8c7gko0k74vnix",
      "5fnlsn3qyk825orme44sgls75kzmuf5rnn7h7cootm7t6p5n7yep238oupi17qhoa87eqnsj",
      "5pgm2740okhk4ugljl3y5kxq4qpm034xfmd86ignzg6ywobi741o7y7uiony6w6ng76khmyj",
      "4v8l8836hjnl548ltm47wl7p50dm9y571mn16s0o9478fol17dkohf841oxf75tnps6u8n8a",
      "554li33ghjxi5e8m3h4hulhf5a9mjk5gumwk71toio7i9oun7ndor38dvp747flnzg740nhy",
      "5evlrq3q7k745nxmd24rhlr05jumt75qen697bdosg7rup4k7x2p128nlph47pbo9f7dpnru",
      "5ojm1n3zvkh24tnlj23xakx24pplz84wbmc86h9nya6xooa872vo6n7tdomm6v2nex6jgmxc",
      "4ual7535njmm53ilsq478l6s4zpm8z56amly6r7o8077jojy7clogd831owd74snoq6t7n77",
      "542lh03ffjwg5d7m2g4gtlgg597mim5fpmvl70kohn7gxotm7m2oq28clp647eenyj72wnh2",
      "5dslqv3p4k695mvmc84qflq55iumsa5pfn597aeorc7qup3a7w0ozp8mhpfp7o6o807clnqg",
      "5nfm093yrkfn4sjlhn3w5kvn4ollxv4v8may6g7nx46wmo9571qo5k7s5olj6ttndt6i6mw8",
      "4t0l6134djlh525lri45sl5i4y6m7o54pmkn6pmo6q760oio7b5of281nov273dnnd6rrn5u",
      "52nlfo3e0jv45btm154fglf357umh75eemu36zbog67fqos67kxoon8bgp4p7d7nx171lnfg",
      "5cdlp53nmk4h5lbmaf4owloe5hamql5nun3m78ropt7p8p1x7uioyj8l3pem7mvo6z7b9npd",
      "5m0lz13x8keb4qvlg83ufku64mtlwd4tgm9f6efnvj6uwo7i704o3z7qpok26sincf6gxmuv",
      "4rql4m330jjy50plpv449l3s4wnm5y539mix6o8o5274noh379todl80coto725nm36qnn4n",
      "51klef3cvjtr5ahlzl4dxldf564mfg5ckmse6xgoek7dxoqo7j7on989up3f7bqnvw709neg",
      "5b6loa3mik3m5k5m9g4nkln85fsmp85m8n23776oo77npp0a7t2oww8jppd07ljo5e79znnv",
      "5ktlxn3w4kd04pulex3tdkst4loluw4s6m7u6d2ntz6tio626yso2o7peoiu6r8nb96fomtq",
      "4qil3h31tjiu4zjlos432l2p4vcm4r51rmhn6mko3o72yofn785oc67ytosd70qnkv6pan3g",
      "508ld93bjjsn598lyj4crlce552mee5bimr96weod97csop87i0ols88op1z7alnui6z5nd2",
      "5a2lmu3lck255iym7z4mdlls5enmnv5l4n0u761on17mhoz57rrovr8iepby7kao4e78snmy",
      "5jolwq3uzkc14olldw3s1krq4kaltt4qtm6s6bsnsw6s9o4x6xio1f7o3ohj6pxn9y6efmsh",
      "4pcl2b30pjhq4yflnn41yl1i4u9m3j50rmgg6lpo2k726oem77eob67y0orb6zunjq6obn2a",
      "4z8lc33akjrf587lxa4bnlb353tmd35a7mpz6v1oc47bjooa7gvokz87mp1879kntq6y3nca",
      "58ylm13k7k1b5htm744l8lkw5dfmmw5jvmzr74tolw7ldoy07qrouo8hjpax7jgo3e77ynlv",
      "5irlvl3tzkau4nklcn3r0kqg4jalsi4psm5g6aqnrm6r8o3r6wjo0f7n9ogp6p7n986drmrr",
      "4oml1i2zujgr4xflmk40sl0b4sym2b4zcmf76k6o1a70modd75wo9z7wmoq96ymniu6nan1i",
      "4yalbe39mjqp577lwh4akla452omc0590mos6tvoat7adomw7fqojk86hozu78hnse6x3nb1",
      "581lku3jck055gwm5w4k8ljk5ccmlg5iomyb73iokg7k0owo7peotf8g6p9q7i5o2a76pnku",
      "5hllum3swk9x4milbq3pvkph4i0lrf4odm49697nqb6pno2d6uynz07lpof96non7s6c9mqd",
      "4n6l062yhjfj4w5lle3zmkz64rum144y8mdw6j2nzw6zgobx74qo8j7vgoot6xfnhe6m2n00",
      "4x0l9u38bjp455vluv497l8k51bmah57mmnb6seo9e78soli7e4oi784woyk76ynr76vmn9u",
      "56lljo3hvjyx5fem4n4iolib5asmk75h5mx1721oj57ikov87nxorw8eop857goo0o758nj9",
      "5g5lt13rek8b4kzla23ocknr4gilpp4mym2l67vnor6oeo0w6tqnxl7kgodu6mdn6c6axmow",
      "4ltkyo2x3jdz4upljs3y1kxh4q5lze4wgmc86h8nyc6xpoah731o767ttonh6vung26kgmyo",
      "4vel8i36pjns54altj47ll774zom9155zmls6qto7u77cojz7ctogr83oox475rnpp6ucn89",
      "557lhy3gdjx55dum2t4h4lgg598mic5flmv870hohe7h1oto7mioqj8dep6z7finzm744ni7",
      "5ezlrw3q5k714jkl8p3mtkmc4ewloa4l9m15664nna6mnnzf6s1nw67ixock6l1n5969qmnw",
      "4kokxp2vwjcx4telil3wokw64oqly14v3mat6fynww6wio9171wo5r7srom66uvnev6jmmxm",
      "4unl7h35xjmp53elsa46jl5s4ygm7j54omka6pgo6f75yoip7bfofk82dow274jnos6tan7j",
      "54blhe3fmjwn5d4m2a4galfs587mhi5edmu86z6ogc7frosj7l9opd8c7p5t7ecnyg730nh3",
      "5dylqx3p9k674isl7x3m3klj4e5lnb4kfm01659nm46lrnya6r7nv37i3obj6k7n4868wmmw",
      "4jukwo2v4jby4solhp3vzkvc4nzlx54u6m9v6eunvv6v8o7z70lo4r7rhol86tondz6igmwq",
      "4til6m34tjlw52clrk45ll554xlm6x53tmjm6oko5l751oho7agoef81douv73jnnl6san6b",
      "539lg43eijvb5bzm0y4f7lei577mgb5dimt46ydof97eworh7kbooa8b7p4q7dbnxf720ng3",
      "5czlpv3o7k534hol6q3kwkkb4cwlm64j6lz0640nl56kinxb6pxnu27gqoaf6itn3167hmlp",
      "4igkvj2trjat4ralgj3ukku44mmlvx4swm8n6dqnup6uao6v6zro3n7qmok16sqncp6hemvc",
      "4scl5533ljkc511lpy448l3g4w5m5752cmhx6n4o4273oogd797odc807otw72fnmm6r4n59",
      "521lez3d7ju45aklzo4dpld655mmex5btmrp6wnodu7d9oq47iuon189vp3j7c3nw970snew",
      "5bnlok3mrk3o4g5l583jakiq4balki4hllxa62hnje6j3nvn6omnsk7fmo946hun1v66lmkk",
      "4hkkub2spj9f4q2ley3t5ksd4kzlu24r5m6s6bvnsw6sdo556xuo217ouoim6r4nbh6fzmua",
      "4r2l4532cjjc4zqlou42rl274uim3s50mmgf6ldo2h71xoep77iobm7ylos870wnl16ppn3s",
      "50qldm3byjss59clya4celbn547md85abmpv6v3obz7booob7haolb88dp1y7annur6zfndh",
      "5afln93lmk2f4f1l3z3i4khf49ylj44g2lvs60rnhu6h8nu26mqnqz7dro7j6g1n0d64vmj5",
      "4fwksz2r5j874omldt3rskra4jplsy4pum5k6aknrj6r1o3o6wjo0j7nkoh46pvn9z6ermss",
      "4ptl2n312jht4yflnb41hl0o4tam2a4zemex6k4o0z70lod8764oa87x7oqw6zjnjs6ofn2m",
      "4zilch3arjrm584lx44b4lah52wmc5590mou6troay7acon77fwok486xp0o797nth6y0nc8",
      "591lm23kak194dpl2t3gskg848olhw4ewluk5zpngo6gbnsx6lvnpu7cwo6d6f4mz563wmhw",
      "4exkrq2q6j6x4nmlci3qqkpx4ijlrk4omm4769bnq96pso2j6vcnzj7mdog56oon8z6dimrs",
      "4okl1m2zujgt4x9lme40ckzs4s4m1e4y6mdz6iwo016zgocb753o9b7w9opz6ymnit6nfn1j",
      "4ydlba39ijqd56ulvt49wl9751rmau57xmnj6sqo9n79dom07f1oj2867ozs78knso6xenbe",
      "58cll43jgk064cql1l3fqkez47klgo4dpltf5ygnfj6f0nru6kknot7bno5h6e0mye62xmh8",
      "4dzkr12p6j664milbm3pikoy4halqk4nem37686np96oro1i6udnyh7liof46nvn816ctmqw",
      "4nwl0s2z5jfw4wfll93zckyg4qzlzx4wzmci6hqnym6ybob0740o847v7oow6xmnhu6mkn0p",
      "4xnlaj38vjpo566lv3492l8b50pm9t56omme6rdo8i77yokw7dnohz84uoyo778nrl6w3nac",
      "573lk53iajz94bnl0q3enke246flfm4cils65x8ne76dtnqh6jhnni7ano486d1mx561xmfy",
      "4cykpr2o5j4v4lilac3oiknn4g8lp64m7m1p66tnnp6n8nzy6ssnwz7jyodr6mfn6s6bfmpp",
      "4mkkzk2xtjep4v4lk43y1kxd4polyv4vnmbe6ganxe6wso9n72eo6o7tlone6w2nge6l0mz8",
      "4w3l92379jo454ilth47fl6p4z5m88557mkt6pzo6w76moj97caogb83gox075unpy6urn8s",
      "55tlil3h0jxp5eam334h7lgd58wmhx5eymuk6znogn7g6osz7lroq08cvp6o7f8nzl744nie"
    ].join("");
    module.exports = DATA;
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/bazi/solar-terms.js
var require_solar_terms = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/bazi/solar-terms.js"(exports, module) {
    var DATA = require_solar_terms_data();
    var TERM_NAMES = [
      "\u5C0F\u5BD2",
      "\u5927\u5BD2",
      "\u7ACB\u6625",
      "\u96E8\u6C34",
      "\u60CA\u86F0",
      "\u6625\u5206",
      "\u6E05\u660E",
      "\u8C37\u96E8",
      "\u7ACB\u590F",
      "\u5C0F\u6EE1",
      "\u8292\u79CD",
      "\u590F\u81F3",
      "\u5C0F\u6691",
      "\u5927\u6691",
      "\u7ACB\u79CB",
      "\u5904\u6691",
      "\u767D\u9732",
      "\u79CB\u5206",
      "\u5BD2\u9732",
      "\u971C\u964D",
      "\u7ACB\u51AC",
      "\u5C0F\u96EA",
      "\u5927\u96EA",
      "\u51AC\u81F3"
    ];
    var MONTH_START_TERM = ["\u5927\u96EA", "\u5C0F\u5BD2", "\u7ACB\u6625", "\u60CA\u86F0", "\u6E05\u660E", "\u7ACB\u590F", "\u8292\u79CD", "\u5C0F\u6691", "\u7ACB\u79CB", "\u767D\u9732", "\u5BD2\u9732", "\u7ACB\u51AC"];
    function isInt(value) {
      return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
    }
    function getSolarTermDate(year, termIndex) {
      if (!isInt(year) || year < 1900 || year > 2100) return null;
      if (!isInt(termIndex) || termIndex < 1 || termIndex > 24) return null;
      var offset = ((year - 1900) * 24 + (termIndex - 1)) * 3;
      var minutes = parseInt(DATA.substr(offset, 3), 36);
      if (!isFinite(minutes)) return null;
      var month = Math.ceil(termIndex / 2);
      var day = Math.floor(minutes / 1440) + 1;
      var rest = minutes % 1440;
      return {
        year,
        month,
        day,
        hour: Math.floor(rest / 60),
        minute: rest % 60,
        name: TERM_NAMES[termIndex - 1],
        index: termIndex
      };
    }
    function toSerial(year, month, day, hour, minute) {
      return Date.UTC(year, month - 1, day, hour || 0, minute || 0) / 6e4;
    }
    function getSolarTermInstant(year, termIndex) {
      var term = getSolarTermDate(year, termIndex);
      if (!term) return null;
      return toSerial(term.year, term.month, term.day, term.hour, term.minute);
    }
    function getMonthPillarMonth(year, month, day, hour, minute) {
      if (!isInt(year) || !isInt(month) || !isInt(day)) return null;
      if (month < 1 || month > 12) return null;
      var term = getSolarTermDate(year, month * 2 - 1);
      if (!term) return null;
      var after = month % 12;
      var before = (after + 11) % 12;
      if (isInt(hour) && isInt(minute)) {
        var birth = toSerial(year, month, day, hour, minute);
        var start = toSerial(term.year, term.month, term.day, term.hour, term.minute);
        return birth >= start ? after : before;
      }
      return day >= term.day ? after : before;
    }
    function getMonthStartTerm(year, month) {
      if (!isInt(month) || month < 1 || month > 12) return null;
      return getSolarTermDate(year, month * 2 - 1);
    }
    function listJie(year) {
      if (!isInt(year) || year < 1900 || year > 2100) return [];
      var list = [];
      for (var m = 1; m <= 12; m += 1) {
        list.push(getSolarTermDate(year, m * 2 - 1));
      }
      return list;
    }
    function getYearStartTerm(year) {
      return getSolarTermDate(year, 3);
    }
    module.exports = {
      TERM_NAMES,
      MONTH_START_TERM,
      getSolarTermDate,
      getSolarTermInstant,
      getMonthPillarMonth,
      getMonthStartTerm,
      getYearStartTerm,
      listJie,
      toSerial
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/bazi/pillars.js
var require_pillars = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/bazi/pillars.js"(exports, module) {
    var terms = require_solar_terms();
    var GAN = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
    var ZHI = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
    var DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function isInt(value) {
      return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
    }
    function isLeapYear(year) {
      return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
    }
    function daysInMonth(year, month) {
      if (month === 2 && isLeapYear(year)) return 29;
      return DAYS[month - 1];
    }
    function isValidDate(year, month, day) {
      if (!isInt(year) || year < 1900 || year > 2100) return false;
      if (!isInt(month) || month < 1 || month > 12) return false;
      if (!isInt(day) || day < 1 || day > daysInMonth(year, month)) return false;
      return true;
    }
    function addDays(year, month, day, shift) {
      var d = new Date(Date.UTC(year, month - 1, day + shift));
      return {
        year: d.getUTCFullYear(),
        month: d.getUTCMonth() + 1,
        day: d.getUTCDate()
      };
    }
    function jdn(year, month, day) {
      var a = Math.floor((14 - month) / 12);
      var y = year + 4800 - a;
      var m = month + 12 * a - 3;
      return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    }
    function ganZhiIndex(ganIndex, zhiIndex) {
      for (var i = 0; i < 60; i += 1) {
        if (i % 10 === ganIndex && i % 12 === zhiIndex) return i;
      }
      return -1;
    }
    function makePillar(ganIndex, zhiIndex) {
      return {
        gan: GAN[ganIndex],
        zhi: ZHI[zhiIndex],
        name: GAN[ganIndex] + ZHI[zhiIndex],
        ganIndex,
        zhiIndex,
        index60: ganZhiIndex(ganIndex, zhiIndex)
      };
    }
    function equationOfTime(year, month, day) {
      var start = Date.UTC(year, 0, 1);
      var date = Date.UTC(year, month - 1, day);
      var n = Math.floor((date - start) / 864e5) + 1;
      var b = 2 * Math.PI * (n - 81) / 364;
      return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
    }
    function computePillars(input) {
      if (!input || typeof input !== "object") return null;
      var year = Number(input.year);
      var month = Number(input.month);
      var day = Number(input.day);
      var hour = Number(input.hour);
      var minute = Number(input.minute);
      if (!isValidDate(year, month, day)) return null;
      if (!isInt(hour) || hour < 0 || hour > 23) return null;
      if (!isInt(minute) || minute < 0 || minute > 59) return null;
      var lonRaw = input.longitude;
      if (lonRaw === void 0 || lonRaw === null || lonRaw === "") lonRaw = input.longitudee;
      if (lonRaw === void 0 || lonRaw === null || lonRaw === "") lonRaw = 120;
      var longitude = Number(lonRaw);
      if (!isFinite(longitude) || longitude < -180 || longitude > 180) return null;
      var useEot = input.useEquationOfTime !== false;
      var clockSerial = terms.toSerial(year, month, day, hour, minute);
      var lonOffset = (longitude - 120) * 4;
      var eot = equationOfTime(year, month, day);
      var offset = lonOffset + (useEot ? eot : 0);
      var correctedTotal = Math.round(hour * 60 + minute + offset);
      var dayShift = Math.floor(correctedTotal / 1440);
      var minuteOfDay = correctedTotal - dayShift * 1440;
      var correctedHour = Math.floor(minuteOfDay / 60);
      var correctedMinute = minuteOfDay % 60;
      var correctedDate = addDays(year, month, day, dayShift);
      var lichun = terms.getYearStartTerm(year);
      if (!lichun) return null;
      var lichunSerial = terms.toSerial(lichun.year, lichun.month, lichun.day, lichun.hour, lichun.minute);
      var yearForPillar = clockSerial >= lichunSerial ? year : year - 1;
      var yearGan = ((yearForPillar - 4) % 10 + 10) % 10;
      var yearZhi = ((yearForPillar - 4) % 12 + 12) % 12;
      var monthBranch = terms.getMonthPillarMonth(year, month, day, hour, minute);
      if (monthBranch === null) return null;
      var monthStem = (yearGan % 5 * 2 + 2 + (monthBranch - 2 + 12) % 12) % 10;
      var dayJdn = jdn(correctedDate.year, correctedDate.month, correctedDate.day);
      var dayIndex = ((dayJdn + 49) % 60 + 60) % 60;
      var dayGan = dayIndex % 10;
      var dayZhi = dayIndex % 12;
      var hourBranch = Math.floor((correctedHour + 1) % 24 / 2) % 12;
      var hourStemDay = dayGan;
      if (correctedHour === 23) {
        var nextIndex = ((dayJdn + 1 + 49) % 60 + 60) % 60;
        hourStemDay = nextIndex % 10;
      }
      var hourStem = (hourStemDay % 5 * 2 + hourBranch) % 10;
      var pillars = {
        year: makePillar(yearGan, yearZhi),
        month: makePillar(monthStem, monthBranch),
        day: makePillar(dayGan, dayZhi),
        hour: makePillar(hourStem, hourBranch)
      };
      return {
        pillars,
        monthStartTerm: terms.MONTH_START_TERM[monthBranch],
        solarTime: {
          correctedHour,
          correctedMinute,
          correctedDate,
          dayShift,
          offsetMinutes: Math.round(offset * 100) / 100,
          longitudeOffsetMinutes: Math.round(lonOffset * 100) / 100,
          equationMinutes: Math.round(eot * 100) / 100,
          useEquationOfTime: useEot,
          longitude
        },
        meta: {
          yearForPillar,
          monthBranch,
          monthTerm: terms.MONTH_START_TERM[monthBranch],
          birthClock: { year, month, day, hour, minute },
          birthSerial: clockSerial,
          dayJdn
        }
      };
    }
    module.exports = {
      GAN,
      ZHI,
      computePillars,
      jdn,
      isValidDate
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/bazi/wuxing.js
var require_wuxing = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/bazi/wuxing.js"(exports, module) {
    var pillarsLib = require_pillars();
    var ELEMENT_KEYS = ["metal", "wood", "water", "fire", "earth"];
    var ELEMENT_NAMES = { metal: "\u91D1", wood: "\u6728", water: "\u6C34", fire: "\u706B", earth: "\u571F" };
    var STEM_ELEMENT = {
      "\u7532": "wood",
      "\u4E59": "wood",
      "\u4E19": "fire",
      "\u4E01": "fire",
      "\u620A": "earth",
      "\u5DF1": "earth",
      "\u5E9A": "metal",
      "\u8F9B": "metal",
      "\u58EC": "water",
      "\u7678": "water"
    };
    var HIDDEN = [
      [["\u7678", 1]],
      // 子
      [["\u5DF1", 1], ["\u7678", 0.5], ["\u8F9B", 0.25]],
      // 丑
      [["\u7532", 1], ["\u4E19", 0.5], ["\u620A", 0.25]],
      // 寅
      [["\u4E59", 1]],
      // 卯
      [["\u620A", 1], ["\u4E59", 0.5], ["\u7678", 0.25]],
      // 辰
      [["\u4E19", 1], ["\u5E9A", 0.5], ["\u620A", 0.25]],
      // 巳
      [["\u4E01", 1], ["\u5DF1", 0.5]],
      // 午
      [["\u5DF1", 1], ["\u4E01", 0.5], ["\u4E59", 0.25]],
      // 未
      [["\u5E9A", 1], ["\u58EC", 0.5], ["\u620A", 0.25]],
      // 申
      [["\u8F9B", 1]],
      // 酉
      [["\u620A", 1], ["\u8F9B", 0.5], ["\u4E01", 0.25]],
      // 戌
      [["\u58EC", 1], ["\u7532", 0.5]]
      // 亥
    ];
    function add(counts, element, weight) {
      if (!counts[element]) counts[element] = 0;
      counts[element] += weight;
    }
    function computeWuxing(pillars) {
      if (!pillars || !pillars.pillars) return null;
      var list = ["year", "month", "day", "hour"];
      var counts = { metal: 0, wood: 0, water: 0, fire: 0, earth: 0 };
      list.forEach(function(key) {
        var pillar = pillars.pillars[key];
        if (!pillar) return;
        add(counts, STEM_ELEMENT[pillar.gan], 1);
        var zhiIndex = pillarsLib.ZHI.indexOf(pillar.zhi);
        if (zhiIndex === -1) return;
        HIDDEN[zhiIndex].forEach(function(item) {
          add(counts, STEM_ELEMENT[item[0]], item[1]);
        });
      });
      var total = 0;
      ELEMENT_KEYS.forEach(function(key) {
        total += counts[key];
      });
      if (!total) return null;
      var raw = [];
      var basis = [];
      var sumBasis = 0;
      ELEMENT_KEYS.forEach(function(key, index) {
        raw[index] = counts[key] / total * 1e4;
        basis[index] = Math.floor(raw[index]);
        sumBasis += basis[index];
      });
      var order = [];
      ELEMENT_KEYS.forEach(function(key, index) {
        order.push({ index, frac: raw[index] - basis[index] });
      });
      order.sort(function(a, b) {
        if (b.frac !== a.frac) return b.frac - a.frac;
        return a.index - b.index;
      });
      var remain = 1e4 - sumBasis;
      for (var i = 0; i < remain; i += 1) {
        basis[order[i % order.length].index] += 1;
      }
      var percents = {};
      ELEMENT_KEYS.forEach(function(key, index) {
        percents[key] = basis[index] / 100;
      });
      var strongest = ELEMENT_KEYS[0];
      var weakest = ELEMENT_KEYS[0];
      ELEMENT_KEYS.forEach(function(key) {
        if (counts[key] > counts[strongest]) strongest = key;
        if (counts[key] < counts[weakest]) weakest = key;
      });
      var dayGan = pillars.pillars.day.gan;
      var dayElement = STEM_ELEMENT[dayGan];
      return {
        counts,
        percents,
        strongest,
        weakest,
        dayMaster: {
          gan: dayGan,
          element: dayElement,
          name: ELEMENT_NAMES[dayElement]
        }
      };
    }
    module.exports = {
      ELEMENT_KEYS,
      ELEMENT_NAMES,
      STEM_ELEMENT,
      HIDDEN,
      computeWuxing
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/bazi/relations.js
var require_relations = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/bazi/relations.js"(exports, module) {
    var GAN = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
    var ZHI = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
    var ELEMENTS = ["wood", "fire", "earth", "metal", "water"];
    var ELEMENT_NAMES = { metal: "\u91D1", wood: "\u6728", water: "\u6C34", fire: "\u706B", earth: "\u571F" };
    var STEM_ELEMENT = {
      "\u7532": "wood",
      "\u4E59": "wood",
      "\u4E19": "fire",
      "\u4E01": "fire",
      "\u620A": "earth",
      "\u5DF1": "earth",
      "\u5E9A": "metal",
      "\u8F9B": "metal",
      "\u58EC": "water",
      "\u7678": "water"
    };
    var BRANCH_ELEMENT = {
      "\u5B50": "water",
      "\u4E11": "earth",
      "\u5BC5": "wood",
      "\u536F": "wood",
      "\u8FB0": "earth",
      "\u5DF3": "fire",
      "\u5348": "fire",
      "\u672A": "earth",
      "\u7533": "metal",
      "\u9149": "metal",
      "\u620C": "earth",
      "\u4EA5": "water"
    };
    function elementIndex(element) {
      return ELEMENTS.indexOf(element);
    }
    function generates(from, to) {
      var index = elementIndex(from);
      if (index === -1) return false;
      return ELEMENTS[(index + 1) % 5] === to;
    }
    function controls(from, to) {
      var index = elementIndex(from);
      if (index === -1) return false;
      return ELEMENTS[(index + 2) % 5] === to;
    }
    function relationOf(flowElement, dayElement) {
      if (!flowElement || !dayElement || elementIndex(flowElement) === -1 || elementIndex(dayElement) === -1) {
        return { key: "unknown", label: "\u5E73", positive: false, detail: "\u4FE1\u606F\u4E0D\u8DB3" };
      }
      var flowName = ELEMENT_NAMES[flowElement];
      var dayName = ELEMENT_NAMES[dayElement];
      if (flowElement === dayElement) {
        return { key: "help", label: "\u52A9", positive: true, detail: flowName + "\u4E0E" + dayName + "\u540C\u6C14" };
      }
      if (generates(flowElement, dayElement)) {
        return { key: "generate", label: "\u751F", positive: true, detail: flowName + "\u751F" + dayName };
      }
      if (generates(dayElement, flowElement)) {
        return { key: "leak", label: "\u6CC4", positive: false, detail: dayName + "\u751F" + flowName };
      }
      if (controls(flowElement, dayElement)) {
        return { key: "control", label: "\u514B", positive: false, detail: flowName + "\u514B" + dayName };
      }
      if (controls(dayElement, flowElement)) {
        return { key: "drain", label: "\u8017", positive: false, detail: dayName + "\u514B" + flowName };
      }
      return { key: "unknown", label: "\u5E73", positive: false, detail: "\u4FE1\u606F\u4E0D\u8DB3" };
    }
    function yearInfo(year) {
      var y = Number(year);
      if (!isFinite(y) || Math.floor(y) !== y) return null;
      var ganIndex = ((y - 4) % 10 + 10) % 10;
      var zhiIndex = ((y - 4) % 12 + 12) % 12;
      var gan = GAN[ganIndex];
      var zhi = ZHI[zhiIndex];
      return {
        year: y,
        gan,
        zhi,
        name: gan + zhi,
        ganIndex,
        zhiIndex,
        ganElement: STEM_ELEMENT[gan],
        branchElement: BRANCH_ELEMENT[zhi]
      };
    }
    function branchClash(a, b) {
      var ia = ZHI.indexOf(a);
      var ib = ZHI.indexOf(b);
      if (ia === -1 || ib === -1) return false;
      return Math.abs(ia - ib) === 6;
    }
    function stemPolarity(gan) {
      var index = GAN.indexOf(gan);
      if (index === -1) return null;
      return index % 2 === 0 ? "yang" : "yin";
    }
    module.exports = {
      GAN,
      ZHI,
      ELEMENTS,
      ELEMENT_NAMES,
      STEM_ELEMENT,
      BRANCH_ELEMENT,
      generates,
      controls,
      relationOf,
      yearInfo,
      branchClash,
      stemPolarity
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/ziwei/chart.js
var require_chart = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/ziwei/chart.js"(exports, module) {
    var solarlunar = require_solarlunar();
    var solarLunar = solarlunar.default || solarlunar;
    var PALACES = ["\u547D\u5BAB", "\u5144\u5F1F", "\u592B\u59BB", "\u5B50\u5973", "\u8D22\u5E1B", "\u75BE\u5384", "\u8FC1\u79FB", "\u4EA4\u53CB", "\u5B98\u7984", "\u7530\u5B85", "\u798F\u5FB7", "\u7236\u6BCD"];
    var ZHI = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
    var GAN = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
    var NAYIN_NAMES = [
      "\u6D77\u4E2D\u91D1",
      "\u7089\u4E2D\u706B",
      "\u5927\u6797\u6728",
      "\u8DEF\u65C1\u571F",
      "\u5251\u950B\u91D1",
      "\u5C71\u5934\u706B",
      "\u6DA7\u4E0B\u6C34",
      "\u57CE\u5934\u571F",
      "\u767D\u8721\u91D1",
      "\u6768\u67F3\u6728",
      "\u6CC9\u4E2D\u6C34",
      "\u5C4B\u4E0A\u571F",
      "\u9739\u96F3\u706B",
      "\u677E\u67CF\u6728",
      "\u957F\u6D41\u6C34",
      "\u6C99\u4E2D\u91D1",
      "\u5C71\u4E0B\u706B",
      "\u5E73\u5730\u6728",
      "\u58C1\u4E0A\u571F",
      "\u91D1\u7B94\u91D1",
      "\u8986\u706F\u706B",
      "\u5929\u6CB3\u6C34",
      "\u5927\u9A7F\u571F",
      "\u9497\u948F\u91D1",
      "\u6851\u67D8\u6728",
      "\u5927\u6EAA\u6C34",
      "\u6C99\u4E2D\u571F",
      "\u5929\u4E0A\u706B",
      "\u77F3\u69B4\u6728",
      "\u5927\u6D77\u6C34"
    ];
    var NAYIN_ELEMENT_LIST = [
      "metal",
      "fire",
      "wood",
      "earth",
      "metal",
      "fire",
      "water",
      "earth",
      "metal",
      "wood",
      "water",
      "earth",
      "fire",
      "wood",
      "water",
      "metal",
      "fire",
      "wood",
      "earth",
      "metal",
      "fire",
      "water",
      "earth",
      "metal",
      "wood",
      "water",
      "earth",
      "fire",
      "wood",
      "water"
    ];
    var ELEMENT_BUREAU = {
      water: { num: 2, name: "\u6C34\u4E8C\u5C40" },
      wood: { num: 3, name: "\u6728\u4E09\u5C40" },
      metal: { num: 4, name: "\u91D1\u56DB\u5C40" },
      earth: { num: 5, name: "\u571F\u4E94\u5C40" },
      fire: { num: 6, name: "\u706B\u516D\u5C40" }
    };
    var MAIN_STARS = [
      "\u7D2B\u5FAE",
      "\u5929\u673A",
      "\u592A\u9633",
      "\u6B66\u66F2",
      "\u5929\u540C",
      "\u5EC9\u8D1E",
      "\u5929\u5E9C",
      "\u592A\u9634",
      "\u8D2A\u72FC",
      "\u5DE8\u95E8",
      "\u5929\u76F8",
      "\u5929\u6881",
      "\u4E03\u6740",
      "\u7834\u519B"
    ];
    var STAR_MEANING = {
      "\u7D2B\u5FAE": "\u4E3B\u5BFC\u4E0E\u7EDF\u7B79",
      "\u5929\u673A": "\u601D\u8651\u4E0E\u53D8\u901A",
      "\u592A\u9633": "\u5916\u663E\u4E0E\u4ED8\u51FA",
      "\u6B66\u66F2": "\u51B3\u65AD\u4E0E\u6267\u884C",
      "\u5929\u540C": "\u548C\u7F13\u4E0E\u5B89\u9038",
      "\u5EC9\u8D1E": "\u539F\u5219\u4E0E\u7EA6\u675F",
      "\u5929\u5E9C": "\u627F\u8F7D\u4E0E\u50A8\u5907",
      "\u592A\u9634": "\u5185\u655B\u4E0E\u7EC6\u817B",
      "\u8D2A\u72FC": "\u6B32\u6C42\u4E0E\u4EA4\u9645",
      "\u5DE8\u95E8": "\u8A00\u8FA9\u4E0E\u63A2\u7A76",
      "\u5929\u76F8": "\u534F\u8C03\u4E0E\u670D\u52A1",
      "\u5929\u6881": "\u836B\u5E87\u4E0E\u8001\u6210",
      "\u4E03\u6740": "\u51B2\u52B2\u4E0E\u5F00\u62D3",
      "\u7834\u519B": "\u7834\u65E7\u4E0E\u91CD\u5EFA"
    };
    function ganZhiIndex(ganIdx, zhiIdx) {
      for (var i = 0; i < 60; i += 1) {
        if (i % 10 === ganIdx && i % 12 === zhiIdx) return i;
      }
      return -1;
    }
    function nayinElement(ganIdx, zhiIdx) {
      var idx = ganZhiIndex(ganIdx, zhiIdx);
      if (idx < 0) return null;
      var group = Math.floor(idx / 2);
      return NAYIN_ELEMENT_LIST[group] || null;
    }
    function nayinName(ganIdx, zhiIdx) {
      var idx = ganZhiIndex(ganIdx, zhiIdx);
      if (idx < 0) return null;
      return NAYIN_NAMES[Math.floor(idx / 2)] || null;
    }
    function yearGanIndex(year) {
      return ((year - 4) % 10 + 10) % 10;
    }
    function yinShouGan(yearGanIdx) {
      var table = [2, 4, 6, 8, 0, 2, 4, 6, 8, 0];
      return table[yearGanIdx];
    }
    function lifePalaceZhi(lunarMonth, hourBranch) {
      var yin = 2;
      var monthPos = (yin + (lunarMonth - 1)) % 12;
      var lifePos = ((monthPos - (hourBranch - 1)) % 12 + 12) % 12;
      return lifePos;
    }
    function bodyPalaceZhi(lunarMonth, hourBranch) {
      var yin = 2;
      var monthPos = (yin + (lunarMonth - 1)) % 12;
      var bodyPos = (monthPos + (hourBranch - 1)) % 12;
      return bodyPos;
    }
    function ziweiPosition(lunarDay, bureauNum) {
      if (!isFinite(lunarDay) || !isFinite(bureauNum) || bureauNum <= 0) return -1;
      var quotient = Math.floor(lunarDay / bureauNum);
      var remainder = lunarDay % bureauNum;
      if (remainder === 0) {
        quotient -= 1;
        remainder = bureauNum;
      }
      var base = (2 + quotient) % 12;
      var forward = bureauNum === 2 || bureauNum === 3 || bureauNum === 5;
      var delta = remainder - 1;
      var pos = forward ? (base + delta) % 12 : ((base - delta) % 12 + 12) % 12;
      return pos;
    }
    function tianfuPosition(ziweiPos) {
      if (ziweiPos < 0) return -1;
      return ((4 - ziweiPos) % 12 + 12) % 12;
    }
    function placeMainStars(ziweiPos) {
      if (ziweiPos < 0) return null;
      var tianfuPos = tianfuPosition(ziweiPos);
      var map = {};
      function put(star, pos) {
        var p = (pos % 12 + 12) % 12;
        if (!map[p]) map[p] = [];
        map[p].push(star);
      }
      put("\u7D2B\u5FAE", ziweiPos);
      put("\u5929\u673A", ziweiPos - 1);
      put("\u592A\u9633", ziweiPos - 3);
      put("\u6B66\u66F2", ziweiPos - 4);
      put("\u5929\u540C", ziweiPos - 5);
      put("\u5EC9\u8D1E", ziweiPos - 8);
      put("\u5929\u5E9C", tianfuPos);
      put("\u592A\u9634", tianfuPos + 1);
      put("\u8D2A\u72FC", tianfuPos + 2);
      put("\u5DE8\u95E8", tianfuPos + 3);
      put("\u5929\u76F8", tianfuPos + 4);
      put("\u5929\u6881", tianfuPos + 5);
      put("\u4E03\u6740", tianfuPos + 6);
      put("\u7834\u519B", tianfuPos + 10);
      return map;
    }
    function computeChart(input) {
      if (!input || !solarLunar || typeof solarLunar.solar2lunar !== "function") return null;
      var y = Number(input.year);
      var m = Number(input.month);
      var d = Number(input.day);
      var h = Number(input.hour);
      if (!isFinite(y) || !isFinite(m) || !isFinite(d) || !isFinite(h)) return null;
      if (m < 1 || m > 12 || d < 1 || d > 31 || h < 0 || h > 23) return null;
      var lunar = solarLunar.solar2lunar(y, m, d);
      if (!lunar || lunar === -1) return null;
      var hourBranch = Math.floor((h + 1) % 24 / 2) + 1;
      var lifePos = lifePalaceZhi(lunar.lMonth, hourBranch);
      var bodyPos = bodyPalaceZhi(lunar.lMonth, hourBranch);
      var yGan = yearGanIndex(y);
      var startGan = yinShouGan(yGan);
      var zhiGan = {};
      for (var i = 0; i < 12; i += 1) {
        var offset = ((i - 2) % 12 + 12) % 12;
        zhiGan[i] = (startGan + offset) % 10;
      }
      var lifeGan = zhiGan[lifePos];
      var element = nayinElement(lifeGan, lifePos);
      if (!element) return null;
      var bureau = ELEMENT_BUREAU[element];
      if (!bureau) return null;
      var ziweiPos = ziweiPosition(lunar.lDay, bureau.num);
      if (ziweiPos < 0) return null;
      var starsByPos = placeMainStars(ziweiPos);
      if (!starsByPos) return null;
      var palaces = [];
      for (var p = 0; p < 12; p += 1) {
        var palaceIdx = ((lifePos - p) % 12 + 12) % 12;
        palaces.push({
          zhiIndex: palaceIdx,
          zhi: ZHI[palaceIdx],
          gan: GAN[zhiGan[palaceIdx]],
          name: PALACES[p],
          stars: (starsByPos[palaceIdx] || []).slice(),
          isLife: palaceIdx === lifePos,
          isBody: palaceIdx === bodyPos
        });
      }
      palaces.sort(function(a, b) {
        return a.zhiIndex - b.zhiIndex;
      });
      return {
        lunar: { year: lunar.lYear, month: lunar.lMonth, day: lunar.lDay, isLeap: lunar.isLeapMonth || false },
        hourBranch,
        bureau: bureau.name,
        bureauNum: bureau.num,
        lifePalace: { zhi: ZHI[lifePos], gan: GAN[lifeGan] },
        bodyPalace: { zhi: ZHI[bodyPos] },
        ziweiPos: ZHI[ziweiPos],
        palaces,
        starsByPos
      };
    }
    module.exports = {
      computeChart,
      PALACES,
      ZHI,
      GAN,
      MAIN_STARS,
      STAR_MEANING,
      ELEMENT_BUREAU,
      lifePalaceZhi,
      bodyPalaceZhi,
      ziweiPosition,
      placeMainStars,
      tianfuPosition,
      nayinElement,
      nayinName,
      NAYIN_NAMES,
      yinShouGan
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/play/data.js
var require_data2 = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/play/data.js"(exports, module) {
    var DREAM_SYMBOLS = [
      {
        key: "water",
        name: "\u6C34",
        words: ["\u6C34", "\u6CB3", "\u6D77", "\u6E56", "\u96E8", "\u6E38\u6CF3", "\u6EBA\u6C34", "\u6D2A\u6C34", "\u6D17\u6FA1"],
        image: "\u6C34\u4E3A\u6D41\u52A8\u4E4B\u7269",
        traditional: "\u4F20\u7EDF\u68A6\u4E66\u591A\u4EE5\u6C34\u8C61\u4E3B\u8D22\u4E0E\u60C5\u7EEA\uFF0C\u6C34\u6E05\u5219\u4E8B\u987A\uFF0C\u6C34\u6D4A\u5219\u5FC3\u4E71\u3002",
        psychology: "\u5E38\u89C1\u4E8E\u60C5\u7EEA\u6CE2\u52A8\u671F\uFF0C\u53CD\u6620\u4F60\u5BF9\u5F53\u524D\u5904\u5883\u7684\u9002\u5E94\u72B6\u6001\u3002",
        hint: '\u7559\u610F\u8FD1\u671F\u8BA9\u4F60\u611F\u5230"\u88AB\u6DF9\u6CA1"\u6216"\u88AB\u51B2\u6D17"\u7684\u4E8B\u60C5\u3002'
      },
      {
        key: "fall",
        name: "\u5760\u843D",
        words: ["\u5760\u843D", "\u6389\u4E0B", "\u6454", "\u8DCC", "\u9AD8\u5904", "\u60AC\u5D16", "\u5931\u91CD"],
        image: "\u5931\u91CD\u4E0E\u5931\u63A7\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u8BA4\u4E3A\u4E3B\u5931\u53BB\u638C\u63A7\uFF0C\u5B9C\u68C0\u89C6\u5F53\u524D\u7ACB\u8DB3\u70B9\u3002",
        psychology: "\u591A\u4E0E\u538B\u529B\u3001\u62C5\u5FC3\u5931\u53BB\u5730\u4F4D\u6216\u5B89\u5168\u611F\u6709\u5173\u3002",
        hint: '\u60F3\u4E00\u60F3\u6700\u8FD1\u54EA\u4EF6\u4E8B\u8BA9\u4F60\u89C9\u5F97"\u811A\u4E0B\u4E0D\u7A33"\u3002'
      },
      {
        key: "chase",
        name: "\u8FFD\u8D76",
        words: ["\u8FFD", "\u9003", "\u8DD1", "\u88AB\u8FFD", "\u8EB2", "\u8FFD\u8D76"],
        image: "\u8FFD\u9010\u4E0E\u56DE\u907F\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u8BFB\u4F5C\u6709\u672A\u4E86\u4E4B\u4E8B\u5728\u8EAB\u540E\u63A8\u52A8\u3002",
        psychology: "\u5E38\u53CD\u6620\u56DE\u907F\u578B\u538B\u529B\uFF1A\u6709\u4E8B\u60C5\u88AB\u63A8\u8FDF\u4F46\u4E00\u76F4\u6302\u5FC3\u3002",
        hint: "\u5217\u51FA\u4F60\u5728\u56DE\u907F\u7684\u90A3\u4EF6\u4E8B\uFF0C\u53EA\u505A\u7B2C\u4E00\u6B65\u3002"
      },
      {
        key: "teeth",
        name: "\u7259\u9F7F",
        words: ["\u7259", "\u6389\u7259", "\u7259\u9F7F", "\u7259\u9F7F\u6389"],
        image: "\u7259\u9F7F\u8131\u843D\u4E4B\u8C61",
        traditional: "\u6C11\u95F4\u8BF4\u6CD5\u591A\u4E0E\u4EB2\u4EBA\u6302\u5FF5\u76F8\u8FDE\u3002",
        psychology: "\u5E38\u89C1\u4E8E\u7126\u8651\u4E0E\u81EA\u6211\u5F62\u8C61\u76F8\u5173\u7684\u65F6\u671F\u3002",
        hint: "\u7559\u610F\u8FD1\u671F\u662F\u5426\u5728\u4E3A\u8868\u8FBE\u6216\u5F62\u8C61\u800C\u7D27\u5F20\u3002"
      },
      {
        key: "fly",
        name: "\u98DE\u884C",
        words: ["\u98DE", "\u98DE\u7FD4", "\u98D8", "\u817E\u7A7A", "\u7FC5\u8180"],
        image: "\u5347\u817E\u4E0E\u8D85\u8D8A\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u591A\u8BFB\u4F5C\u5FD7\u5411\u4E0A\u626C\u3001\u5C40\u9762\u5F00\u9614\u3002",
        psychology: "\u5E38\u51FA\u73B0\u5728\u638C\u63A7\u611F\u8F83\u5F3A\u6216\u6E34\u671B\u7A81\u7834\u7684\u9636\u6BB5\u3002",
        hint: "\u8FD9\u4EFD\u8F7B\u76C8\u611F\u6765\u81EA\u54EA\u91CC\uFF1F\u628A\u90A3\u4EFD\u6761\u4EF6\u7559\u4F4F\u3002"
      },
      {
        key: "death",
        name: "\u6B7B\u4EA1",
        words: ["\u6B7B", "\u6B7B\u4EA1", "\u846C\u793C", "\u53BB\u4E16", "\u575F\u5893", "\u68FA\u6750"],
        image: "\u7EC8\u7ED3\u4E0E\u66F4\u66FF\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u89E3\u68A6\u5E76\u4E0D\u76F4\u63A5\u5BF9\u5E94\u51F6\u4E8B\uFF0C\u591A\u8BFB\u4F5C\u65E7\u4E8B\u7ED3\u675F\u3001\u65B0\u5C40\u5F00\u59CB\u3002",
        psychology: "\u5E38\u8C61\u5F81\u67D0\u4E2A\u9636\u6BB5\u6216\u8EAB\u4EFD\u7684\u7ED3\u675F\uFF0C\u662F\u8F6C\u53D8\u7684\u4FE1\u53F7\u3002",
        hint: "\u6700\u8FD1\u6709\u4EC0\u4E48\u6B63\u5728\u7ED3\u675F\uFF1F\u7ED9\u5B83\u4E00\u4E2A\u660E\u786E\u7684\u6536\u5C3E\u3002"
      },
      {
        key: "exam",
        name: "\u8003\u8BD5",
        words: ["\u8003\u8BD5", "\u8003\u573A", "\u8BD5\u5377", "\u7B54\u9898", "\u8FDF\u5230", "\u627E\u4E0D\u5230"],
        image: "\u88AB\u68C0\u9A8C\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u8BFB\u4F5C\u5FC3\u4E2D\u6709\u672A\u5B8C\u6210\u7684\u4EA4\u4EE3\u3002",
        psychology: "\u5E38\u89C1\u4E8E\u81EA\u6211\u8981\u6C42\u9AD8\u3001\u62C5\u5FC3\u8FBE\u4E0D\u5230\u6807\u51C6\u7684\u65F6\u671F\u3002",
        hint: '\u628A"\u6015\u88AB\u68C0\u9A8C"\u7684\u5177\u4F53\u6807\u51C6\u5199\u4E0B\u6765\uFF0C\u770B\u770B\u662F\u5426\u771F\u7684\u90A3\u4E48\u4E25\u3002'
      },
      {
        key: "house",
        name: "\u623F\u5C4B",
        words: ["\u623F\u5B50", "\u5BB6", "\u623F\u95F4", "\u5C4B\u5B50", "\u697C", "\u95E8", "\u7A97"],
        image: "\u5C45\u6240\u4E0E\u5185\u5728\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u4EE5\u5B85\u8C61\u4E3B\u81EA\u8EAB\u72B6\u6001\uFF0C\u623F\u5C4B\u5B8C\u597D\u5219\u5FC3\u5B89\u3002",
        psychology: "\u5E38\u53CD\u6620\u5BF9\u5B89\u5168\u611F\u4E0E\u81EA\u6211\u8FB9\u754C\u7684\u611F\u53D7\u3002",
        hint: "\u68A6\u91CC\u90A3\u95F4\u5C4B\u5B50\u7684\u54EA\u4E00\u5904\u8BA9\u4F60\u5728\u610F\uFF1F"
      },
      {
        key: "animal",
        name: "\u52A8\u7269",
        words: ["\u72D7", "\u732B", "\u86C7", "\u9E1F", "\u9C7C", "\u9A6C", "\u864E", "\u9F20", "\u866B"],
        image: "\u672C\u80FD\u4E0E\u5173\u7CFB\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u6309\u5177\u4F53\u52A8\u7269\u5F52\u7C7B\uFF0C\u591A\u4E0E\u8EAB\u8FB9\u7684\u4EBA\u9645\u5173\u7CFB\u5BF9\u5E94\u3002",
        psychology: "\u5E38\u628A\u5BF9\u67D0\u7C7B\u4EBA\u7684\u611F\u53D7\u6295\u5C04\u5230\u52A8\u7269\u5F62\u8C61\u4E0A\u3002",
        hint: "\u68A6\u4E2D\u7684\u52A8\u7269\u8BA9\u4F60\u8212\u670D\u8FD8\u662F\u8B66\u89C9\uFF1F\u5BF9\u5E94\u5230\u73B0\u5B9E\u91CC\u7684\u4EBA\u3002"
      },
      {
        key: "lost",
        name: "\u8FF7\u8DEF",
        words: ["\u8FF7\u8DEF", "\u627E\u4E0D\u5230", "\u4E22\u4E86", "\u8D70\u5931", "\u964C\u751F"],
        image: "\u5931\u5411\u4E4B\u8C61",
        traditional: "\u4F20\u7EDF\u8BFB\u4F5C\u76EE\u6807\u672A\u660E\u3001\u8DEF\u5F84\u5F85\u5B9A\u3002",
        psychology: "\u5E38\u51FA\u73B0\u5728\u505A\u51B3\u5B9A\u524D\u7684\u72B9\u8C6B\u671F\u3002",
        hint: "\u4F60\u771F\u6B63\u60F3\u627E\u7684\u662F\u4EC0\u4E48\uFF1F\u5148\u7ED9\u5B83\u547D\u540D\u3002"
      }
    ];
    var DREAM_EMOTION = {
      calm: "\u68A6\u4E2D\u60C5\u7EEA\u5E73\u7A33\uFF0C\u8BF4\u660E\u8FD9\u4EF6\u4E8B\u5728\u4F60\u5FC3\u91CC\u5DF2\u88AB\u6D88\u5316\u4E86\u4E00\u90E8\u5206\u3002",
      fear: "\u68A6\u4E2D\u6050\u60E7\u660E\u663E\uFF0C\u8BF4\u660E\u8FD9\u4E2A\u4E3B\u9898\u4ECD\u5728\u7275\u52A8\u4F60\uFF0C\u503C\u5F97\u5355\u72EC\u7559\u65F6\u95F4\u5904\u7406\u3002",
      joy: "\u68A6\u4E2D\u60C5\u7EEA\u8F7B\u5FEB\uFF0C\u8BF4\u660E\u4F60\u5BF9\u8FD9\u4E2A\u65B9\u5411\u6709\u6B63\u5411\u9884\u671F\u3002",
      sad: "\u68A6\u4E2D\u60C5\u7EEA\u4F4E\u843D\uFF0C\u53EF\u80FD\u662F\u67D0\u79CD\u672A\u88AB\u8868\u8FBE\u7684\u9700\u8981\u3002",
      angry: "\u68A6\u4E2D\u60C5\u7EEA\u6FC0\u70C8\uFF0C\u63D0\u793A\u6709\u88AB\u538B\u6291\u7684\u7ACB\u573A\u9700\u8981\u8868\u8FBE\u3002"
    };
    var GLYPH_RADICALS = [
      { chars: "\u6C35\u6C34\u51AB\u96E8", element: "water", name: "\u6C34", trait: "\u6D41\u52A8\u3001\u987A\u52BF", read: "\u5B57\u5F62\u5E26\u6C34\uFF0C\u4E3B\u4E8B\u60C5\u6709\u6D41\u52A8\u53D8\u5316\u7684\u4F59\u5730\u3002" },
      { chars: "\u6728\u8279\u7AF9\u79BE", element: "wood", name: "\u6728", trait: "\u751F\u957F\u3001\u79EF\u7D2F", read: "\u5B57\u5F62\u5E26\u6728\uFF0C\u4E3B\u4E8B\u60C5\u9700\u8981\u65F6\u95F4\u751F\u957F\uFF0C\u4E0D\u5B9C\u50AC\u5FEB\u3002" },
      { chars: "\u706B\u706C\u65E5", element: "fire", name: "\u706B", trait: "\u663E\u626C\u3001\u8FC5\u6377", read: "\u5B57\u5F62\u5E26\u706B\uFF0C\u4E3B\u4E8B\u60C5\u5916\u663E\uFF0C\u8FDB\u5C55\u5BB9\u6613\u88AB\u770B\u89C1\u3002" },
      { chars: "\u571F\u5C71\u77F3\u7530", element: "earth", name: "\u571F", trait: "\u627F\u8F7D\u3001\u7A33\u56FA", read: "\u5B57\u5F62\u5E26\u571F\uFF0C\u4E3B\u4E8B\u60C5\u57FA\u7840\u539A\uFF0C\u53D8\u5316\u7F13\u6162\u4F46\u624E\u5B9E\u3002" },
      { chars: "\u91D1\u9485\u5200\u5202", element: "metal", name: "\u91D1", trait: "\u51B3\u65AD\u3001\u950B\u5229", read: "\u5B57\u5F62\u5E26\u91D1\uFF0C\u4E3B\u4E8B\u60C5\u9700\u8981\u51B3\u65AD\uFF0C\u62D6\u4E45\u53CD\u800C\u4E0D\u5229\u3002" }
    ];
    var STROKE_ELEMENT = ["water", "wood", "fire", "earth", "metal"];
    function strokeCountByRemainder(count) {
      var n = Math.floor(Number(count));
      if (!isFinite(n) || n <= 0) return null;
      var last = n % 10;
      if (last === 1 || last === 6) return "water";
      if (last === 2 || last === 7) return "fire";
      if (last === 3 || last === 8) return "wood";
      if (last === 4 || last === 9) return "metal";
      return "earth";
    }
    var ELEMENT_NAMES = { water: "\u6C34", wood: "\u6728", fire: "\u706B", earth: "\u571F", metal: "\u91D1" };
    var ELEMENT_READ = {
      water: "\u4E94\u884C\u5C5E\u6C34\uFF0C\u4E3B\u53D8\u901A\u4E0E\u987A\u52BF\uFF0C\u4E8B\u60C5\u5B9C\u987A\u4E0D\u5B9C\u9006\u3002",
      wood: "\u4E94\u884C\u5C5E\u6728\uFF0C\u4E3B\u751F\u957F\u4E0E\u79EF\u7D2F\uFF0C\u9700\u8981\u65F6\u95F4\u53D1\u9175\u3002",
      fire: "\u4E94\u884C\u5C5E\u706B\uFF0C\u4E3B\u663E\u626C\u4E0E\u63A8\u8FDB\uFF0C\u5B9C\u5FEB\u4E0D\u5B9C\u62D6\u3002",
      earth: "\u4E94\u884C\u5C5E\u571F\uFF0C\u4E3B\u627F\u8F7D\u4E0E\u7A33\u5B9A\uFF0C\u6839\u57FA\u6BD4\u901F\u5EA6\u91CD\u8981\u3002",
      metal: "\u4E94\u884C\u5C5E\u91D1\uFF0C\u4E3B\u51B3\u65AD\u4E0E\u6536\u655B\uFF0C\u5B9C\u65AD\u4E0D\u5B9C\u7F20\u3002"
    };
    function matchDream(text) {
      var s = String(text || "");
      var hits = [];
      DREAM_SYMBOLS.forEach(function(sym) {
        for (var i = 0; i < sym.words.length; i += 1) {
          if (s.indexOf(sym.words[i]) !== -1) {
            hits.push(sym);
            return;
          }
        }
      });
      return hits;
    }
    var CHAR_ELEMENT_MAP = {
      /* 木 */
      "\u6797": "wood",
      "\u68EE": "wood",
      "\u6811": "wood",
      "\u677E": "wood",
      "\u67CF": "wood",
      "\u67F3": "wood",
      "\u6885": "wood",
      "\u6843": "wood",
      "\u674E": "wood",
      "\u6768": "wood",
      "\u679D": "wood",
      "\u6839": "wood",
      "\u672C": "wood",
      "\u4E1C": "wood",
      "\u6625": "wood",
      /* 水 */
      "\u6CB3": "water",
      "\u6D77": "water",
      "\u6C5F": "water",
      "\u6D0B": "water",
      "\u6CE2": "water",
      "\u6D9B": "water",
      "\u6E05": "water",
      "\u6D69": "water",
      "\u6DA6": "water",
      "\u6EAA": "water",
      /* 火 */
      "\u708E": "fire",
      "\u7131": "fire",
      "\u706F": "fire",
      "\u71C3": "fire",
      "\u7167": "fire",
      "\u660E": "fire",
      "\u65E5": "fire",
      "\u9633": "fire",
      "\u5149": "fire",
      /* 土 */
      "\u5730": "earth",
      "\u5764": "earth",
      "\u57F9": "earth",
      "\u57CE": "earth",
      "\u57FA": "earth",
      "\u5802": "earth",
      "\u58A8": "earth",
      "\u572D": "earth",
      /* 金 */
      "\u950B": "metal",
      "\u94A2": "metal",
      "\u949F": "metal",
      "\u94C1": "metal",
      "\u94ED": "metal",
      "\u9526": "metal",
      "\u94F6": "metal",
      "\u946B": "metal"
    };
    function matchRadical(char) {
      var c = String(char || "").charAt(0);
      if (!c) return null;
      for (var i = 0; i < GLYPH_RADICALS.length; i += 1) {
        if (GLYPH_RADICALS[i].chars.indexOf(c) !== -1) return GLYPH_RADICALS[i];
      }
      var mapped = CHAR_ELEMENT_MAP[c];
      if (mapped) {
        for (var j = 0; j < GLYPH_RADICALS.length; j += 1) {
          if (GLYPH_RADICALS[j].element === mapped) return GLYPH_RADICALS[j];
        }
      }
      var BASE_CHARS = ["\u6728", "\u6C34", "\u706B", "\u571F", "\u91D1"];
      for (var k = 0; k < BASE_CHARS.length; k += 1) {
        if (c !== BASE_CHARS[k] && c.indexOf(BASE_CHARS[k]) !== -1) {
          for (var n = 0; n < GLYPH_RADICALS.length; n += 1) {
            if (GLYPH_RADICALS[n].chars.indexOf(BASE_CHARS[k]) !== -1) return GLYPH_RADICALS[n];
          }
        }
      }
      return null;
    }
    module.exports = {
      DREAM_SYMBOLS,
      DREAM_EMOTION,
      GLYPH_RADICALS,
      STROKE_ELEMENT,
      ELEMENT_NAMES,
      ELEMENT_READ,
      strokeCountByRemainder,
      matchDream,
      matchRadical
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/play/lots.js
var require_lots = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/play/lots.js"(exports, module) {
    var LOT_SIGNS = [
      { no: 1, level: "\u4E0A\u4E0A", title: "\u949F\u79BB\u6210\u9053", poem: "\u5F00\u5929\u8F9F\u5730\u4F5C\u826F\u7F18\uFF0C\u5409\u65E5\u826F\u65F6\u4E07\u7269\u5168\uFF1B\u82E5\u5F97\u6B64\u7B7E\u975E\u5C0F\u53EF\uFF0C\u4EBA\u884C\u5FE0\u6B63\u5E1D\u738B\u5BA3\u3002", read: "\u8D77\u52BF\u987A\u9042\uFF0C\u6761\u4EF6\u5DF2\u7ECF\u9F50\u5907\uFF0C\u9002\u5408\u628A\u51C6\u5907\u597D\u4E86\u7684\u4E8B\u63A8\u51FA\u53BB\u3002" },
      { no: 2, level: "\u4E0B\u4E0B", title: "\u82CF\u79E6\u4E0D\u7B2C", poem: "\u9CB8\u9C7C\u672A\u53D8\u5B88\u6C5F\u6CB3\uFF0C\u4E0D\u53EF\u5347\u817E\u66F4\u671B\u9AD8\uFF1B\u5F02\u65E5\u5CE5\u5D58\u8EAB\u53D8\u5316\uFF0C\u8BB8\u541B\u4E00\u8DC3\u8DF3\u9F99\u95E8\u3002", read: "\u5F53\u4E0B\u65F6\u673A\u672A\u5230\uFF0C\u5148\u5B88\u4F4F\u73B0\u6709\u57FA\u7840\uFF0C\u4E0D\u8981\u6025\u7740\u6269\u5F20\u3002" },
      { no: 3, level: "\u4E2D\u5E73", title: "\u8463\u6C38\u9047\u4ED9", poem: "\u4E34\u98CE\u5192\u96E8\u53BB\u8FD8\u4E61\uFF0C\u6B63\u662F\u5176\u8EAB\u4F3C\u71D5\u513F\uFF1B\u8854\u5F97\u6CE5\u6765\u6B32\u4F5C\u5792\uFF0C\u5230\u5934\u5792\u574F\u590D\u987B\u6CE5\u3002", read: "\u53CD\u590D\u6295\u5165\u4F46\u6536\u6548\u6709\u9650\uFF0C\u9700\u8981\u91CD\u65B0\u786E\u8BA4\u65B9\u5411\u662F\u5426\u503C\u5F97\u3002" },
      { no: 4, level: "\u4E2D\u5E73", title: "\u7389\u83B2\u4F1A\u5341\u670B", poem: "\u5343\u5E74\u53E4\u955C\u590D\u91CD\u5706\uFF0C\u5973\u518D\u6C42\u592B\u7537\u518D\u5A5A\uFF1B\u81EA\u6B64\u95E8\u5EAD\u91CD\u6539\u6362\uFF0C\u66F4\u6DFB\u798F\u7984\u5728\u513F\u5B59\u3002", read: "\u65E7\u7684\u7ED3\u675F\u610F\u5473\u7740\u65B0\u7684\u5F00\u59CB\uFF0C\u91CD\u6574\u4E4B\u540E\u53CD\u800C\u5F00\u9614\u3002" },
      { no: 5, level: "\u4E2D\u4E0B", title: "\u5218\u6668\u9047\u4ED9", poem: "\u4E00\u9504\u6398\u5730\u8981\u6C42\u6CC9\uFF0C\u52AA\u529B\u6C42\u4E4B\u5F97\u6700\u5148\uFF1B\u65E0\u610F\u4FC4\u7136\u9047\u77E5\u5DF1\uFF0C\u76F8\u9022\u643A\u624B\u4E0A\u9752\u5929\u3002", read: "\u523B\u610F\u6C42\u672A\u5FC5\u5F97\uFF0C\u53CD\u800C\u5728\u65E0\u610F\u4E4B\u95F4\u9047\u5230\u52A9\u529B\u3002" },
      { no: 6, level: "\u4E2D\u5E73", title: "\u4EC1\u8D35\u9047\u4E3B", poem: "\u6295\u8EAB\u5CA9\u4E0B\u9972\u4E8E\u83DF\uFF0C\u987B\u662F\u8FD8\u4ED6\u5927\u4E08\u592B\uFF1B\u820D\u5DF1\u4E5F\u5E94\u96BE\u518D\u5F97\uFF0C\u884C\u4EBA\u7ECF\u6B64\u5FC5\u8E0C\u8E87\u3002", read: "\u5F53\u524D\u9700\u8981\u53D6\u820D\uFF0C\u4ED8\u51FA\u4E4B\u540E\u624D\u77E5\u503C\u4E0D\u503C\u5F97\u3002" },
      { no: 7, level: "\u4E0B\u4E0B", title: "\u82CF\u5A18\u8D70\u96BE", poem: "\u5954\u6CE2\u963B\u9694\u91CD\u91CD\u9669\uFF0C\u66F4\u906D\u5927\u9669\u53C8\u9022\u707E\uFF1B\u82E5\u5F97\u8D35\u4EBA\u6765\u6307\u5F15\uFF0C\u6B64\u8EAB\u7EC8\u662F\u51FA\u5C18\u57C3\u3002", read: "\u963B\u529B\u53E0\u52A0\uFF0C\u5355\u6253\u72EC\u6597\u5403\u529B\uFF0C\u5B9C\u4E3B\u52A8\u501F\u52A9\u5916\u90E8\u529B\u91CF\u3002" },
      { no: 8, level: "\u4E0A\u4E0A", title: "\u59DA\u80FD\u9047\u4ED9", poem: "\u8302\u6797\u677E\u67CF\u6B63\u5174\u65FA\uFF0C\u96E8\u96EA\u98CE\u971C\u603B\u4E0D\u6467\uFF1B\u5F02\u65E5\u5FFD\u7136\u6210\u5927\u7528\uFF0C\u529F\u540D\u6210\u5C31\u680B\u6881\u6750\u3002", read: "\u57FA\u7840\u624E\u5B9E\uFF0C\u77ED\u671F\u6CE2\u52A8\u4E0D\u5F71\u54CD\u957F\u671F\u8D70\u5411\u3002" },
      { no: 9, level: "\u4E2D\u5E73", title: "\u5B54\u660E\u70B9\u5C06", poem: "\u76F4\u4E0A\u91CD\u697C\u53BB\u85CF\u8EAB\uFF0C\u56DB\u56F4\u8346\u68D8\u7ED5\u4E3A\u6797\uFF1B\u5929\u9AD8\u541B\u547D\u957F\u548C\u77ED\uFF0C\u5F97\u6069\u590D\u5931\u518D\u601D\u5BFB\u3002", read: "\u770B\u4F3C\u9AD8\u5904\u7684\u9009\u62E9\u672A\u5FC5\u5B89\u7A33\uFF0C\u5148\u770B\u6E05\u5468\u56F4\u6761\u4EF6\u3002" },
      { no: 10, level: "\u4E2D\u5E73", title: "\u5E9E\u6D93\u89C2\u9635", poem: "\u77F3\u85CF\u65E0\u4EF7\u7389\u548C\u73CD\uFF0C\u53EA\u7BA1\u4ED6\u4E61\u5916\u5BA2\u5BFB\uFF1B\u5B9B\u5982\u6301\u706F\u66F4\u89C5\u706B\uFF0C\u4E0D\u5982\u6536\u62FE\u6789\u52B3\u5FC3\u3002", read: "\u7B54\u6848\u53EF\u80FD\u5C31\u5728\u624B\u8FB9\uFF0C\u4E0D\u5FC5\u8FDC\u6C42\u3002" },
      { no: 11, level: "\u4E0A\u4E0A", title: "\u4E66\u8350\u59DC\u7EF4", poem: "\u6B32\u6C42\u80DC\u4E8B\u53EF\u975E\u5E38\uFF0C\u4E89\u5948\u4EB2\u59FB\u65E5\u6682\u5FD9\uFF1B\u5230\u5934\u5FC5\u7ADF\u6210\u9E7F\u7BAD\uFF0C\u8D35\u4EBA\u6307\u5F15\u8D35\u4EBA\u4E61\u3002", read: "\u5173\u952E\u5904\u4F1A\u6709\u5F15\u8350\uFF0C\u7559\u610F\u8EAB\u8FB9\u613F\u610F\u642D\u6865\u7684\u4EBA\u3002" },
      { no: 12, level: "\u4E2D\u5E73", title: "\u6B66\u5409\u9047\u5E08", poem: "\u5426\u53BB\u6CF0\u6765\u54AB\u5C3A\u95F4\uFF0C\u6682\u4EA4\u541B\u5B50\u51FA\u4E8E\u5C71\uFF1B\u82E5\u9022\u864E\u5154\u4F73\u97F3\u62A5\uFF0C\u7ACB\u5FD7\u5FD9\u4E2D\u4E8B\u5373\u95F2\u3002", read: "\u8F6C\u6298\u5DF2\u8FD1\uFF0C\u5148\u628A\u624B\u4E0A\u7684\u4E8B\u7406\u987A\u3002" },
      { no: 13, level: "\u4E2D\u5E73", title: "\u7F57\u901A\u62DC\u5E05", poem: "\u81EA\u5C0F\u751F\u8EAB\u5BCC\u8D35\u5BB6\uFF0C\u773C\u524D\u4E07\u4E8B\u603B\u5962\u534E\uFF1B\u8981\u541B\u8D50\u53D7\u91D1\u9C7C\u888B\uFF0C\u56DB\u6D77\u4F20\u540D\u8DB3\u53EF\u5938\u3002", read: "\u5DF2\u6709\u7684\u6761\u4EF6\u4E0D\u9519\uFF0C\u4F46\u9700\u8981\u4E00\u6B21\u516C\u5F00\u7684\u786E\u8BA4\u3002" },
      { no: 14, level: "\u4E0B\u4E0B", title: "\u5B50\u7259\u5F03\u5B98", poem: "\u5B9B\u5982\u4ED9\u9E64\u51FA\u51E1\u7B3C\uFF0C\u8131\u5F97\u51E1\u7B3C\u8DEF\u8DEF\u901A\uFF1B\u5357\u5317\u4E1C\u897F\u65E0\u963B\u9694\uFF0C\u4EFB\u541B\u76F4\u4E0A\u4E5D\u9704\u5BAB\u3002", read: "\u56F0\u5C40\u9700\u8981\u4E3B\u52A8\u8DF3\u51FA\uFF0C\u7559\u4E0B\u53EA\u4F1A\u539F\u5730\u6D88\u8017\u3002" },
      { no: 15, level: "\u4E2D\u5E73", title: "\u82CF\u79E6\u5F97\u5FD7", poem: "\u884C\u4EBA\u5F97\u610F\u9A6C\u8E44\u8F7B\uFF0C\u4E00\u65E5\u770B\u5C3D\u957F\u5B89\u82B1\uFF1B\u6625\u98CE\u5F97\u610F\u987B\u5E38\u5728\uFF0C\u83AB\u5F85\u4E34\u671F\u7A7A\u53F9\u55DF\u3002", read: "\u987A\u5229\u65F6\u8981\u628A\u8282\u594F\u5B9A\u4E0B\u6765\uFF0C\u522B\u7B49\u5230\u56DE\u843D\u624D\u8865\u6551\u3002" },
      { no: 16, level: "\u4E0A\u4E0A", title: "\u53F6\u68A6\u718A\u671D\u5E1D", poem: "\u6101\u7709\u601D\u8651\u6682\u65F6\u5F00\uFF0C\u542F\u51FA\u4E91\u9704\u559C\u65E5\u6765\uFF1B\u5B9B\u5982\u7CAA\u571F\u4E2D\u85CF\u7389\uFF0C\u826F\u5320\u51FA\u6765\u5FC5\u7528\u88C1\u3002", read: "\u88AB\u4F4E\u4F30\u7684\u4EF7\u503C\u4F1A\u663E\u73B0\uFF0C\u7B49\u5F85\u5408\u9002\u7684\u573A\u5408\u3002" },
      { no: 17, level: "\u4E2D\u5E73", title: "\u674E\u65AF\u9057\u836F\u6740\u97E9\u975E", poem: "\u83AB\u542C\u95F2\u8A00\u4E0E\u662F\u975E\uFF0C\u6668\u660F\u53EA\u597D\u5FF5\u963F\u5F25\uFF1B\u82E5\u5C06\u5FC3\u7EEA\u4E71\u4EA4\u611F\uFF0C\u80CC\u540E\u7A7A\u52B3\u53D7\u6298\u78E8\u3002", read: "\u5916\u754C\u7684\u6742\u97F3\u4F1A\u5E72\u6270\u5224\u65AD\uFF0C\u5148\u628A\u6CE8\u610F\u529B\u6536\u56DE\u6765\u3002" },
      { no: 18, level: "\u4E0A\u4E0A", title: "\u66F9\u56FD\u8205\u4E3A\u4ED9", poem: "\u91D1\u4E4C\u897F\u5760\u5154\u4E1C\u5347\uFF0C\u65E5\u591C\u5FAA\u73AF\u81F3\u53E4\u4ECA\uFF1B\u50E7\u9053\u5F97\u77E5\u65E0\u4E0D\u5229\uFF0C\u58EB\u519C\u5DE5\u5546\u5404\u4ECE\u5FC3\u3002", read: "\u5404\u884C\u5176\u9053\uFF0C\u6309\u81EA\u5DF1\u7684\u8DEF\u5F84\u8D70\u53CD\u800C\u987A\u3002" },
      { no: 19, level: "\u4E2D\u5E73", title: "\u5B50\u4EEA\u5C01\u738B", poem: "\u6025\u6C34\u6EE9\u5934\u653E\u8239\u5F52\uFF0C\u98CE\u6CE2\u4F5C\u6D6A\u6B32\u4F55\u4E3A\uFF1B\u82E5\u8981\u5B89\u7136\u6C42\u7A33\u9759\uFF0C\u7B49\u5F85\u6D6A\u9759\u8FC7\u6B64\u5371\u3002", read: "\u773C\u524D\u6C34\u6025\uFF0C\u7B49\u98CE\u5E73\u518D\u52A8\u6BD4\u786C\u95EF\u66F4\u7A33\u3002" },
      { no: 20, level: "\u4E0B\u4E0B", title: "\u59DC\u592A\u516C\u9047\u6587\u738B", poem: "\u5F53\u6625\u4E45\u96E8\u559C\u5F00\u6674\uFF0C\u7389\u5154\u91D1\u4E4C\u6E10\u6E10\u660E\uFF1B\u65E7\u4E8B\u6D88\u6563\u65B0\u4E8B\u9042\uFF0C\u770B\u770B\u4E00\u8DF3\u8FC7\u9F99\u95E8\u3002", read: "\u957F\u4E45\u7684\u963B\u6EDE\u6B63\u5728\u89E3\u9664\uFF0C\u8F6C\u673A\u5728\u773C\u524D\u3002" },
      { no: 21, level: "\u4E0A\u4E0A", title: "\u674E\u65E6\u9F99\u51E4\u914D\u5408", poem: "\u9634\u9633\u9053\u5408\u603B\u7531\u5929\uFF0C\u5973\u5AC1\u7537\u5A5A\u559C\u504E\u7136\uFF1B\u4F46\u89C1\u9F99\u86C7\u76F8\u4F1A\u5408\uFF0C\u718A\u7F74\u5165\u68A6\u4E50\u56E2\u5706\u3002", read: "\u6761\u4EF6\u81EA\u7136\u800C\u7136\u5730\u51D1\u9F50\uFF0C\u4E0D\u5FC5\u5F3A\u6C42\u3002" },
      { no: 22, level: "\u4E2D\u5E73", title: "\u516D\u90CE\u9022\u6551", poem: "\u65F1\u65F6\u7530\u91CC\u7686\u67AF\u69C1\uFF0C\u8C22\u5929\u7518\u96E8\u843D\u6DCB\u6DCB\uFF1B\u82B1\u679C\u8349\u6728\u7686\u6DA6\u6CFD\uFF0C\u59CB\u77E5\u4E00\u96E8\u503C\u5343\u91D1\u3002", read: "\u5173\u952E\u5904\u7684\u52A9\u529B\u4F1A\u626D\u8F6C\u5C40\u9762\u3002" },
      { no: 23, level: "\u4E2D\u5E73", title: "\u6000\u5FB7\u62DB\u4EB2", poem: "\u6B32\u6273\u4ED9\u6842\u5165\u87FE\u5BAB\uFF0C\u5C82\u8651\u5929\u95E8\u4E0D\u4EFB\u541B\uFF1B\u5FFD\u9047\u4E00\u822C\u97F3\u4FE1\u597D\uFF0C\u4EBA\u4EBA\u7686\u7B11\u5CAD\u5934\u4E91\u3002", read: "\u76EE\u6807\u867D\u9AD8\uFF0C\u4F46\u8DEF\u5F84\u5DF2\u7ECF\u51FA\u73B0\u3002" },
      { no: 24, level: "\u4E0A\u4E0A", title: "\u5546\u5C71\u56DB\u7693", poem: "\u4E00\u5F97\u4E00\u5931\u672C\u5BFB\u5E38\uFF0C\u4E14\u628A\u5FC3\u7530\u79CD\u5584\u79E7\uFF1B\u53EA\u5F85\u6625\u6765\u82B1\u81EA\u53D1\uFF0C\u4E00\u756A\u8F9B\u82E6\u4E00\u756A\u9999\u3002", read: "\u8D77\u4F0F\u662F\u5E38\u6001\uFF0C\u628A\u57FA\u7840\u505A\u624E\u5B9E\uFF0C\u7ED3\u679C\u4F1A\u81EA\u7136\u51FA\u73B0\u3002" }
    ];
    var LEVEL_ORDER = ["\u4E0A\u4E0A", "\u4E0A", "\u4E2D\u5E73", "\u4E2D\u4E0B", "\u4E0B\u4E0B"];
    function getSign(no) {
      var n = Math.floor(Number(no));
      if (!isFinite(n)) return null;
      for (var i = 0; i < LOT_SIGNS.length; i += 1) {
        if (LOT_SIGNS[i].no === n) return LOT_SIGNS[i];
      }
      return null;
    }
    function listSigns() {
      return LOT_SIGNS.slice();
    }
    module.exports = {
      LOT_SIGNS,
      LEVEL_ORDER,
      getSign,
      listSigns
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/play/index.js
var require_play = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/play/index.js"(exports, module) {
    var data = require_data2();
    var lots = require_lots();
    var nameStrokes = require_strokes();
    function fallbackDreamItems(s, emoKey) {
      var bits = [];
      if (/朋友|同学|老师|同事|家人|父母|妈妈|爸爸|孩子|陌生|他|她/.test(s)) bits.push("\u4EBA\u548C\u5173\u7CFB");
      if (/跑|追|逃|飞|跳|掉|落|走|爬|游/.test(s)) bits.push("\u79FB\u52A8\u4E0E\u8FFD\u9010");
      if (/考试|迟到|工作|上班|面试|开会|演讲|忘|找不到|做错/.test(s)) bits.push("\u88AB\u68C0\u9A8C\u7684\u538B\u529B");
      if (/手机|消息|电话|屏幕|微信/.test(s)) bits.push("\u8BAF\u606F\u4E0E\u8054\u7CFB");
      if (/吃|饭|食物|水果|肉|饿/.test(s)) bits.push("\u996E\u98DF\u4E0E\u6EE1\u8DB3");
      if (/家|房子|房间|学校|教室|公司|车站|路/.test(s)) bits.push("\u573A\u6240\u4E0E\u5F52\u5C5E");
      var excerpt = s.length > 30 ? s.slice(0, 30) + "\u2026" : s;
      var clue = bits.length ? "\u8FD9\u6BB5\u68A6\u91CC\u51FA\u73B0\u4E86\u300C" + bits.join("\u300D\u300C") + "\u300D\u7684\u7EBF\u7D22\u3002" : "\u8FD9\u6BB5\u68A6\u66F4\u50CF\u4E00\u6BB5\u8FDE\u7EED\u7684\u60C5\u7EEA\u7247\u6BB5\uFF0C\u573A\u666F\u600E\u4E48\u5207\u6362\uFF0C\u6BD4\u627E\u4E00\u4E2A\u56FA\u5B9A\u7269\u8C61\u66F4\u503C\u5F97\u770B\u3002";
      return [
        {
          title: "\u60C5\u7EEA\u5E95\u8272",
          body: (data.DREAM_EMOTION[emoKey] || "") + clue + "\u4F60\u5199\u7684\u662F\u300C" + excerpt + "\u300D\u3002\u5148\u4E0D\u6025\u7740\u7ED9\u5B83\u5B9A\u610F\u601D\uFF0C\u60F3\u60F3\u9192\u6765\u65F6\u8EAB\u4F53\u6700\u660E\u663E\u7684\u611F\u53D7\u3002",
          evidence: "\u63CF\u8FF0 " + s.length + " \u5B57 \xB7 \u4ECE\u4F60\u9009\u7684\u60C5\u7EEA\u8BFB\u8D77",
          psyc: "\u68A6\u5E38\u628A\u767D\u5929\u7684\u6CE8\u610F\u529B\u3001\u62C5\u5FC3\u548C\u671F\u5F85\u91CD\u65B0\u62FC\u5728\u4E00\u8D77\uFF0C\u4E0D\u4E00\u5B9A\u9010\u5B57\u5BF9\u5E94\u73B0\u5B9E\u3002",
          hint: "\u68A6\u91CC\u6700\u6E05\u695A\u7684\u4E00\u4E2A\u753B\u9762\uFF0C\u8BA9\u4F60\u60F3\u8D77\u6700\u8FD1\u54EA\u4EF6\u4E8B\uFF1F"
        },
        {
          title: "\u9192\u540E\u53EF\u4EE5\u505A\u7684",
          body: "\u628A\u68A6\u5F53\u6210\u60C5\u7EEA\u7684\u63D0\u793A\uFF0C\u800C\u4E0D\u662F\u73B0\u5B9E\u7684\u7ED3\u8BBA\uFF1A\u8BB0\u4E0B\u6700\u6E05\u695A\u7684\u4E00\u4E24\u4E2A\u753B\u9762\uFF0C\u518D\u6311\u4E00\u4EF6\u73B0\u5B9E\u4E2D\u80FD\u5904\u7406\u7684\u5C0F\u4E8B\u53BB\u505A\uFF0C\u6BD4\u53CD\u590D\u731C\u68A6\u66F4\u6709\u7528\u3002",
          evidence: "\u53EF\u56DE\u770B\u7684\u7EBF\u7D22 \xB7 " + excerpt,
          psyc: "\u540C\u4E00\u4E2A\u68A6\u91CD\u590D\u51FA\u73B0\u65F6\uFF0C\u901A\u5E38\u8BF4\u660E\u6700\u8FD1\u6709\u67D0\u4E2A\u4E3B\u9898\u8FD8\u6CA1\u88AB\u597D\u597D\u5B89\u653E\u3002",
          hint: "\u5982\u679C\u5B83\u53CD\u590D\u51FA\u73B0\u6216\u8BA9\u4F60\u6301\u7EED\u4E0D\u5B89\uFF0C\u53EF\u4EE5\u548C\u4FE1\u4EFB\u7684\u4EBA\u804A\u804A\u3002"
        }
      ];
    }
    function readDream(text, emotion) {
      var s = String(text || "").trim();
      if (s.length < 4) return null;
      var hits = data.matchDream(s);
      var emoKey = data.DREAM_EMOTION[emotion] ? emotion : "calm";
      var items = [];
      if (hits.length) {
        hits.slice(0, 3).forEach(function(sym) {
          items.push({
            title: sym.name,
            body: sym.traditional,
            evidence: "\u6587\u4E2D\u51FA\u73B0\u300C" + sym.words.filter(function(w) {
              return s.indexOf(w) !== -1;
            })[0] + "\u300D",
            psyc: sym.psychology,
            hint: sym.hint
          });
        });
      } else {
        items = fallbackDreamItems(s, emoKey);
      }
      return {
        kind: "dream",
        text: s,
        emotion: emoKey,
        emotionText: data.DREAM_EMOTION[emoKey],
        items
      };
    }
    function readGlyph(char, strokes) {
      var c = String(char || "").trim();
      if (!c) return null;
      if (c.length > 2) return null;
      var radical = data.matchRadical(c);
      var strokeNum = Math.floor(Number(strokes));
      var hasStroke = isFinite(strokeNum) && strokeNum > 0;
      var autoStroke = false;
      if (!hasStroke) {
        var found = nameStrokes.strokeOf(c.charAt(0));
        if (found > 0) {
          strokeNum = found;
          hasStroke = true;
          autoStroke = true;
        }
      }
      var element = hasStroke ? data.strokeCountByRemainder(strokeNum) : null;
      var items = [];
      if (radical) {
        items.push({
          title: "\u90E8\u9996\u5F52\u7C7B",
          body: radical.read,
          evidence: "\u300C" + c + "\u300D\u5C5E" + radical.name + "\u90E8",
          trait: radical.trait
        });
      }
      if (element) {
        items.push({
          title: "\u7B14\u753B\u4E94\u884C",
          body: data.ELEMENT_READ[element] || "",
          evidence: (autoStroke ? "\u5B57\u5178 " : "") + strokeNum + " \u753B \xB7 \u6CB3\u56FE\u6570\u5F52" + data.ELEMENT_NAMES[element],
          trait: ""
        });
      }
      if (!items.length) {
        items.push({
          title: "\u672A\u5F52\u7C7B",
          body: "\u8BE5\u5B57\u4E0D\u5728\u5E38\u7528\u90E8\u9996\u8868\u5185\uFF0C\u53EF\u8865\u586B\u7B14\u753B\u6570\u770B\u4E94\u884C\u5F52\u7C7B\u3002",
          evidence: "\u300C" + c + "\u300D",
          trait: ""
        });
      }
      return {
        kind: "glyph",
        char: c,
        radicalName: radical ? radical.name : "",
        elementName: element ? data.ELEMENT_NAMES[element] : "",
        items
      };
    }
    function readLot(no) {
      var sign = lots.getSign(no);
      if (!sign) return null;
      return {
        kind: "lot",
        no: sign.no,
        level: sign.level,
        title: sign.title,
        poem: sign.poem,
        read: sign.read,
        total: lots.LOT_SIGNS.length
      };
    }
    var JIAOBEI_KINDS = {
      sheng: { name: "\u5723\u7B4A", meaning: "\u4E00\u5E73\u4E00\u51F8", read: "\u4F20\u7EDF\u8BFB\u4F5C\u5E94\u5141\uFF0C\u4E8B\u60C5\u6709\u63A8\u8FDB\u7684\u7A7A\u95F4\u3002" },
      xiao: { name: "\u7B11\u7B4A", meaning: "\u4E24\u5E73", read: "\u4F20\u7EDF\u8BFB\u4F5C\u795E\u660E\u672A\u660E\u793A\uFF0C\u5E38\u89E3\u4E3A\u95EE\u9898\u672C\u8EAB\u8FD8\u4E0D\u591F\u6E05\u695A\u3002" },
      yin: { name: "\u9634\u7B4A", meaning: "\u4E24\u51F8", read: "\u4F20\u7EDF\u8BFB\u4F5C\u672A\u5141\uFF0C\u5E38\u89E3\u4E3A\u5F53\u4E0B\u6761\u4EF6\u4E0D\u652F\u6301\u3002" }
    };
    function readJiaobei(results) {
      if (!Array.isArray(results) || results.length !== 3) return null;
      var valid = results.filter(function(r) {
        return JIAOBEI_KINDS[r];
      });
      if (valid.length !== 3) return null;
      var shengCount = valid.filter(function(r) {
        return r === "sheng";
      }).length;
      var yinCount = valid.filter(function(r) {
        return r === "yin";
      }).length;
      var xiaoCount = valid.filter(function(r) {
        return r === "xiao";
      }).length;
      var summary;
      if (shengCount === 3) summary = "\u4E09\u63B7\u7686\u5723\uFF0C\u4F20\u7EDF\u4E0A\u89C6\u4E3A\u660E\u786E\u5E94\u5141\u3002";
      else if (shengCount === 2) summary = "\u4E24\u5723\u4E00\u5F02\uFF0C\u503E\u5411\u5E94\u5141\uFF0C\u4F46\u4ECD\u6709\u6761\u4EF6\u5F85\u786E\u8BA4\u3002";
      else if (shengCount === 1) summary = "\u4E00\u5723\u4E24\u5F02\uFF0C\u6001\u5EA6\u4E0D\u660E\uFF0C\u5B9C\u518D\u786E\u8BA4\u6240\u6C42\u3002";
      else if (xiaoCount >= 2) summary = "\u591A\u6B21\u7B11\u7B4A\uFF0C\u4F20\u7EDF\u89E3\u4E3A\u6240\u95EE\u4E0D\u6E05\uFF0C\u5B9C\u91CD\u65B0\u63D0\u95EE\u3002";
      else if (yinCount >= 2) summary = "\u591A\u6B21\u9634\u7B4A\uFF0C\u4F20\u7EDF\u89E3\u4E3A\u5F53\u4E0B\u672A\u83B7\u652F\u6301\u3002";
      else summary = "\u4E09\u63B7\u5404\u5F02\uFF0C\u4F20\u7EDF\u89E3\u4E3A\u65F6\u673A\u672A\u5B9A\u3002";
      return {
        kind: "jiaobei",
        results: valid,
        shengCount,
        xiaoCount,
        yinCount,
        summary,
        detail: valid.map(function(r, i) {
          return {
            index: i + 1,
            key: r,
            name: JIAOBEI_KINDS[r].name,
            meaning: JIAOBEI_KINDS[r].meaning,
            read: JIAOBEI_KINDS[r].read
          };
        })
      };
    }
    module.exports = {
      readDream,
      readGlyph,
      readLot,
      readJiaobei,
      JIAOBEI_KINDS,
      DREAM_EMOTION: data.DREAM_EMOTION,
      LOT_SIGNS: lots.LOT_SIGNS
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/datepick/jianchu.js
var require_jianchu = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/datepick/jianchu.js"(exports, module) {
    var cast = require_cast();
    var solarTerms = require_solar_terms();
    var JIANCHU = ["\u5EFA", "\u9664", "\u6EE1", "\u5E73", "\u5B9A", "\u6267", "\u7834", "\u5371", "\u6210", "\u6536", "\u5F00", "\u95ED"];
    var ZHI = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
    var JIANCHU_DETAIL = {
      "\u5EFA": {
        level: "\u5E73",
        good: "\u51FA\u884C\u3001\u8D74\u4EFB\u3001\u7948\u798F\u3001\u8425\u9020",
        bad: "\u5AC1\u5A36\u3001\u52A8\u571F\u3001\u6398\u4E95",
        note: "\u65FA\u5EFA\u4E4B\u6C14\uFF0C\u5B9C\u5F00\u521B\u6027\u8D28\u7684\u4E8B\u3002"
      },
      "\u9664": {
        level: "\u5409",
        good: "\u5AC1\u5A36\u3001\u5F00\u5E02\u3001\u626B\u820D\u3001\u7597\u75C5",
        bad: "\u8FDC\u884C\u3001\u8D74\u4EFB",
        note: "\u53BB\u9664\u65E7\u7269\u4E4B\u8C61\uFF0C\u5B9C\u6E05\u7406\u4E0E\u9664\u65E7\u3002"
      },
      "\u6EE1": {
        level: "\u5E73",
        good: "\u4FEE\u4ED3\u3001\u7EB3\u8D22\u3001\u683D\u79CD\u3001\u5F00\u5E02",
        bad: "\u5AC1\u5A36\u3001\u670D\u836F\u3001\u8D74\u4EFB",
        note: "\u5145\u76C8\u4E4B\u8C61\uFF0C\u5B9C\u6536\u7EB3\u4E0D\u5B9C\u53D1\u6563\u3002"
      },
      "\u5E73": {
        level: "\u4E2D",
        good: "\u4FEE\u9970\u57A3\u5899\u3001\u5E73\u6CBB\u9053\u6D82",
        bad: "\u8BF8\u4E8B\u4E0D\u5B9C\u5927\u529E",
        note: "\u5E73\u5E38\u4E4B\u65E5\uFF0C\u4F5C\u4E8B\u5E73\u5E38\u3002"
      },
      "\u5B9A": {
        level: "\u5409",
        good: "\u51A0\u5E26\u3001\u5AC1\u5A36\u3001\u5B89\u5E8A\u3001\u4FEE\u9020",
        bad: "\u8BC9\u8BBC\u3001\u51FA\u884C",
        note: "\u5B89\u5B9A\u4E4B\u8C61\uFF0C\u5B9C\u5B9A\u4E0B\u4E0D\u518D\u6539\u52A8\u7684\u4E8B\u3002"
      },
      "\u6267": {
        level: "\u5E73",
        good: "\u6355\u6349\u3001\u7EB3\u755C\u3001\u4FEE\u9020",
        bad: "\u5F00\u5E02\u3001\u8FDC\u884C\u3001\u5AC1\u5A36",
        note: "\u6267\u6301\u4E4B\u8C61\uFF0C\u5B9C\u5B88\u6210\u4E0D\u5B9C\u5F00\u8F9F\u3002"
      },
      "\u7834": {
        level: "\u5FCC",
        good: "\u7834\u5C4B\u574F\u57A3\u3001\u7597\u75C5",
        bad: "\u5AC1\u5A36\u3001\u5F00\u5E02\u3001\u52A8\u571F\u3001\u8FDC\u884C",
        note: "\u7834\u8D25\u4E4B\u8C61\uFF0C\u9664\u7834\u9664\u7C7B\u5916\u4E0D\u5B9C\u7528\u4E8B\u3002"
      },
      "\u5371": {
        level: "\u5FCC",
        good: "\u5B89\u5E8A\u3001\u796D\u7940",
        bad: "\u767B\u9AD8\u3001\u51FA\u884C\u3001\u5AC1\u5A36",
        note: "\u9AD8\u5371\u4E4B\u8C61\uFF0C\u5B9C\u8C28\u614E\u4E0D\u5B9C\u5192\u9669\u3002"
      },
      "\u6210": {
        level: "\u5409",
        good: "\u5F00\u5E02\u3001\u5AC1\u5A36\u3001\u5165\u5B66\u3001\u5165\u5B85",
        bad: "\u8BC9\u8BBC\u3001\u7834\u571F",
        note: "\u6210\u4E8B\u4E4B\u8C61\uFF0C\u8BF8\u4E8B\u7686\u5B9C\u3002"
      },
      "\u6536": {
        level: "\u5E73",
        good: "\u7EB3\u8D22\u3001\u8FDB\u4EBA\u53E3\u3001\u6355\u6349",
        bad: "\u5F00\u5E02\u3001\u51FA\u884C\u3001\u5AC1\u5A36",
        note: "\u6536\u655B\u4E4B\u8C61\uFF0C\u5B9C\u6536\u4E0D\u5B9C\u653E\u3002"
      },
      "\u5F00": {
        level: "\u5409",
        good: "\u5F00\u5E02\u3001\u51FA\u884C\u3001\u52A8\u571F\u3001\u5AC1\u5A36",
        bad: "\u57CB\u846C\u3001\u653E\u6C34",
        note: "\u5F00\u542F\u4E4B\u8C61\uFF0C\u8BF8\u4E8B\u7686\u5B9C\u3002"
      },
      "\u95ED": {
        level: "\u5FCC",
        good: "\u57CB\u846C\u3001\u7B51\u5824\u3001\u8865\u57A3",
        bad: "\u5F00\u5E02\u3001\u51FA\u884C\u3001\u5AC1\u5A36\u3001\u52A8\u571F",
        note: "\u95ED\u585E\u4E4B\u8C61\uFF0C\u5B9C\u85CF\u4E0D\u5B9C\u663E\u3002"
      }
    };
    var SUBJECT_MATCH = {
      move: { name: "\u642C\u5BB6\u5165\u5B85", good: ["\u6210", "\u5F00", "\u5B9A", "\u9664"], bad: ["\u7834", "\u5371", "\u95ED"] },
      wedding: { name: "\u7ED3\u5A5A", good: ["\u6210", "\u5F00", "\u5B9A", "\u9664"], bad: ["\u7834", "\u5371", "\u6EE1", "\u95ED"] },
      open: { name: "\u5F00\u4E1A", good: ["\u6210", "\u5F00", "\u6EE1"], bad: ["\u7834", "\u5371", "\u95ED", "\u6267"] },
      build: { name: "\u52A8\u571F\u4FEE\u9020", good: ["\u5EFA", "\u5B9A", "\u6210"], bad: ["\u7834", "\u5371", "\u95ED"] },
      travel: { name: "\u51FA\u884C", good: ["\u5EFA", "\u5F00", "\u6210"], bad: ["\u7834", "\u5371", "\u95ED"] },
      sign: { name: "\u7B7E\u7EA6\u5408\u4F5C", good: ["\u5B9A", "\u6210", "\u5F00"], bad: ["\u7834", "\u5371", "\u6267"] }
    };
    function pad(n) {
      return n < 10 ? "0" + n : "" + n;
    }
    function dayZhiIndex(year, month, day) {
      var base = Date.UTC(2e3, 0, 7);
      var cur = Date.UTC(year, month - 1, day);
      if (!isFinite(base) || !isFinite(cur)) return -1;
      var diff = Math.round((cur - base) / 864e5);
      return (diff % 12 + 12) % 12;
    }
    function jianchuOf(year, month, day, hour) {
      var dz = dayZhiIndex(year, month, day);
      if (dz < 0) return null;
      var monthZhi;
      if (typeof hour === "number" && isFinite(hour)) {
        monthZhi = solarTerms.getMonthPillarMonth(year, month, day, hour, 0);
      } else {
        monthZhi = solarTerms.getMonthPillarMonth(year, month, day);
      }
      if (typeof monthZhi !== "number" || monthZhi < 0) return null;
      var step = ((dz - monthZhi) % 12 + 12) % 12;
      var name = JIANCHU[step];
      return {
        name,
        zhi: ZHI[dz],
        monthZhi: ZHI[monthZhi],
        detail: JIANCHU_DETAIL[name]
      };
    }
    function pickDates(subjectKey, startDate, endDate) {
      var match = SUBJECT_MATCH[subjectKey];
      if (!match) return null;
      var start = parseDate(startDate);
      var end = parseDate(endDate);
      if (!start || !end) return null;
      var startTs = Date.UTC(start.y, start.m - 1, start.d);
      var endTs = Date.UTC(end.y, end.m - 1, end.d);
      if (endTs < startTs) return null;
      var spanDays = Math.round((endTs - startTs) / 864e5);
      if (spanDays > 60) spanDays = 60;
      var items = [];
      for (var i = 0; i <= spanDays; i += 1) {
        var ts = startTs + i * 864e5;
        var d = new Date(ts);
        var y = d.getUTCFullYear();
        var mo = d.getUTCMonth() + 1;
        var da = d.getUTCDate();
        var jc = jianchuOf(y, mo, da, 12);
        if (!jc) continue;
        var score;
        if (match.good.indexOf(jc.name) !== -1) score = 2;
        else if (match.bad.indexOf(jc.name) !== -1) score = 0;
        else score = 1;
        items.push({
          date: y + "-" + pad(mo) + "-" + pad(da),
          jianchu: jc.name,
          zhi: jc.zhi,
          level: jc.detail.level,
          score,
          tag: score === 2 ? "\u5B9C" : score === 0 ? "\u5FCC" : "\u5E73"
        });
      }
      var preferred = items.filter(function(it) {
        return it.score === 2;
      });
      var avoided = items.filter(function(it) {
        return it.score === 0;
      });
      return {
        subject: subjectKey,
        subjectName: match.name,
        start: startDate,
        end: endDate,
        totalDays: items.length,
        items,
        preferred: preferred.slice(0, 6),
        avoidedCount: avoided.length
      };
    }
    function parseDate(s) {
      if (!s || typeof s !== "string") return null;
      var parts = s.split("-");
      if (parts.length !== 3) return null;
      var y = Number(parts[0]);
      var m = Number(parts[1]);
      var d = Number(parts[2]);
      if (!isFinite(y) || !isFinite(m) || !isFinite(d)) return null;
      if (m < 1 || m > 12 || d < 1 || d > 31) return null;
      return { y, m, d };
    }
    module.exports = {
      JIANCHU,
      JIANCHU_DETAIL,
      SUBJECT_MATCH,
      jianchuOf,
      pickDates,
      dayZhiIndex,
      parseDate
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/matters/index.js
var require_matters = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/matters/index.js"(exports, module) {
    var meihuaCast = require_cast2();
    var meihuaReading = require_reading();
    var jianchu = require_jianchu();
    var CAST_SUBJECTS = ["lost", "travel", "exam", "job", "dispute", "seek"];
    function isCastSubject(key) {
      return CAST_SUBJECTS.indexOf(key) >= 0;
    }
    function castByTimeReading(subject, when) {
      if (!isCastSubject(subject) || !when) return null;
      var castResult = meihuaCast.castByTime(when.year, when.month, when.day, when.hour);
      if (!castResult) return null;
      return meihuaReading.read(subject, castResult);
    }
    function castByNumberReading(subject, n1, n2) {
      if (!isCastSubject(subject)) return null;
      var castResult = meihuaCast.castByNumber(n1, n2);
      if (!castResult) return null;
      return meihuaReading.read(subject, castResult);
    }
    function pickDates(subjectKey, startDate, endDate) {
      return jianchu.pickDates(subjectKey, startDate, endDate);
    }
    module.exports = {
      CAST_SUBJECTS,
      isCastSubject,
      castByTimeReading,
      castByNumberReading,
      pickDates,
      SUBJECT_META: meihuaReading.SUBJECT_READ,
      DATE_SUBJECTS: jianchu.SUBJECT_MATCH,
      JIANCHU: jianchu.JIANCHU,
      JIANCHU_DETAIL: jianchu.JIANCHU_DETAIL
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/bazi/shishen.js
var require_shishen = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/bazi/shishen.js"(exports, module) {
    var relations = require_relations();
    var KEYS = [
      "biqian",
      "jiecai",
      "shishen",
      "shangguan",
      "piancai",
      "zhengcai",
      "qisha",
      "zhengguan",
      "pianyin",
      "zhengyin"
    ];
    var LABELS = {
      biqian: "\u6BD4\u80A9",
      jiecai: "\u52AB\u8D22",
      shishen: "\u98DF\u795E",
      shangguan: "\u4F24\u5B98",
      piancai: "\u504F\u8D22",
      zhengcai: "\u6B63\u8D22",
      qisha: "\u4E03\u6740",
      zhengguan: "\u6B63\u5B98",
      pianyin: "\u504F\u5370",
      zhengyin: "\u6B63\u5370"
    };
    var GROUPS = {
      self: ["biqian", "jiecai"],
      output: ["shishen", "shangguan"],
      resource: ["pianyin", "zhengyin"],
      wealth: ["piancai", "zhengcai"],
      authority: ["qisha", "zhengguan"]
    };
    var GROUP_LABELS = {
      self: "\u81EA\u4E3B\u4E0E\u534F\u4F5C",
      output: "\u8868\u8FBE\u4E0E\u521B\u9020",
      resource: "\u5B66\u4E60\u4E0E\u7814\u7A76",
      wealth: "\u8D44\u6E90\u4E0E\u7ECF\u8425",
      authority: "\u89C4\u5219\u4E0E\u6267\u884C"
    };
    var GROUP_ORDER = ["output", "authority", "resource", "wealth", "self"];
    function emptyCounts() {
      var counts = {};
      KEYS.forEach(function(key) {
        counts[key] = 0;
      });
      return counts;
    }
    function relationKey(dayGan, otherGan) {
      var dayElement = relations.STEM_ELEMENT[dayGan];
      var otherElement = relations.STEM_ELEMENT[otherGan];
      if (!dayElement || !otherElement) return null;
      var same = relations.stemPolarity(dayGan) === relations.stemPolarity(otherGan);
      if (dayElement === otherElement) return same ? "biqian" : "jiecai";
      if (relations.generates(dayElement, otherElement)) return same ? "shishen" : "shangguan";
      if (relations.generates(otherElement, dayElement)) return same ? "pianyin" : "zhengyin";
      if (relations.controls(dayElement, otherElement)) return same ? "piancai" : "zhengcai";
      if (relations.controls(otherElement, dayElement)) return same ? "qisha" : "zhengguan";
      return null;
    }
    function computeShishen(pillars) {
      var map = pillars && pillars.pillars ? pillars.pillars : pillars;
      if (!map || !map.day || !map.day.gan) return null;
      var dayGan = map.day.gan;
      var counts = emptyCounts();
      var items = [];
      ["year", "month", "hour"].forEach(function(key) {
        var pillar = map[key];
        if (!pillar || !pillar.gan || pillar.gan === dayGan) return;
        var god = relationKey(dayGan, pillar.gan);
        if (!god) return;
        counts[god] += 1;
        items.push({ key: god, label: LABELS[god], gan: pillar.gan, position: key, count: 1 });
      });
      var total = items.length;
      var groups = {};
      Object.keys(GROUPS).forEach(function(groupKey) {
        groups[groupKey] = 0;
        GROUPS[groupKey].forEach(function(key) {
          groups[groupKey] += counts[key];
        });
      });
      var dominantGroup = null;
      GROUP_ORDER.forEach(function(key) {
        if (!dominantGroup || groups[key] > groups[dominantGroup]) dominantGroup = key;
      });
      if (dominantGroup && groups[dominantGroup] === 0) dominantGroup = null;
      var dominant = KEYS.filter(function(key) {
        return counts[key] > 0;
      }).sort(function(a, b) {
        if (counts[b] !== counts[a]) return counts[b] - counts[a];
        return KEYS.indexOf(a) - KEYS.indexOf(b);
      }).map(function(key) {
        return { key, label: LABELS[key], count: counts[key] };
      });
      return {
        counts,
        total,
        items,
        dominant,
        dominantGroup,
        groups,
        groupLabels: GROUP_LABELS,
        dayMaster: {
          gan: dayGan,
          element: relations.STEM_ELEMENT[dayGan]
        }
      };
    }
    module.exports = {
      KEYS,
      LABELS,
      GROUPS,
      GROUP_LABELS,
      GROUP_ORDER,
      computeShishen,
      relationKey
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/readings/life.js
var require_life = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/readings/life.js"(exports, module) {
    var shishen = require_shishen();
    var BRANCH_LABEL = {
      "\u5B50": "\u5185\u655B\u6301\u91CD",
      "\u4E11": "\u8E0F\u5B9E\u6C89\u7A33",
      "\u5BC5": "\u79EF\u6781\u5F00\u62D3",
      "\u536F": "\u6E29\u548C\u7EC6\u81F4",
      "\u8FB0": "\u7A33\u5065\u5305\u5BB9",
      "\u5DF3": "\u70ED\u5FF1\u660E\u5FEB",
      "\u5348": "\u76F4\u7387\u6709\u529B",
      "\u672A": "\u67D4\u548C\u4F53\u8D34",
      "\u7533": "\u673A\u654F\u679C\u65AD",
      "\u9149": "\u4E25\u8C28\u8BB2\u7A76",
      "\u620C": "\u5FE0\u8BDA\u5B88\u8BFA",
      "\u4EA5": "\u5BBD\u539A\u968F\u548C"
    };
    var JOBS_BY_STYLE = {
      authority: ["\u884C\u653F\u7BA1\u7406", "\u9879\u76EE\u7ECF\u7406", "\u516C\u52A1\u5458 / \u4E8B\u4E1A\u5355\u4F4D", "\u6CD5\u52A1\u5408\u89C4", "\u8D28\u91CF\u4E0E\u4F53\u7CFB\u7BA1\u7406", "\u8FD0\u8425\u7BA1\u7406", "\u533B\u9662 / \u5B66\u6821\u7B49\u673A\u6784\u5C97\u4F4D"],
      output: ["\u5185\u5BB9\u7B56\u5212", "\u65B0\u5A92\u4F53\u8FD0\u8425", "\u6587\u6848\u7F16\u8F91", "\u8BBE\u8BA1 / \u89C6\u89C9", "\u4EA7\u54C1\u7B56\u5212", "\u5E02\u573A\u63A8\u5E7F", "\u6559\u5E08 / \u57F9\u8BAD", "\u6444\u5F71\u6444\u50CF"],
      resource: ["\u6559\u5E08", "\u7814\u7A76\u52A9\u7406", "\u6570\u636E\u5206\u6790", "\u56FE\u4E66 / \u4FE1\u606F\u7BA1\u7406", "\u7814\u53D1\u52A9\u7406", "\u533B\u5B66 / \u836F\u5B66\u76F8\u5173", "\u7F16\u8F91\u5BA1\u6821", "\u8003\u8BC1\u7C7B\u4E13\u4E1A\u5C97\u4F4D"],
      wealth: ["\u9500\u552E", "\u5546\u52A1\u62D3\u5C55", "\u7535\u5546\u8FD0\u8425", "\u8D22\u52A1 / \u5BA1\u8BA1", "\u91C7\u8D2D\u4E0E\u4F9B\u5E94\u94FE", "\u95E8\u5E97\u7ECF\u8425", "\u5E02\u573A\u5206\u6790", "\u9879\u76EE\u5546\u52A1"],
      self: ["\u5C0F\u56E2\u961F\u521B\u4E1A", "\u81EA\u7531\u804C\u4E1A", "\u9879\u76EE\u627F\u5305", "\u6280\u672F\u5DE5\u79CD", "\u9500\u552E\u4EE3\u7406", "\u5E73\u53F0\u63A5\u5355", "\u72EC\u7ACB\u5DE5\u4F5C\u5BA4"],
      balanced: ["\u8FD0\u8425", "\u884C\u653F", "\u9879\u76EE\u52A9\u7406", "\u5BA2\u6237\u6210\u529F", "\u5BA2\u670D\u4E0E\u7528\u6237\u652F\u6301", "\u5185\u5BB9 / \u6570\u636E\u52A9\u7406"]
    };
    var ELEMENT_INDUSTRY = {
      metal: ["\u8D22\u4F1A\u91D1\u878D", "\u6CD5\u52A1\u5408\u89C4", "\u673A\u68B0\u5236\u9020", "\u5DE5\u7A0B\u8D28\u68C0", "\u6570\u636E\u6838\u7B97"],
      wood: ["\u6559\u80B2\u57F9\u8BAD", "\u51FA\u7248\u7F16\u8F91", "\u8BBE\u8BA1", "\u533B\u836F\u5065\u5EB7", "\u519C\u6797\u56ED\u827A"],
      water: ["\u8D38\u6613\u7269\u6D41", "\u65B0\u5A92\u4F53\u4F20\u64AD", "\u65C5\u6E38\u670D\u52A1", "\u54A8\u8BE2", "\u6570\u636E\u5206\u6790"],
      fire: ["\u4F20\u5A92\u5185\u5BB9", "\u9910\u996E\u751F\u6D3B\u65B9\u5F0F", "\u80FD\u6E90\u7535\u5B50", "\u5E02\u573A\u6D3B\u52A8", "\u6444\u5F71\u89C6\u9891"],
      earth: ["\u5EFA\u7B51\u5730\u4EA7", "\u519C\u4E1A\u4ED3\u50A8", "\u884C\u653F\u7BA1\u7406", "\u4EBA\u529B\u8D44\u6E90", "\u4F9B\u5E94\u94FE"]
    };
    function strongestElement(ctx) {
      var p = ctx && ctx.wuxing && ctx.wuxing.percents || {};
      var order = ["metal", "wood", "water", "fire", "earth"];
      var best = "";
      var bestVal = -1;
      order.forEach(function(k) {
        if ((p[k] || 0) > bestVal) {
          best = k;
          bestVal = p[k] || 0;
        }
      });
      return best;
    }
    function readMarriage(ctx) {
      var map = ctx.pillars.pillars || ctx.pillars;
      var counts = ctx.shishen.counts;
      var isMale = ctx.gender === "male";
      var starKeys = isMale ? ["zhengcai", "piancai"] : ["zhengguan", "qisha"];
      var starNames = isMale ? "\u8D22\u661F" : "\u5B98\u6740";
      var starCount = starKeys.reduce(function(acc, k) {
        return acc + (counts[k] || 0);
      }, 0);
      var dayZhi = map.day.zhi;
      var intensity;
      if (starCount >= 2) intensity = "\u4ECE\u51FA\u751F\u4FE1\u606F\u770B\uFF0C\u611F\u60C5\u548C\u4EB2\u5BC6\u5173\u7CFB\u5728\u4F60\u751F\u6D3B\u91CC\u5360\u7684\u5206\u91CF\u6BD4\u8F83\u91CD\uFF0C\u5BB9\u6613\u5728\u610F\u4E24\u4E2A\u4EBA\u4E4B\u95F4\u7684\u4E92\u52A8\u548C\u56DE\u5E94\u3002";
      else if (starCount === 1) intensity = "\u4ECE\u51FA\u751F\u4FE1\u606F\u770B\uFF0C\u4F60\u5BF9\u5F85\u611F\u60C5\u6BD4\u8F83\u8BA4\u771F\uFF0C\u8FDB\u5165\u5173\u7CFB\u524D\u4F1A\u5148\u89C2\u5BDF\uFF0C\u4E0D\u592A\u4F1A\u4E00\u65F6\u51B2\u52A8\u3002";
      else intensity = "\u4ECE\u51FA\u751F\u4FE1\u606F\u770B\uFF0C\u611F\u60C5\u8FD9\u4EF6\u4E8B\u66F4\u4F9D\u8D56\u4F60\u4E3B\u52A8\u8868\u8FBE\u548C\u63A8\u52A8\uFF0C\u9047\u5230\u559C\u6B22\u7684\u4EBA\u591A\u4E3B\u52A8\u4E00\u6B65\u4F1A\u66F4\u6709\u5229\u3002";
      var palace = BRANCH_LABEL[dayZhi] ? "\u76F8\u5904\u4E2D\u4F60\u66F4\u504F\u597D" + BRANCH_LABEL[dayZhi] + "\u7684\u65B9\u5F0F\uFF0C\u4F1A\u770B\u91CD\u5BF9\u65B9\u65E5\u5E38\u91CC\u7684\u7A33\u5B9A\u8868\u73B0\u3002" : "";
      return {
        title: "\u59FB\u7F18\u503E\u5411",
        body: intensity + palace,
        evidence: (isMale ? "\u7537\u547D\u4EE5\u8D22\u661F\u4E3A\u59BB\u661F" : "\u5973\u547D\u4EE5\u5B98\u6740\u4E3A\u592B\u661F") + "\uFF0C\u5171 " + starCount + " \u4F4D",
        source: "\u51FA\u751F\u4FE1\u606F \xB7 \u611F\u60C5\u503E\u5411",
        detail: [
          starCount >= 2 ? "\u4F60\u53EF\u4EE5\u7ED9\u81EA\u5DF1\u7559\u51FA\u72EC\u5904\u548C\u6574\u7406\u60C5\u7EEA\u7684\u65F6\u95F4\uFF0C\u4E0D\u5FC5\u628A\u6240\u6709\u6CE8\u610F\u529B\u90FD\u653E\u5728\u5BF9\u65B9\u8EAB\u4E0A\u3002" : "\u4F60\u8FDB\u5165\u4E00\u6BB5\u5173\u7CFB\u901A\u5E38\u9700\u8981\u89C2\u5BDF\u671F\uFF0C\u6162\u4E00\u70B9\u6CA1\u5173\u7CFB\u3002",
          "\u5BF9\u65B9\u8868\u8FBE\u65B9\u5F0F\u548C\u4F60\u4E0D\u540C\u65F6\uFF0C\u5148\u770B\u884C\u52A8\u518D\u4E0B\u7ED3\u8BBA\uFF0C\u6BD4\u731C\u6765\u731C\u53BB\u66F4\u7701\u5FC3\u3002",
          "\u5A5A\u604B\u8282\u594F\u5C5E\u4E8E\u4E2A\u4EBA\u9009\u62E9\uFF0C\u8FD9\u91CC\u53EA\u770B\u503E\u5411\uFF0C\u4E0D\u4F5C\u4E3A\u65F6\u95F4\u5224\u65AD\u3002"
        ]
      };
    }
    function readCareer(ctx) {
      var counts = ctx.shishen.counts;
      var authority = (counts.zhengguan || 0) + (counts.qisha || 0);
      var resource = (counts.zhengyin || 0) + (counts.pianyin || 0);
      var output = (counts.shishen || 0) + (counts.shangguan || 0);
      var wealth = (counts.zhengcai || 0) + (counts.piancai || 0);
      var self = (counts.biqian || 0) + (counts.jiecai || 0);
      var el = strongestElement(ctx);
      var style = "balanced";
      var styleText = "";
      if (authority >= 2) {
        style = "authority";
        styleText = "\u4F60\u66F4\u9002\u5408\u804C\u8D23\u6E05\u695A\u3001\u6D41\u7A0B\u660E\u786E\u3001\u6709\u4EBA\u5E26\u961F\u7684\u56E2\u961F\uFF0C\u613F\u610F\u627F\u62C5\u8D23\u4EFB\uFF0C\u4E5F\u66F4\u5BB9\u6613\u5728\u7A33\u5B9A\u7684\u7EC4\u7EC7\u91CC\u79EF\u7D2F\u7ECF\u9A8C\u3002";
      } else if (output >= 2) {
        style = "output";
        styleText = "\u4F60\u66F4\u9002\u5408\u80FD\u8868\u8FBE\u60F3\u6CD5\u3001\u80FD\u505A\u51FA\u4F5C\u54C1\u3001\u5141\u8BB8\u4E00\u5B9A\u81EA\u7531\u5EA6\u7684\u5C97\u4F4D\uFF0C\u592A\u6B7B\u677F\u7684\u6D41\u7A0B\u4F1A\u8BA9\u4F60\u89C9\u5F97\u653E\u4E0D\u5F00\u3002";
      } else if (resource >= 2) {
        style = "resource";
        styleText = "\u4F60\u66F4\u9002\u5408\u9700\u8981\u5B66\u4E60\u3001\u7814\u7A76\u548C\u957F\u671F\u79EF\u7D2F\u7684\u65B9\u5411\uFF0C\u4E0A\u624B\u53EF\u80FD\u6162\u4E00\u70B9\uFF0C\u4F46\u8D8A\u505A\u8D8A\u624E\u5B9E\u3002";
      } else if (wealth >= 2) {
        style = "wealth";
        styleText = "\u4F60\u66F4\u9002\u5408\u548C\u7ED3\u679C\u3001\u4E1A\u52A1\u3001\u8D44\u6E90\u6253\u4EA4\u9053\u7684\u5DE5\u4F5C\uFF0C\u76EE\u6807\u6E05\u695A\u65F6\u884C\u52A8\u529B\u4F1A\u6BD4\u8F83\u5F3A\u3002";
      } else if (self >= 2) {
        style = "self";
        styleText = "\u4F60\u66F4\u9002\u5408\u80FD\u81EA\u5DF1\u8D1F\u8D23\u4E00\u5757\u4E8B\u3001\u6709\u4E00\u5B9A\u81EA\u4E3B\u6743\u7684\u5DE5\u4F5C\uFF0C\u4E0D\u592A\u559C\u6B22\u88AB\u6BCF\u4E00\u6B65\u90FD\u5B89\u6392\u597D\u3002";
      } else {
        styleText = "\u4F60\u7684\u5404\u65B9\u9762\u6BD4\u8F83\u5747\u8861\uFF0C\u804C\u4E1A\u65B9\u5411\u66F4\u591A\u770B\u5174\u8DA3\u548C\u5B9E\u9645\u673A\u4F1A\uFF0C\u5148\u4ECE\u80FD\u63A5\u89E6\u5230\u7684\u5C97\u4F4D\u8BD5\u8D77\u4E5F\u4E0D\u9519\u3002";
      }
      var jobs = JOBS_BY_STYLE[style] || JOBS_BY_STYLE.balanced;
      var jobText = jobs.slice(0, 5).join("\u3001");
      var extraIndustry = el && ELEMENT_INDUSTRY[el] ? ELEMENT_INDUSTRY[el].slice(0, 3).join("\u3001") : "";
      return {
        title: "\u4E8B\u4E1A\u503E\u5411",
        body: styleText + "\u9002\u5408\u7684\u5DE5\u4F5C\u65B9\u5411\uFF1A" + jobText + "\u3002" + (extraIndustry ? "\u4E5F\u53EF\u4EE5\u987A\u4FBF\u4E86\u89E3\uFF1A" + extraIndustry + "\u3002" : ""),
        evidence: "\u5DE5\u4F5C\u98CE\u683C\u7EDF\u8BA1\uFF1A\u89C4\u5219\u6267\u884C " + authority + " \xB7 \u5B66\u4E60\u7814\u7A76 " + resource + " \xB7 \u8868\u8FBE\u521B\u610F " + output + " \xB7 \u8D44\u6E90\u7ECF\u8425 " + wealth + " \xB7 \u81EA\u4E3B\u72EC\u7ACB " + self,
        source: "\u51FA\u751F\u4FE1\u606F \xB7 \u5DE5\u4F5C\u503E\u5411\u53C2\u8003",
        detail: [
          "\u4F18\u5148\u9009\u80FD\u53D1\u6325\u4F60\u4E3B\u8981\u4F18\u52BF\u7684\u5C97\u4F4D\uFF0C\u6BD4\u5982\u5728\u5B9E\u4E60\u3001\u793E\u56E2\u6216\u9879\u76EE\u91CC\u5148\u8BD5\u4E00\u7C7B\u5177\u4F53\u5DE5\u4F5C\uFF0C\u518D\u505A\u51B3\u5B9A\u3002",
          resource >= 2 ? "\u4F60\u9002\u5408\u5148\u6253\u57FA\u7840\u518D\u53D1\u529B\uFF0C\u8FDB\u5165\u65B0\u884C\u4E1A\u65F6\u4E0D\u7528\u6025\u7740\u6C42\u5FEB\u3002" : "\u4F60\u66F4\u9002\u5408\u8FB9\u505A\u8FB9\u5B66\uFF0C\u5728\u771F\u5B9E\u4EFB\u52A1\u91CC\u6210\u957F\u5F97\u6BD4\u7EAF\u51C6\u5907\u66F4\u5FEB\u3002",
          "\u5DE5\u4F5C\u662F\u957F\u671F\u78E8\u5408\u51FA\u6765\u7684\uFF0C\u8FD9\u91CC\u53EA\u63D0\u4F9B\u65B9\u5411\u53C2\u8003\uFF0C\u4E0D\u4EE3\u8868\u53EA\u80FD\u505A\u8FD9\u4E9B\u804C\u4E1A\u3002"
        ]
      };
    }
    function readWealth(ctx) {
      var counts = ctx.shishen.counts;
      var wealth = (counts.zhengcai || 0) + (counts.piancai || 0);
      var self = (counts.biqian || 0) + (counts.jiecai || 0);
      var mode;
      if (wealth >= 2) mode = "\u4F60\u5BF9\u6536\u5165\u548C\u6295\u5165\u4EA7\u51FA\u6BD4\u8F83\u654F\u611F\uFF0C\u613F\u610F\u82B1\u65F6\u95F4\u7814\u7A76\u600E\u4E48\u628A\u8D44\u6E90\u7528\u5728\u5200\u5203\u4E0A\u3002";
      else if (wealth === 1) mode = "\u4F60\u5BF9\u94B1\u7684\u6001\u5EA6\u6BD4\u8F83\u52A1\u5B9E\uFF0C\u82B1\u4E4B\u524D\u901A\u5E38\u4F1A\u60F3\u6E05\u695A\u7528\u9014\u3002";
      else mode = "\u4F60\u5E73\u65F6\u66F4\u5173\u6CE8\u4E8B\u60C5\u672C\u8EAB\uFF0C\u94B1\u5E38\u5E38\u662F\u505A\u4E8B\u4E4B\u540E\u81EA\u7136\u5E26\u6765\u7684\u7ED3\u679C\uFF0C\u5EFA\u8BAE\u6709\u610F\u8BC6\u5730\u7ED9\u81EA\u5DF1\u7684\u4ED8\u51FA\u5B9A\u4E2A\u4EF7\u3002";
      var body = mode + (self >= 2 ? "\u53E6\u5916\uFF0C\u548C\u670B\u53CB\u4E00\u8D77\u82B1\u94B1\u3001\u5408\u4F19\u6216\u501F\u94B1\u65F6\uFF0C\u5EFA\u8BAE\u63D0\u524D\u628A\u89C4\u5219\u8BF4\u6E05\u695A\uFF0C\u907F\u514D\u4E0D\u597D\u610F\u601D\u5F00\u53E3\u3002" : "");
      return {
        title: "\u8D22\u8FD0\u503E\u5411",
        body,
        evidence: "\u8D44\u6E90\u76F8\u5173\u4FE1\u53F7 " + wealth + " \u4F4D \xB7 \u81EA\u4E3B\u540C\u8F88\u4FE1\u53F7 " + self + " \u4F4D",
        source: "\u51FA\u751F\u4FE1\u606F \xB7 \u7528\u94B1\u503E\u5411",
        detail: [
          wealth >= 2 ? "\u8BB0\u4E00\u6BB5\u65F6\u95F4\u8D26\u4F1A\u5F88\u6709\u5E2E\u52A9\uFF0C\u80FD\u770B\u6E05\u94B1\u5230\u5E95\u82B1\u5230\u54EA\u91CC\u53BB\u4E86\u3002" : "\u4E0D\u7528\u8BB0\u7279\u522B\u7EC6\uFF0C\u4F46\u7ED9\u5927\u989D\u652F\u51FA\u7559\u4E00\u4E2A\u51B7\u9759\u671F\u4F1A\u66F4\u5B89\u5FC3\u3002",
          self >= 2 ? "\u6D89\u53CA\u5408\u4F19\u3001\u501F\u8D37\u6216\u5171\u540C\u5F00\u9500\uFF0C\u5199\u6E05\u695A\u6BD4\u53E3\u5934\u7EA6\u5B9A\u66F4\u7A33\u59A5\u3002" : "\u4F60\u4E0D\u592A\u5BB9\u6613\u88AB\u8EAB\u8FB9\u4EBA\u5E26\u7740\u6D88\u8D39\uFF0C\u6309\u81EA\u5DF1\u7684\u9884\u7B97\u8D70\u5C31\u597D\u3002",
          "\u8FD9\u91CC\u53EA\u804A\u7528\u94B1\u4E60\u60EF\uFF0C\u4E0D\u6784\u6210\u4EFB\u4F55\u6295\u8D44\u5EFA\u8BAE\u3002"
        ]
      };
    }
    function readLife(ctx) {
      if (!ctx || !ctx.pillars || !ctx.shishen) return null;
      return {
        items: [readMarriage(ctx), readCareer(ctx), readWealth(ctx)],
        summary: "\u8FD9\u4E09\u9879\u90FD\u53EA\u662F\u4ECE\u51FA\u751F\u4FE1\u606F\u770B\u5927\u81F4\u503E\u5411\uFF0C\u5177\u4F53\u4F1A\u968F\u73AF\u5883\u3001\u7ECF\u5386\u548C\u9009\u62E9\u53D8\u5316\uFF0C\u53C2\u8003\u4E00\u4E0B\u5C31\u597D\u3002"
      };
    }
    module.exports = {
      readMarriage,
      readCareer,
      readWealth,
      readLife,
      BRANCH_LABEL
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/readings/relation.js
var require_relation = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/readings/relation.js"(exports, module) {
    var relations = require_relations();
    var CHONG = ["\u5B50\u5348", "\u4E11\u672A", "\u5BC5\u7533", "\u536F\u9149", "\u8FB0\u620C", "\u5DF3\u4EA5"];
    var HE = ["\u5B50\u4E11", "\u5BC5\u4EA5", "\u536F\u620C", "\u8FB0\u9149", "\u5DF3\u7533", "\u5348\u672A"];
    var SANHE = [
      { zhi: "\u7533\u5B50\u8FB0", element: "water", name: "\u6C34\u5C40" },
      { zhi: "\u4EA5\u536F\u672A", element: "wood", name: "\u6728\u5C40" },
      { zhi: "\u5BC5\u5348\u620C", element: "fire", name: "\u706B\u5C40" },
      { zhi: "\u5DF3\u9149\u4E11", element: "metal", name: "\u91D1\u5C40" }
    ];
    function inPairList(list, a, b) {
      return list.indexOf(a + b) !== -1 || list.indexOf(b + a) !== -1;
    }
    function isChong(a, b) {
      return inPairList(CHONG, a, b);
    }
    function isHe(a, b) {
      return inPairList(HE, a, b);
    }
    function sanheOf(a, b) {
      for (var i = 0; i < SANHE.length; i += 1) {
        var z = SANHE[i].zhi;
        if (z.indexOf(a) !== -1 && z.indexOf(b) !== -1) return SANHE[i];
      }
      return null;
    }
    function wuxingComplement(pa, pb) {
      var complement = 0;
      ["metal", "wood", "water", "fire", "earth"].forEach(function(k) {
        var da = Math.abs((pa[k] || 0) - (pb[k] || 0));
        complement += da;
      });
      return Math.round(Math.min(100, complement / 2));
    }
    function readCompat(a, b) {
      if (!a || !b) return null;
      var mapA = a.pillars.pillars || a.pillars;
      var mapB = b.pillars.pillars || b.pillars;
      var yearChong = isChong(mapA.year.zhi, mapB.year.zhi);
      var dayChong = isChong(mapA.day.zhi, mapB.day.zhi);
      var dayHe = isHe(mapA.day.zhi, mapB.day.zhi);
      var yearHe = isHe(mapA.year.zhi, mapB.year.zhi);
      var sanhe = sanheOf(mapA.day.zhi, mapB.day.zhi);
      var comp = wuxingComplement(a.wuxing.percents, b.wuxing.percents);
      var points = [];
      if (dayHe) points.push("\u65E5\u652F\u516D\u5408\uFF08" + mapA.day.zhi + "\xB7" + mapB.day.zhi + "\uFF09\uFF1A\u4F20\u7EDF\u4E0A\u5C5E\u76F8\u5904\u987A\u9042\u7684\u7EC4\u5408\u3002");
      if (sanhe) points.push("\u65E5\u652F\u6210" + sanhe.name + "\uFF08" + mapA.day.zhi + "\xB7" + mapB.day.zhi + "\uFF09\uFF1A\u7ED3\u6784\u4E0A\u547C\u5E94\u8F83\u5F3A\u3002");
      if (dayChong) points.push("\u65E5\u652F\u76F8\u51B2\uFF08" + mapA.day.zhi + "\xB7" + mapB.day.zhi + "\uFF09\uFF1A\u4F20\u7EDF\u8BFB\u4F5C\u9700\u8981\u66F4\u591A\u78E8\u5408\uFF0C\u8282\u594F\u5DEE\u5F02\u5BB9\u6613\u88AB\u653E\u5927\u3002");
      if (yearHe) points.push("\u5E74\u652F\u516D\u5408\uFF08" + mapA.year.zhi + "\xB7" + mapB.year.zhi + "\uFF09\uFF1A\u5C5E\u540C\u8F88\u4E0E\u5BB6\u5EAD\u5C42\u9762\u7684\u987A\u5408\u3002");
      if (yearChong) points.push("\u5E74\u652F\u76F8\u51B2\uFF08" + mapA.year.zhi + "\xB7" + mapB.year.zhi + "\uFF09\uFF1A\u4E24\u65B9\u6210\u957F\u80CC\u666F\u5DEE\u5F02\u8F83\u5927\uFF0C\u9700\u8981\u66F4\u591A\u7406\u89E3\u6210\u672C\u3002");
      if (!points.length) points.push("\u65E5\u652F\u4E0E\u5E74\u652F\u5747\u65E0\u660E\u663E\u7684\u5408\u51B2\u5173\u7CFB\uFF0C\u5C5E\u4E2D\u6027\u7EC4\u5408\uFF0C\u76F8\u5904\u65B9\u5F0F\u66F4\u591A\u53D6\u51B3\u4E8E\u540E\u5929\u9009\u62E9\u3002");
      var compText = comp >= 60 ? "\u4E94\u884C\u7ED3\u6784\u4E92\u8865\u5EA6\u8F83\u9AD8\uFF08" + comp + "\uFF09\uFF0C\u4E00\u65B9\u504F\u65FA\u7684\u6B63\u662F\u53E6\u4E00\u65B9\u504F\u5F31\u7684\u3002" : comp >= 30 ? "\u4E94\u884C\u7ED3\u6784\u6709\u4E00\u5B9A\u4E92\u8865\uFF08" + comp + "\uFF09\uFF0C\u5DEE\u5F02\u96C6\u4E2D\u5728\u5C11\u90E8\u5206\u4E94\u884C\u4E0A\u3002" : "\u4E94\u884C\u7ED3\u6784\u8F83\u4E3A\u76F8\u8FD1\uFF08" + comp + "\uFF09\uFF0C\u5F7C\u6B64\u5BB9\u6613\u7406\u89E3\uFF0C\u4F46\u4E5F\u5BB9\u6613\u5728\u540C\u4E00\u5904\u5361\u4F4F\u3002";
      return {
        title: "\u5408\u5A5A\u5BF9\u7167",
        body: compText,
        evidence: "\u65E5\u652F " + mapA.day.zhi + "\xB7" + mapB.day.zhi + " \xB7 \u5E74\u652F " + mapA.year.zhi + "\xB7" + mapB.year.zhi + " \xB7 \u4E92\u8865\u5EA6 " + comp,
        source: "\u516B\u5B57 \xB7 \u4E94\u884C\u4E92\u8865\u4E0E\u5730\u652F\u5173\u7CFB",
        detail: points.concat([
          "\u4E92\u8865\u5EA6\u9AD8\u4E0D\u4EE3\u8868\u76F8\u5904\u8F7B\u677E\uFF0C\u53EA\u8BF4\u660E\u5F7C\u6B64\u80FD\u8865\u4E0A\u5BF9\u65B9\u7684\u77ED\u5904\u3002",
          "\u5408\u5A5A\u5C5E\u4F20\u7EDF\u8BF4\u6CD5\uFF0C\u4E0D\u6784\u6210\u5A5A\u914D\u5224\u65AD\uFF0C\u6700\u7EC8\u53D6\u51B3\u4E8E\u53CC\u65B9\u610F\u613F\u4E0E\u76F8\u5904\u3002"
        ]),
        metrics: { complement: comp, dayChong, dayHe, yearChong }
      };
    }
    function readHelper(ctx) {
      var counts = ctx.shishen.counts;
      var yin = counts.zhengyin + counts.pianyin;
      var bijian = counts.biqian;
      var qisha = counts.qisha;
      var jiecai = counts.jiecai;
      var helper = yin + bijian;
      var friction = qisha + jiecai;
      var body;
      if (helper > friction) body = "\u5E2E\u6276\u7ED3\u6784\u504F\u5F3A\uFF1A\u4F60\u8EAB\u8FB9\u66F4\u5BB9\u6613\u51FA\u73B0\u613F\u610F\u7ED9\u5EFA\u8BAE\u6216\u642D\u628A\u624B\u7684\u4EBA\uFF0C\u9047\u5230\u96BE\u5904\u65F6\u4E3B\u52A8\u5F00\u53E3\u4F1A\u6709\u56DE\u5E94\u3002";
      else if (helper < friction) body = "\u6469\u64E6\u7ED3\u6784\u504F\u5F3A\uFF1A\u4F60\u5728\u534F\u4F5C\u4E2D\u66F4\u5BB9\u6613\u9047\u5230\u7ADE\u4E89\u6216\u538B\u529B\uFF0C\u4E8B\u5148\u628A\u8FB9\u754C\u8BB2\u6E05\u695A\u4F1A\u7701\u4E0B\u5F88\u591A\u89E3\u91CA\u3002";
      else body = "\u5E2E\u6276\u4E0E\u6469\u64E6\u76F8\u5F53\uFF1A\u4F60\u7684\u4EBA\u9645\u65E2\u6709\u652F\u6301\u4E5F\u6709\u6D88\u8017\uFF0C\u5224\u65AD\u4E00\u4E2A\u4EBA\u8981\u5148\u770B\u4ED6\u957F\u671F\u7684\u884C\u4E3A\u65B9\u5F0F\u3002";
      return {
        title: "\u8D35\u4EBA\u4E0E\u5C0F\u4EBA",
        body,
        evidence: "\u5370\u661F " + yin + " \u4F4D \xB7 \u6BD4\u80A9 " + bijian + " \u4F4D \xB7 \u4E03\u6740 " + qisha + " \u4F4D \xB7 \u52AB\u8D22 " + jiecai + " \u4F4D",
        source: "\u516B\u5B57 \xB7 \u5370\u661F\u4E0E\u4E03\u6740",
        detail: [
          yin >= 2 ? "\u957F\u8F88\u3001\u8001\u5E08\u6216\u7814\u7A76\u578B\u540C\u4E8B\u5BB9\u6613\u6210\u4E3A\u4F60\u7684\u52A9\u529B\u6765\u6E90\u3002" : "\u4F60\u66F4\u4F9D\u8D56\u540C\u8F88\u4E4B\u95F4\u7684\u76F8\u4E92\u5E2E\u886C\uFF0C\u5E74\u957F\u8005\u7ED9\u7684\u5EFA\u8BAE\u4F60\u9700\u8981\u81EA\u5DF1\u518D\u7B5B\u4E00\u904D\u3002",
          qisha >= 2 ? "\u4F60\u5728\u5F3A\u52BF\u73AF\u5883\u91CC\u6297\u538B\u80FD\u529B\u660E\u663E\uFF0C\u4F46\u8981\u6CE8\u610F\u957F\u671F\u7D27\u7EF7\u5E26\u6765\u7684\u6D88\u8017\u3002" : "\u4F60\u4E0D\u592A\u5BB9\u6613\u88AB\u5916\u90E8\u538B\u529B\u63A8\u52A8\uFF0C\u66F4\u591A\u4F9D\u9760\u81EA\u5DF1\u7684\u8282\u594F\u3002",
          jiecai >= 2 ? "\u6D89\u53CA\u5171\u540C\u5229\u76CA\u7684\u573A\u5408\uFF0C\u63D0\u524D\u7EA6\u5B9A\u5206\u914D\u65B9\u5F0F\u6BD4\u4E8B\u540E\u534F\u5546\u66F4\u7701\u4E8B\u3002" : "\u540C\u8F88\u4E4B\u95F4\u4F60\u7684\u8FB9\u754C\u611F\u8F83\u6E05\u6670\uFF0C\u4E0D\u592A\u5BB9\u6613\u88AB\u88F9\u631F\u3002",
          "\u672C\u9879\u53EA\u63CF\u8FF0\u7ED3\u6784\u503E\u5411\uFF0C\u4E0D\u9488\u5BF9\u4EFB\u4F55\u5177\u4F53\u7684\u4EBA\u505A\u8BC4\u4EF7\u3002"
        ]
      };
    }
    function readTeamwork(a, b) {
      var countsA = a ? a.shishen.counts : null;
      var countsB = b ? b.shishen.counts : null;
      var selfA = countsA ? countsA.biqian + countsA.jiecai : 0;
      var selfB = countsB ? countsB.biqian + countsB.jiecai : 0;
      var wealthA = countsA ? countsA.zhengcai + countsA.piancai : 0;
      var wealthB = countsB ? countsB.zhengcai + countsB.piancai : 0;
      var hasBoth = !!(a && b);
      var body;
      if (!hasBoth) {
        body = "\u53EA\u63D0\u4F9B\u4E86\u4F60\u81EA\u5DF1\u7684\u4FE1\u606F\uFF1A\u5148\u770B\u4F60\u5728\u534F\u4F5C\u4E2D\u7684\u89D2\u8272\u503E\u5411\uFF0C\u8865\u5145\u5BF9\u65B9\u4FE1\u606F\u540E\u53EF\u505A\u53CC\u65B9\u5BF9\u7167\u3002";
      } else if (selfA + selfB >= 3) {
        body = "\u53CC\u65B9\u6BD4\u52AB\u90FD\u504F\u591A\uFF1A\u5171\u540C\u6295\u5165\u7684\u610F\u613F\u5F3A\uFF0C\u4F46\u4E3B\u5BFC\u6743\u5BB9\u6613\u91CD\u53E0\uFF0C\u4E8B\u5148\u5B9A\u597D\u8C01\u62CD\u677F\u5F88\u5173\u952E\u3002";
      } else if (wealthA + wealthB >= 3) {
        body = "\u53CC\u65B9\u8D22\u661F\u90FD\u504F\u65FA\uFF1A\u5BF9\u8D44\u6E90\u5206\u914D\u90FD\u6BD4\u8F83\u654F\u611F\uFF0C\u628A\u8D26\u76EE\u548C\u5206\u6210\u5199\u6E05\u695A\u80FD\u51CF\u5C11\u8BEF\u89E3\u3002";
      } else {
        body = "\u53CC\u65B9\u7ED3\u6784\u5DEE\u5F02\u660E\u663E\uFF1A\u4E00\u65B9\u504F\u4E3B\u52A8\u63A8\u8FDB\uFF0C\u4E00\u65B9\u504F\u7A33\u5065\u89C2\u5BDF\uFF0C\u5206\u5DE5\u6E05\u6670\u65F6\u4E92\u8865\u6548\u679C\u8F83\u597D\u3002";
      }
      var detail = [
        "\u5408\u4F19\u7684\u5173\u952E\u662F\u5206\u5DE5\u4E0E\u9000\u51FA\u673A\u5236\uFF0C\u547D\u7406\u7ED3\u6784\u53EA\u63D0\u793A\u503E\u5411\uFF0C\u4E0D\u51B3\u5B9A\u5408\u4F5C\u6210\u8D25\u3002"
      ];
      if (hasBoth) {
        detail.unshift("\u4F60\u7684\u6BD4\u52AB " + selfA + " \u4F4D / \u8D22\u661F " + wealthA + " \u4F4D\uFF1B\u5BF9\u65B9\u6BD4\u52AB " + selfB + " \u4F4D / \u8D22\u661F " + wealthB + " \u4F4D\u3002");
      }
      return {
        title: "\u5408\u4F19\u5BF9\u7167",
        body,
        evidence: hasBoth ? "\u53CC\u65B9\u6BD4\u52AB\u5408\u8BA1 " + (selfA + selfB) + " \u4F4D \xB7 \u8D22\u661F\u5408\u8BA1 " + (wealthA + wealthB) + " \u4F4D" : "\u4EC5\u5355\u65B9\u4FE1\u606F",
        source: "\u516B\u5B57 \xB7 \u6BD4\u52AB\u4E0E\u8D22\u661F",
        detail,
        needMore: !hasBoth
      };
    }
    function readChildren(ctx) {
      var counts = ctx.shishen.counts;
      var isMale = ctx.gender === "male";
      var keys = isMale ? ["zhengguan", "qisha"] : ["shishen", "shangguan"];
      var names = isMale ? "\u5B98\u6740" : "\u98DF\u4F24";
      var n = keys.reduce(function(acc, k) {
        return acc + counts[k];
      }, 0);
      var body;
      if (n >= 2) body = "\u547D\u5C40\u4E2D" + names + "\u504F\u591A\uFF1A\u4F60\u5728\u4E0E\u665A\u8F88\u76F8\u5904\u65F6\u6295\u5165\u7684\u6CE8\u610F\u529B\u8F83\u591A\uFF0C\u5BB9\u6613\u4E3B\u52A8\u627F\u62C5\u7167\u987E\u4E0E\u5F15\u5BFC\u7684\u89D2\u8272\u3002";
      else if (n === 1) body = "\u547D\u5C40\u4E2D" + names + "\u4E00\u4F4D\uFF1A\u4E0E\u665A\u8F88\u7684\u76F8\u5904\u5BF9\u4F60\u6765\u8BF4\u662F\u6709\u610F\u8BC6\u5730\u6295\u5165\uFF0C\u800C\u975E\u5929\u7136\u7684\u8D1F\u62C5\u3002";
      else body = "\u547D\u5C40\u4E2D" + names + "\u4E0D\u73B0\uFF1A\u4F60\u4E0E\u665A\u8F88\u7684\u5173\u7CFB\u66F4\u4F9D\u8D56\u540E\u5929\u5EFA\u7ACB\uFF0C\u4E0D\u4F1A\u5929\u7136\u5730\u5F62\u6210\u7275\u5F15\u3002";
      return {
        title: "\u5B50\u5973\u7F18",
        body,
        evidence: "\u65E5\u5E72\u5341\u795E\u4E2D" + names + "\u8BA1 " + n + " \u4F4D\uFF08" + (isMale ? "\u7537\u547D\u4EE5\u5B98\u6740\u4E3A\u5B50\u5973\u661F" : "\u5973\u547D\u4EE5\u98DF\u4F24\u4E3A\u5B50\u5973\u661F") + "\uFF09",
        source: "\u516B\u5B57 \xB7 \u5B50\u5973\u661F",
        detail: [
          "\u8FD9\u91CC\u7684\u300C\u5B50\u5973\u7F18\u300D\u53EA\u6307\u4E0E\u665A\u8F88\u76F8\u5904\u7684\u503E\u5411\uFF0C\u4E0E\u662F\u5426\u751F\u80B2\u65E0\u5173\u3002",
          "\u672C\u9879\u4E0D\u6784\u6210\u4EFB\u4F55\u751F\u80B2\u3001\u517B\u80B2\u6216\u5BB6\u5EAD\u51B3\u7B56\u5EFA\u8BAE\u3002"
        ]
      };
    }
    function readRelation(ctx, partnerCtx) {
      if (!ctx || !ctx.pillars || !ctx.shishen) return null;
      var items = [readHelper(ctx)];
      var compat = partnerCtx ? readCompat(ctx, partnerCtx) : null;
      var team = readTeamwork(ctx, partnerCtx || null);
      items.push(team);
      items.push(readChildren(ctx));
      return {
        compat,
        items,
        summary: "\u5408\u5A5A\u9700\u8981\u53CC\u65B9\u4FE1\u606F\uFF0C\u8865\u5145\u5BF9\u65B9\u7684\u51FA\u751F\u5E74\u6708\u65E5\u540E\u53EF\u4EE5\u5BF9\u7167\u3002"
      };
    }
    module.exports = {
      readCompat,
      readHelper,
      readTeamwork,
      readChildren,
      readRelation,
      wuxingComplement,
      isChong,
      isHe,
      sanheOf,
      CHONG,
      HE,
      SANHE
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/readings/index.js
var require_readings = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/readings/index.js"(exports, module) {
    var pillars = require_pillars();
    var wuxing = require_wuxing();
    var shishen = require_shishen();
    var life = require_life();
    var relation = require_relation();
    function buildContext(input) {
      var p = pillars.computePillars(input);
      if (!p) return null;
      var w = wuxing.computeWuxing(p);
      var s = shishen.computeShishen(p);
      if (!w || !s) return null;
      return { pillars: p, wuxing: w, shishen: s, gender: input.gender };
    }
    function lifeReading(input) {
      var ctx = buildContext(input);
      if (!ctx) return null;
      return life.readLife(ctx);
    }
    function relationReading(input, partnerInput) {
      var ctx = buildContext(input);
      if (!ctx) return null;
      var partnerCtx = partnerInput ? buildContext(partnerInput) : null;
      var res = relation.readRelation(ctx, partnerCtx);
      if (!res) return null;
      return {
        compat: res.compat,
        items: res.items,
        summary: res.summary,
        hasPartner: !!partnerCtx
      };
    }
    function marriageReading(input) {
      var ctx = buildContext(input);
      return ctx ? life.readMarriage(ctx) : null;
    }
    function careerReading(input) {
      var ctx = buildContext(input);
      return ctx ? life.readCareer(ctx) : null;
    }
    function wealthReading(input) {
      var ctx = buildContext(input);
      return ctx ? life.readWealth(ctx) : null;
    }
    function helperReading(input) {
      var ctx = buildContext(input);
      return ctx ? relation.readHelper(ctx) : null;
    }
    function childrenReading(input) {
      var ctx = buildContext(input);
      return ctx ? relation.readChildren(ctx) : null;
    }
    function compatReading(input, partnerInput) {
      var a = buildContext(input);
      var b = partnerInput ? buildContext(partnerInput) : null;
      if (!a || !b) return null;
      return relation.readCompat(a, b);
    }
    function teamworkReading(input, partnerInput) {
      var a = buildContext(input);
      if (!a) return null;
      var b = partnerInput ? buildContext(partnerInput) : null;
      return relation.readTeamwork(a, b);
    }
    module.exports = {
      buildContext,
      lifeReading,
      relationReading,
      marriageReading,
      careerReading,
      wealthReading,
      helperReading,
      childrenReading,
      compatReading,
      teamworkReading
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/readings/extra.js
var require_extra = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/readings/extra.js"(exports, module) {
    var BRANCH_LABEL = {
      "\u5B50": "\u5185\u655B\u6301\u91CD",
      "\u4E11": "\u8E0F\u5B9E\u6C89\u7A33",
      "\u5BC5": "\u79EF\u6781\u5F00\u62D3",
      "\u536F": "\u6E29\u548C\u7EC6\u81F4",
      "\u8FB0": "\u7A33\u5065\u5305\u5BB9",
      "\u5DF3": "\u70ED\u5FF1\u660E\u5FEB",
      "\u5348": "\u76F4\u7387\u6709\u529B",
      "\u672A": "\u67D4\u548C\u4F53\u8D34",
      "\u7533": "\u673A\u654F\u679C\u65AD",
      "\u9149": "\u4E25\u8C28\u8BB2\u7A76",
      "\u620C": "\u5FE0\u8BDA\u5B88\u8BFA",
      "\u4EA5": "\u5BBD\u539A\u968F\u548C"
    };
    var ELEMENT_CN = { metal: "\u91D1", wood: "\u6728", water: "\u6C34", fire: "\u706B", earth: "\u571F" };
    var GROUP_CN = { self: "\u81EA\u4E3B\u72EC\u7ACB", output: "\u8868\u8FBE\u521B\u610F", resource: "\u5B66\u4E60\u7814\u7A76", wealth: "\u8D44\u6E90\u7ECF\u8425", authority: "\u89C4\u5219\u6267\u884C" };
    var JOBS = {
      output: ["\u5185\u5BB9\u7B56\u5212", "\u65B0\u5A92\u4F53\u8FD0\u8425", "\u6587\u6848\u7F16\u8F91", "\u8BBE\u8BA1 / \u89C6\u89C9", "\u4EA7\u54C1\u7B56\u5212", "\u5E02\u573A\u63A8\u5E7F", "\u6559\u5E08 / \u57F9\u8BAD", "\u6444\u5F71\u6444\u50CF"],
      authority: ["\u884C\u653F\u7BA1\u7406", "\u9879\u76EE\u7ECF\u7406", "\u516C\u52A1\u5458 / \u4E8B\u4E1A\u5355\u4F4D", "\u6CD5\u52A1\u5408\u89C4", "\u8D28\u91CF\u4F53\u7CFB\u7BA1\u7406", "\u8FD0\u8425\u7BA1\u7406", "\u533B\u9662 / \u5B66\u6821\u673A\u6784\u5C97\u4F4D"],
      resource: ["\u6559\u5E08", "\u7814\u7A76\u52A9\u7406", "\u6570\u636E\u5206\u6790", "\u56FE\u4E66 / \u4FE1\u606F\u7BA1\u7406", "\u7814\u53D1\u52A9\u7406", "\u533B\u5B66 / \u836F\u5B66\u76F8\u5173", "\u7F16\u8F91\u5BA1\u6821", "\u4E13\u4E1A\u8003\u8BC1\u7C7B\u5C97\u4F4D"],
      wealth: ["\u9500\u552E", "\u5546\u52A1\u62D3\u5C55", "\u7535\u5546\u8FD0\u8425", "\u8D22\u52A1 / \u5BA1\u8BA1", "\u91C7\u8D2D\u4F9B\u5E94\u94FE", "\u95E8\u5E97\u7ECF\u8425", "\u5E02\u573A\u5206\u6790", "\u9879\u76EE\u5546\u52A1"],
      self: ["\u5C0F\u56E2\u961F\u521B\u4E1A", "\u81EA\u7531\u804C\u4E1A", "\u9879\u76EE\u627F\u5305", "\u6280\u672F\u5DE5\u79CD", "\u9500\u552E\u4EE3\u7406", "\u5E73\u53F0\u63A5\u5355", "\u72EC\u7ACB\u5DE5\u4F5C\u5BA4"]
    };
    var ELEMENT_WORK_DIRS = {
      metal: ["\u8D22\u4F1A\u91D1\u878D", "\u6CD5\u52A1\u5408\u89C4", "\u673A\u68B0\u5236\u9020", "\u5DE5\u7A0B\u8D28\u68C0", "\u6570\u636E\u6838\u7B97"],
      wood: ["\u6559\u80B2\u57F9\u8BAD", "\u51FA\u7248\u7F16\u8F91", "\u8BBE\u8BA1", "\u533B\u836F\u5065\u5EB7", "\u519C\u6797\u56ED\u827A"],
      water: ["\u8D38\u6613\u7269\u6D41", "\u65B0\u5A92\u4F53\u4F20\u64AD", "\u65C5\u6E38\u670D\u52A1", "\u54A8\u8BE2", "\u6570\u636E\u5206\u6790"],
      fire: ["\u4F20\u5A92\u5185\u5BB9", "\u9910\u996E\u751F\u6D3B\u65B9\u5F0F", "\u80FD\u6E90\u7535\u5B50", "\u5E02\u573A\u6D3B\u52A8", "\u6444\u5F71\u89C6\u9891"],
      earth: ["\u5EFA\u7B51\u5730\u4EA7", "\u519C\u4E1A\u4ED3\u50A8", "\u884C\u653F\u7BA1\u7406", "\u4EBA\u529B\u8D44\u6E90", "\u4F9B\u5E94\u94FE"]
    };
    function groupCounts(ctx) {
      var counts = ctx && ctx.shishen && ctx.shishen.counts || {};
      var groups = ctx && ctx.shishen && ctx.shishen.groups || {};
      return {
        self: groups.self != null ? groups.self : (counts.biqian || 0) + (counts.jiecai || 0),
        output: groups.output != null ? groups.output : (counts.shishen || 0) + (counts.shangguan || 0),
        resource: groups.resource != null ? groups.resource : (counts.zhengyin || 0) + (counts.pianyin || 0),
        wealth: groups.wealth != null ? groups.wealth : (counts.zhengcai || 0) + (counts.piancai || 0),
        authority: groups.authority != null ? groups.authority : (counts.zhengguan || 0) + (counts.qisha || 0),
        raw: counts
      };
    }
    function topGroup(g) {
      var order = ["output", "authority", "resource", "wealth", "self"];
      var best = "self";
      var bestN = -1;
      order.forEach(function(k) {
        if (g[k] > bestN) {
          best = k;
          bestN = g[k];
        }
      });
      return { key: best, count: bestN };
    }
    function elementInfo(ctx) {
      var p = ctx && ctx.wuxing && ctx.wuxing.percents || {};
      var order = ["metal", "wood", "water", "fire", "earth"];
      var strong = order.slice().sort(function(a, b) {
        return (p[b] || 0) - (p[a] || 0);
      })[0];
      var weak = order.slice().sort(function(a, b) {
        return (p[a] || 0) - (p[b] || 0);
      })[0];
      var strongPct = Math.round(p[strong] || 0);
      var weakPct = Math.round(p[weak] || 0);
      return {
        strong,
        strongName: ELEMENT_CN[strong],
        strongPct,
        weak,
        weakName: ELEMENT_CN[weak],
        weakPct,
        text: "\u4ECE\u4E94\u884C\u5360\u6BD4\u770B\uFF0C" + ELEMENT_CN[strong] + "\u76F8\u5BF9\u7A81\u51FA\uFF08\u7EA6 " + strongPct + "%\uFF09\uFF0C" + ELEMENT_CN[weak] + "\u76F8\u5BF9\u5C11\u4E00\u4E9B\uFF08\u7EA6 " + weakPct + "%\uFF09\u3002"
      };
    }
    function card(title, body, evidence, source, detail) {
      return {
        title,
        body,
        evidence,
        source,
        detail: detail && detail.length ? detail : ["\u4EE5\u4E0A\u53EA\u662F\u503E\u5411\u53C2\u8003\uFF0C\u4E0D\u4EE3\u8868\u786E\u5B9A\u7ED3\u8BBA\u3002"]
      };
    }
    var ELEMENT_RELATION = {
      metal: "\u76F8\u5904\u4E2D\u66F4\u770B\u91CD\u8BF4\u5230\u505A\u5230\u3001\u8FB9\u754C\u6E05\u695A\u548C\u8BB2\u4FE1\u7528\u3002",
      wood: "\u76F8\u5904\u4E2D\u66F4\u770B\u91CD\u5171\u540C\u6210\u957F\u548C\u5F7C\u6B64\u7684\u8FDB\u6B65\u7A7A\u95F4\u3002",
      water: "\u76F8\u5904\u4E2D\u66F4\u770B\u91CD\u597D\u597D\u6C9F\u901A\u3001\u80FD\u7406\u89E3\u5BF9\u65B9\u7684\u60C5\u7EEA\u548C\u5904\u5883\u3002",
      fire: "\u76F8\u5904\u4E2D\u66F4\u770B\u91CD\u70ED\u60C5\u56DE\u5E94\u548C\u4E00\u70B9\u5C0F\u4EEA\u5F0F\u611F\u3002",
      earth: "\u76F8\u5904\u4E2D\u66F4\u770B\u91CD\u7A33\u5B9A\u3001\u7167\u987E\u548C\u65E5\u5E38\u7EC6\u8282\u91CC\u7684\u53EF\u9760\u3002"
    };
    var ELEMENT_WORK_STYLE = {
      metal: "\u505A\u4E8B\u4E60\u60EF\u5148\u628A\u6807\u51C6\u3001\u6B65\u9AA4\u548C\u8FB9\u754C\u5B9A\u6E05\u695A\uFF0C\u518D\u6309\u90E8\u5C31\u73ED\u63A8\u8FDB\uFF0C\u6BD4\u8F83\u5728\u610F\u8D28\u91CF\u548C\u51C6\u786E\u3002",
      wood: "\u505A\u4E8B\u559C\u6B22\u8FB9\u505A\u8FB9\u957F\uFF0C\u5148\u642D\u4E2A\u6846\u67B6\u518D\u9010\u6B65\u5B8C\u5584\uFF0C\u9002\u5408\u957F\u671F\u6253\u78E8\u3002",
      water: "\u505A\u4E8B\u4E60\u60EF\u5148\u89C2\u5BDF\u73AF\u5883\u518D\u8C03\u6574\u65B9\u6CD5\uFF0C\u9002\u5E94\u53D8\u5316\u5FEB\uFF0C\u64C5\u957F\u5728\u4FE1\u606F\u591A\u3001\u53D8\u5316\u5FEB\u7684\u573A\u666F\u91CC\u627E\u8DEF\u3002",
      fire: "\u505A\u4E8B\u70ED\u60C5\u6765\u5F97\u5FEB\uFF0C\u9002\u5408\u9636\u6BB5\u51B2\u523A\u548C\u9700\u8981\u5E26\u52A8\u6C14\u6C1B\u7684\u5DE5\u4F5C\uFF0C\u8BB0\u5F97\u7ED9\u81EA\u5DF1\u7559\u6536\u5C3E\u548C\u4F11\u606F\u65F6\u95F4\u3002",
      earth: "\u505A\u4E8B\u7A33\u624E\u7A33\u6253\uFF0C\u613F\u610F\u628A\u57FA\u7840\u505A\u624E\u5B9E\uFF0C\u9002\u5408\u9700\u8981\u8010\u5FC3\u548C\u957F\u671F\u575A\u6301\u7684\u5DE5\u4F5C\u3002"
    };
    function marriageExtras(ctx) {
      var g = groupCounts(ctx);
      var el = elementInfo(ctx);
      var map = ctx.pillars.pillars || ctx.pillars;
      var dayZhi = map.day.zhi;
      var top = topGroup(g);
      var roleMap = {
        output: "\u4F60\u5728\u5173\u7CFB\u91CC\u6BD4\u8F83\u613F\u610F\u8868\u8FBE\u771F\u5B9E\u611F\u53D7\uFF0C\u4E5F\u613F\u610F\u4E3B\u52A8\u5236\u9020\u4E92\u52A8\uFF1B\u6CE8\u610F\u522B\u4E00\u6B21\u628A\u60C5\u7EEA\u5168\u5012\u7ED9\u5BF9\u65B9\uFF0C\u7559\u4E00\u70B9\u6D88\u5316\u7684\u7A7A\u95F4\u3002",
        authority: "\u4F60\u770B\u91CD\u8D23\u4EFB\u611F\u548C\u5BF9\u65B9\u7684\u53EF\u9760\u7A0B\u5EA6\uFF0C\u5BB9\u6613\u7528\u300C\u5E94\u8BE5\u600E\u6837\u300D\u8981\u6C42\u5173\u7CFB\uFF0C\u9002\u5F53\u653E\u677E\u6807\u51C6\u4F1A\u66F4\u8F7B\u677E\u3002",
        resource: "\u4F60\u5728\u5173\u7CFB\u91CC\u504F\u6162\u70ED\uFF0C\u9700\u8981\u5148\u6709\u5B89\u5168\u611F\u548C\u88AB\u7406\u89E3\u7684\u611F\u89C9\uFF0C\u624D\u4F1A\u6162\u6162\u655E\u5F00\u81EA\u5DF1\u3002",
        wealth: "\u4F60\u6BD4\u8F83\u52A1\u5B9E\uFF0C\u4F1A\u4ECE\u65E5\u5E38\u6295\u5165\u548C\u73B0\u5B9E\u5B89\u6392\u5224\u65AD\u5BF9\u65B9\u662F\u5426\u8BA4\u771F\uFF0C\u4E5F\u613F\u610F\u4E3A\u5173\u7CFB\u5B9E\u9645\u4ED8\u51FA\u3002",
        self: "\u4F60\u72EC\u7ACB\u6027\u5F3A\uFF0C\u9700\u8981\u4FDD\u7559\u81EA\u5DF1\u7684\u7A7A\u95F4\uFF1B\u63D0\u524D\u8BF4\u6E05\u8FB9\u754C\u548C\u9700\u8981\uFF0C\u80FD\u5C11\u5F88\u591A\u8BEF\u4F1A\u3002"
      };
      return [
        card(
          "\u65E5\u5E38\u76F8\u5904",
          "\u4F60\u5728\u4EB2\u5BC6\u5173\u7CFB\u91CC\u66F4\u504F\u597D" + (BRANCH_LABEL[dayZhi] || "\u5185\u655B") + "\u7684\u65B9\u5F0F\uFF1A\u6BD4\u8D77\u70ED\u70C8\u5F00\u573A\uFF0C\u4F60\u66F4\u5728\u610F\u5BF9\u65B9\u5728\u65E5\u5E38\u7EC6\u8282\u91CC\u662F\u5426\u7A33\u5B9A\u4E00\u81F4\u3002",
          "\u65E5\u652F\uFF1A" + dayZhi + " \xB7 " + (BRANCH_LABEL[dayZhi] || ""),
          "\u51FA\u751F\u4FE1\u606F \xB7 \u76F8\u5904\u503E\u5411",
          ["\u5BF9\u65B9\u8868\u8FBE\u65B9\u5F0F\u548C\u4F60\u4E0D\u540C\u65F6\uFF0C\u5148\u89C2\u5BDF\u884C\u52A8\u518D\u4E0B\u7ED3\u8BBA\u3002", "\u628A\u300C\u6211\u5728\u610F\u4EC0\u4E48\u300D\u8BF4\u5177\u4F53\uFF0C\u6BD4\u8BA9\u5BF9\u65B9\u731C\u66F4\u6709\u6548\u3002"]
        ),
        card(
          "\u611F\u60C5\u4E2D\u7684\u4F60",
          roleMap[top.key],
          "\u6700\u7A81\u51FA\u7684\u503E\u5411\uFF1A" + GROUP_CN[top.key],
          "\u51FA\u751F\u4FE1\u606F \xB7 \u611F\u60C5\u503E\u5411",
          ["\u540C\u4E00\u7C7B\u503E\u5411\u5728\u4E0D\u540C\u5173\u7CFB\u91CC\u8868\u73B0\u4E0D\u540C\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002"]
        ),
        card(
          "\u76F8\u5904\u8282\u594F",
          el.text + (ELEMENT_RELATION[el.strong] || "") + "\u76F8\u5BF9\u504F\u5C11\u7684" + el.weakName + "\u63D0\u9192\u4F60\uFF1A\u4E0D\u5FC5\u7528\u81EA\u5DF1\u7684\u5F3A\u9879\u53BB\u8981\u6C42\u5BF9\u65B9\u540C\u6B65\uFF0C\u7ED9\u5F7C\u6B64\u4E0D\u540C\u7684\u8282\u594F\u7559\u70B9\u7A7A\u95F4\u3002",
          "\u76F8\u5BF9\u7A81\u51FA\uFF1A" + el.strongName + " " + el.strongPct + "% \xB7 \u76F8\u5BF9\u504F\u5C11\uFF1A" + el.weakName + " " + el.weakPct + "%",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u4E94\u884C\u5360\u6BD4",
          ["\u4E92\u8865\u4E0D\u662F\u8C01\u6539\u53D8\u8C01\uFF0C\u800C\u662F\u770B\u89C1\u5DEE\u5F02\u540E\u91CD\u65B0\u5206\u5DE5\u3002"]
        ),
        card(
          "\u6C9F\u901A\u5C0F\u5EFA\u8BAE",
          g.output >= 2 ? "\u4F60\u8868\u8FBE\u6B32\u8F83\u5F3A\uFF0C\u5EFA\u8BAE\u628A\u300C\u611F\u53D7\u300D\u548C\u300C\u8BF7\u6C42\u300D\u5206\u5F00\u8BF4\uFF1A\u5148\u8BF4\u611F\u53D7\uFF0C\u518D\u7ED9\u4E00\u4E2A\u5177\u4F53\u53EF\u6267\u884C\u7684\u5C0F\u8BF7\u6C42\u3002" : g.resource >= 2 ? "\u4F60\u4E60\u60EF\u5148\u5728\u5FC3\u91CC\u6D88\u5316\uFF0C\u5EFA\u8BAE\u91CD\u8981\u7684\u4E8B\u522B\u8BA9\u5BF9\u65B9\u731C\uFF0C\u7528\u4E00\u4E24\u53E5\u8BDD\u8BF4\u660E\u4F60\u7684\u60F3\u6CD5\u548C\u9700\u8981\u3002" : g.authority >= 2 ? "\u4F60\u91CD\u89C6\u89C4\u5219\u4E0E\u627F\u8BFA\uFF0C\u5EFA\u8BAE\u5728\u8868\u8FBE\u671F\u5F85\u65F6\u7559\u51FA\u5F39\u6027\uFF0C\u628A\u300C\u5FC5\u987B\u300D\u6362\u6210\u300C\u6211\u5E0C\u671B\u300D\u3002" : "\u4F60\u6574\u4F53\u8282\u594F\u8F83\u7A33\uFF0C\u4FDD\u6301\u65E5\u5E38\u7684\u5C0F\u5206\u4EAB\u548C\u53CA\u65F6\u56DE\u5E94\uFF0C\u6BD4\u4E00\u6B21\u957F\u8C08\u66F4\u80FD\u79EF\u7D2F\u4FE1\u4EFB\u3002",
          "\u8868\u8FBE\u7C7B " + g.output + " \u9879 \xB7 \u5B66\u4E60\u7C7B " + g.resource + " \u9879 \xB7 \u89C4\u5219\u7C7B " + g.authority + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u6C9F\u901A\u503E\u5411",
          ["\u6C9F\u901A\u65B9\u5F0F\u53EF\u4EE5\u7EC3\u4E60\uFF0C\u547D\u7406\u53EA\u63D0\u793A\u503E\u5411\u3002", "\u5C0A\u91CD\u5BF9\u65B9\u8282\u594F\uFF0C\u4E5F\u5C0A\u91CD\u81EA\u5DF1\u7684\u8FB9\u754C\u3002"]
        )
      ];
    }
    function careerExtras(ctx) {
      var g = groupCounts(ctx);
      var el = elementInfo(ctx);
      var top = topGroup(g);
      var jobs = JOBS[top.key] || JOBS.output;
      var elementJobs = ELEMENT_WORK_DIRS[el.strong] || [];
      var styleMap = {
        output: "\u4F60\u70B9\u5B50\u591A\u3001\u613F\u610F\u8868\u8FBE\uFF0C\u9002\u5408\u80FD\u51FA\u521B\u610F\u3001\u505A\u5185\u5BB9\u6216\u548C\u5916\u90E8\u6C9F\u901A\u7684\u5DE5\u4F5C\uFF0C\u6D41\u7A0B\u7279\u522B\u7EC6\u7684\u5C97\u4F4D\u4F1A\u8BA9\u4F60\u89C9\u5F97\u675F\u624B\u675F\u811A\u3002",
        authority: "\u4F60\u5728\u804C\u8D23\u6E05\u695A\u3001\u6D41\u7A0B\u660E\u786E\u7684\u56E2\u961F\u91CC\u66F4\u7A33\uFF0C\u613F\u610F\u625B\u4E8B\uFF0C\u4E5F\u5BB9\u6613\u5BF9\u81EA\u5DF1\u8981\u6C42\u8FC7\u9AD8\u3002",
        resource: "\u4F60\u64C5\u957F\u5B66\u4E60\u548C\u94BB\u7814\uFF0C\u8FDB\u5165\u65B0\u9886\u57DF\u4E0A\u624B\u624E\u5B9E\uFF0C\u9002\u5408\u9700\u8981\u957F\u671F\u79EF\u7D2F\u3001\u8D8A\u8001\u8D8A\u5403\u9999\u7684\u4E13\u4E1A\u65B9\u5411\u3002",
        wealth: "\u4F60\u5BF9\u7ED3\u679C\u548C\u8D44\u6E90\u6BD4\u8F83\u654F\u611F\uFF0C\u76EE\u6807\u660E\u786E\u65F6\u6267\u884C\u529B\u5F3A\uFF0C\u9002\u5408\u548C\u4E1A\u52A1\u3001\u7ECF\u8425\u3001\u9879\u76EE\u7ED3\u679C\u76F4\u63A5\u76F8\u5173\u7684\u5DE5\u4F5C\u3002",
        self: "\u4F60\u81EA\u4E3B\u6027\u5F3A\uFF0C\u4E0D\u592A\u559C\u6B22\u88AB\u6BCF\u4E00\u6B65\u90FD\u5B89\u6392\u597D\uFF0C\u72EC\u7ACB\u8D1F\u8D23\u4E00\u5757\u4E1A\u52A1\u6216\u5C0F\u56E2\u961F\u534F\u4F5C\u66F4\u80FD\u53D1\u6325\u4E3B\u52A8\u6027\u3002"
      };
      return [
        card(
          "\u9002\u5408\u7684\u5DE5\u4F5C",
          styleMap[top.key] + "\u53EF\u4EE5\u4F18\u5148\u8003\u8651\uFF1A" + jobs.slice(0, 5).join("\u3001") + "\u3002",
          "\u5DE5\u4F5C\u98CE\u683C\uFF1A" + GROUP_CN[top.key] + " \u6700\u7A81\u51FA",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u5DE5\u4F5C\u65B9\u5411\u53C2\u8003",
          ["\u5148\u9009 1-2 \u4E2A\u65B9\u5411\u53BB\u5B9E\u4E60\u3001\u793E\u56E2\u6216\u9879\u76EE\u91CC\u8BD5\u4E00\u8BD5\uFF0C\u518D\u51B3\u5B9A\u957F\u671F\u8D70\u54EA\u6761\u8DEF\u3002", "\u5DE5\u4F5C\u6CA1\u6709\u6807\u51C6\u7B54\u6848\uFF0C\u9002\u5408\u81EA\u5DF1\u8282\u594F\u548C\u5174\u8DA3\u7684\u66F4\u91CD\u8981\u3002"]
        ),
        card(
          "\u884C\u4E1A\u53C2\u8003",
          el.text + "\u4E5F\u53EF\u4EE5\u987A\u4FBF\u4E86\u89E3\u8FD9\u4E9B\u884C\u4E1A\uFF1A" + elementJobs.slice(0, 4).join("\u3001") + "\u3002",
          "\u76F8\u5BF9\u7A81\u51FA\uFF1A" + el.strongName + " " + el.strongPct + "% \xB7 \u76F8\u5BF9\u504F\u5C11\uFF1A" + el.weakName + " " + el.weakPct + "%",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u884C\u4E1A\u65B9\u5411",
          ["\u884C\u4E1A\u53EA\u662F\u4E86\u89E3\u5165\u53E3\uFF0C\u4E0D\u4EE3\u8868\u53EA\u80FD\u9009\u8FD9\u4E9B\u3002"]
        ),
        card(
          "\u5DE5\u4F5C\u8282\u594F",
          ELEMENT_WORK_STYLE[el.strong] + "\u76F8\u5BF9\u504F\u5C11\u7684" + el.weakName + "\u8FD9\u4E00\u5757\uFF0C\u53EF\u4EE5\u591A\u501F\u52A9\u5DE5\u5177\u3001\u6D41\u7A0B\u6216\u540C\u4F34\u5206\u62C5\uFF0C\u4E0D\u5FC5\u6837\u6837\u90FD\u9760\u81EA\u5DF1\u3002",
          "\u76F8\u5BF9\u7A81\u51FA\uFF1A" + el.strongName + " \xB7 \u76F8\u5BF9\u504F\u5C11\uFF1A" + el.weakName,
          "\u51FA\u751F\u4FE1\u606F \xB7 \u505A\u4E8B\u65B9\u5F0F",
          ["\u628A\u5F3A\u9879\u7528\u5728\u5BF9\u7684\u73AF\u8282\uFF0C\u6BD4\u786C\u8865\u77ED\u677F\u66F4\u7701\u529B\u3002"]
        ),
        card(
          "\u56E2\u961F\u89D2\u8272",
          g.authority >= 2 ? "\u5728\u56E2\u961F\u91CC\u4F60\u5BB9\u6613\u627F\u62C5\u5B9A\u89C4\u5219\u3001\u515C\u7ED3\u679C\u7684\u89D2\u8272\uFF0C\u9002\u5408\u628A\u76EE\u6807\u62C6\u6210\u6E05\u6670\u6B65\u9AA4\u4EA4\u7ED9\u4F19\u4F34\u3002" : g.output >= 2 ? "\u5728\u56E2\u961F\u91CC\u4F60\u5BB9\u6613\u627F\u62C5\u51FA\u4E3B\u610F\u3001\u505A\u8868\u8FBE\u7684\u89D2\u8272\uFF0C\u628A\u60F3\u6CD5\u5199\u6210\u53EF\u6267\u884C\u7684\u6E05\u5355\u4F1A\u66F4\u6709\u63A8\u52A8\u529B\u3002" : g.resource >= 2 ? "\u5728\u56E2\u961F\u91CC\u4F60\u5BB9\u6613\u627F\u62C5\u7814\u7A76\u4E0E\u628A\u5173\u7684\u89D2\u8272\uFF0C\u4E0B\u7ED3\u8BBA\u524D\u9700\u8981\u8DB3\u591F\u4F9D\u636E\uFF0C\u4E5F\u80FD\u5E2E\u56E2\u961F\u907F\u5751\u3002" : "\u5728\u56E2\u961F\u91CC\u4F60\u504F\u5411\u914D\u5408\u4E0E\u8865\u4F4D\uFF0C\u91CD\u8981\u9879\u76EE\u91CC\u4E3B\u52A8\u8BA4\u9886\u4E00\u5757\u660E\u786E\u804C\u8D23\uFF0C\u4F1A\u8BA9\u8D21\u732E\u66F4\u88AB\u770B\u89C1\u3002",
          "\u89C4\u5219\u7C7B " + g.authority + " \u9879 \xB7 \u8868\u8FBE\u7C7B " + g.output + " \u9879 \xB7 \u5B66\u4E60\u7C7B " + g.resource + " \u9879 \xB7 \u81EA\u4E3B\u7C7B " + g.self + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u534F\u4F5C\u503E\u5411",
          ["\u89D2\u8272\u53EF\u4EE5\u968F\u9879\u76EE\u8C03\u6574\uFF0C\u4E0D\u5FC5\u56FA\u5B9A\u5728\u4E00\u79CD\u5206\u5DE5\u91CC\u3002", "\u4EE5\u4E0A\u662F\u503E\u5411\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u804C\u4E1A\u9009\u62E9\u5EFA\u8BAE\u3002"]
        )
      ];
    }
    function wealthExtras(ctx) {
      var g = groupCounts(ctx);
      var el = elementInfo(ctx);
      var top = topGroup(g);
      var wayMap = {
        output: "\u4F60\u7684\u6536\u5165\u66F4\u5BB9\u6613\u4ECE\u300C\u4F5C\u54C1\u4E0E\u8868\u8FBE\u300D\u6765\uFF1A\u628A\u64C5\u957F\u7684\u4E8B\u505A\u6210\u522B\u4EBA\u770B\u5F97\u89C1\u7684\u6210\u679C\uFF0C\u673A\u4F1A\u4F1A\u968F\u7740\u53E3\u7891\u6162\u6162\u79EF\u7D2F\u3002",
        authority: "\u4F60\u7684\u6536\u5165\u66F4\u5BB9\u6613\u4ECE\u300C\u8D23\u4EFB\u4E0E\u4F4D\u7F6E\u300D\u6765\uFF1A\u627F\u62C5\u66F4\u660E\u786E\u7684\u8D23\u4EFB\u3001\u628A\u6D41\u7A0B\u505A\u597D\uFF0C\u56DE\u62A5\u5F80\u5F80\u8DDF\u7740\u804C\u8D23\u8D70\u3002",
        resource: "\u4F60\u7684\u6536\u5165\u66F4\u5BB9\u6613\u4ECE\u300C\u4E13\u4E1A\u4E0E\u79EF\u7D2F\u300D\u6765\uFF1A\u957F\u671F\u5B66\u4E60\u548C\u4E13\u4E1A\u8BC1\u4E66\u662F\u4F60\u7684\u5E95\u6C14\uFF0C\u9002\u5408\u7A33\u6B65\u79EF\u7D2F\u3002",
        wealth: "\u4F60\u5BF9\u673A\u4F1A\u548C\u8D44\u6E90\u6D41\u52A8\u6BD4\u8F83\u654F\u611F\uFF0C\u9002\u5408\u628A\u6536\u5165\u6765\u6E90\u7406\u6E05\u695A\uFF0C\u533A\u5206\u7A33\u5B9A\u6536\u5165\u548C\u673A\u4F1A\u578B\u6536\u5165\u3002",
        self: "\u4F60\u66F4\u770B\u91CD\u81EA\u4E3B\uFF0C\u6536\u5165\u4E0A\u9002\u5408\u4FDD\u7559\u4E00\u90E8\u5206\u81EA\u5DF1\u53EF\u638C\u63A7\u7684\u9879\u76EE\u6216\u526F\u4E1A\u7A7A\u95F4\uFF0C\u4F46\u6CE8\u610F\u522B\u94FA\u5F97\u592A\u6563\u3002"
      };
      return [
        card(
          "\u6536\u5165\u6765\u6E90",
          wayMap[top.key],
          "\u6700\u7A81\u51FA\u7684\u503E\u5411\uFF1A" + GROUP_CN[top.key],
          "\u51FA\u751F\u4FE1\u606F \xB7 \u6536\u5165\u503E\u5411",
          ["\u6536\u5165\u65B9\u5F0F\u53EA\u662F\u503E\u5411\uFF0C\u5B9E\u9645\u884C\u52A8\u4E0E\u9009\u62E9\u66F4\u5173\u952E\u3002"]
        ),
        card(
          "\u5206\u914D\u4E0E\u8FB9\u754C",
          g.self >= 2 ? "\u5728\u5171\u540C\u6295\u5165\u3001\u5408\u4F19\u3001\u501F\u8D37\u8FD9\u7C7B\u573A\u666F\u91CC\uFF0C\u5C24\u5176\u9700\u8981\u628A\u89C4\u5219\u5199\u5728\u524D\u9762\uFF1A\u51FA\u591A\u5C11\u3001\u600E\u4E48\u5206\u3001\u4EC0\u4E48\u65F6\u5019\u9000\u51FA\u3002" : "\u4F60\u5728\u5171\u540C\u6D88\u8D39\u548C\u4EBA\u60C5\u5F80\u6765\u4E2D\u76F8\u5BF9\u7406\u6027\uFF0C\u4F46\u4ECD\u5EFA\u8BAE\u7ED9\u5927\u989D\u652F\u51FA\u8BBE\u4E00\u4E2A\u51B7\u9759\u671F\u3002",
          "\u81EA\u4E3B\u7C7B " + g.self + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u76F8\u5904\u8FB9\u754C",
          ["\u719F\u4EBA\u4E4B\u95F4\u5148\u628A\u89C4\u5219\u8BF4\u6E05\u695A\uFF0C\u662F\u5BF9\u5173\u7CFB\u7684\u4FDD\u62A4\u3002"]
        ),
        card(
          "\u6536\u652F\u8282\u594F",
          el.strong === "fire" || el.strong === "wood" ? "\u4F60\u5BB9\u6613\u4E00\u65F6\u5174\u8D77\u6D88\u8D39\u6216\u6295\u5165\u65B0\u673A\u4F1A\uFF0C\u5EFA\u8BAE\u628A\u300C\u60F3\u4E70/\u60F3\u6295\u300D\u548C\u300C\u51B3\u5B9A\u300D\u9694\u5F00 24 \u5C0F\u65F6\u3002" : el.strong === "water" || el.strong === "metal" ? "\u4F60\u7684\u5224\u65AD\u504F\u7406\u6027\uFF0C\u5BB9\u6613\u5728\u7EC6\u8282\u4E0A\u7701\u94B1\u5374\u5FFD\u7565\u5927\u9879\uFF0C\u5EFA\u8BAE\u5148\u770B\u5927\u989D\u652F\u51FA\u7ED3\u6784\u518D\u770B\u5C0F\u989D\u4F18\u60E0\u3002" : "\u4F60\u7684\u8282\u594F\u504F\u7A33\uFF0C\u9002\u5408\u56FA\u5B9A\u50A8\u84C4\u52A0\u660E\u786E\u9884\u7B97\u7684\u65B9\u5F0F\uFF0C\u6309\u90E8\u5C31\u73ED\u6BD4\u9891\u7E41\u8C03\u6574\u66F4\u9002\u5408\u4F60\u3002",
          "\u76F8\u5BF9\u7A81\u51FA\uFF1A" + el.strongName + " " + el.strongPct + "%",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u6D88\u8D39\u8282\u594F",
          ["\u7406\u8D22\u4E60\u60EF\u53EF\u4EE5\u6162\u6162\u8C03\u6574\uFF0C\u5148\u4ECE\u8BB0\u8D26\u4E00\u5468\u5F00\u59CB\u3002"]
        ),
        card(
          "\u8D22\u52A1\u5C0F\u5EFA\u8BAE",
          g.wealth >= 2 ? "\u4F60\u5173\u6CE8\u6536\u5165\u5F88\u6B63\u5E38\uFF0C\u4F46\u4E5F\u5BB9\u6613\u628A\u5B89\u5168\u611F\u5B8C\u5168\u7ED1\u5728\u6570\u5B57\u4E0A\uFF0C\u5EFA\u8BAE\u7559\u51FA\u300C\u975E\u91D1\u94B1\u300D\u7684\u6210\u5C31\u611F\u6765\u6E90\u3002" : g.wealth === 0 ? "\u94B1\u5E38\u5E38\u662F\u505A\u4E8B\u4E4B\u540E\u7684\u7ED3\u679C\uFF0C\u5EFA\u8BAE\u6709\u610F\u8BC6\u5730\u7ED9\u81EA\u5DF1\u7684\u6210\u679C\u5B9A\u4EF7\uFF0C\u4E0D\u8981\u4E0D\u597D\u610F\u601D\u8C08\u56DE\u62A5\u3002" : "\u4F60\u7684\u7528\u94B1\u76EE\u6807\u6BD4\u8F83\u96C6\u4E2D\uFF0C\u5EFA\u8BAE\u628A\u957F\u671F\u76EE\u6807\u548C\u65E5\u5E38\u9884\u7B97\u5206\u5F00\u7BA1\u7406\uFF0C\u907F\u514D\u4E92\u76F8\u6324\u5360\u3002",
          "\u8D44\u6E90\u7C7B " + g.wealth + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u8D22\u52A1\u4E60\u60EF",
          ["\u672C\u9879\u4EC5\u63CF\u8FF0\u503E\u5411\uFF0C\u4E0D\u6784\u6210\u4EFB\u4F55\u6295\u8D44\u5EFA\u8BAE\u3002", "\u4EFB\u4F55\u7406\u8D22\u51B3\u5B9A\u90FD\u5E94\u7ED3\u5408\u81EA\u8EAB\u98CE\u9669\u627F\u53D7\u80FD\u529B\u3002"]
        )
      ];
    }
    function helperExtras(ctx) {
      var g = groupCounts(ctx);
      var el = elementInfo(ctx);
      return [
        card(
          "\u52A9\u529B\u6765\u6E90",
          g.resource >= 2 ? "\u957F\u8F88\u3001\u8001\u5E08\u3001\u524D\u8F88\u6216\u6709\u7ECF\u9A8C\u7684\u540C\u4E8B\u66F4\u5BB9\u6613\u5E2E\u5230\u4F60\uFF0C\u9047\u5230\u96BE\u9898\u65F6\u4E3B\u52A8\u8BF7\u6559\u5F80\u5F80\u6709\u56DE\u5E94\u3002" : g.self >= 2 ? "\u540C\u8F88\u3001\u540C\u5B66\u3001\u5E76\u80A9\u505A\u4E8B\u7684\u4F19\u4F34\u662F\u4F60\u7684\u4E3B\u8981\u52A9\u529B\uFF0C\u4E92\u76F8\u642D\u628A\u624B\u66F4\u5BB9\u6613\u628A\u4E8B\u60C5\u63A8\u8FDB\u3002" : "\u4E0D\u540C\u9636\u6BB5\u4F1A\u9047\u5230\u4E0D\u540C\u7C7B\u578B\u7684\u5E2E\u624B\uFF0C\u5173\u952E\u662F\u4F60\u613F\u4E0D\u613F\u610F\u5148\u5F00\u53E3\u6C42\u52A9\u3002",
          "\u5B66\u4E60\u7C7B " + g.resource + " \u9879 \xB7 \u81EA\u4E3B\u7C7B " + g.self + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u52A9\u529B\u503E\u5411",
          ["\u8D35\u4EBA\u4E0D\u662F\u7B49\u6765\u7684\uFF0C\u4E3B\u52A8\u6C42\u52A9\u548C\u53CD\u9988\u4F1A\u8BA9\u5173\u7CFB\u66F4\u7A33\u3002"]
        ),
        card(
          "\u538B\u529B\u6765\u6E90",
          g.authority >= 2 ? "\u5916\u90E8\u8981\u6C42\u548C\u7ADE\u4E89\u538B\u529B\u4E0D\u5C11\uFF0C\u4F60\u5BB9\u6613\u81EA\u5DF1\u625B\u4E8B\uFF0C\u4F46\u957F\u671F\u7D27\u7EF7\u4F1A\u6D88\u8017\u72B6\u6001\uFF0C\u8BB0\u5F97\u7ED9\u81EA\u5DF1\u7559\u6062\u590D\u65F6\u95F4\u3002" : g.raw.jiecai >= 2 ? "\u540C\u8F88\u7ADE\u4E89\u6216\u5229\u76CA\u5206\u914D\u5BB9\u6613\u5E26\u6765\u6469\u64E6\uFF0C\u63D0\u524D\u8BF4\u6E05\u8FB9\u754C\u80FD\u7701\u6389\u5F88\u591A\u5185\u8017\u3002" : "\u4EBA\u9645\u538B\u529B\u4E0D\u91CD\uFF0C\u66F4\u591A\u6765\u81EA\u81EA\u5DF1\u5BF9\u81EA\u5DF1\u7684\u8981\u6C42\uFF0C\u9002\u5F53\u964D\u4F4E\u5B8C\u7F8E\u6807\u51C6\u4F1A\u66F4\u8F7B\u677E\u3002",
          "\u89C4\u5219\u7C7B " + g.authority + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u538B\u529B\u503E\u5411",
          ["\u611F\u5230\u88AB\u6D88\u8017\u65F6\uFF0C\u5148\u62C9\u5F00\u8DDD\u79BB\u518D\u5224\u65AD\uFF0C\u4E0D\u5FC5\u6025\u7740\u7ED9\u5173\u7CFB\u4E0B\u5B9A\u4E49\u3002"]
        ),
        card(
          "\u793E\u4EA4\u8282\u594F",
          el.strong === "fire" || el.strong === "wood" ? "\u4F60\u7684\u793E\u4EA4\u80FD\u91CF\u504F\u4E3B\u52A8\uFF0C\u5BB9\u6613\u6210\u4E3A\u7EC4\u7EC7\u8005\uFF0C\u4F46\u4E5F\u8981\u7559\u72EC\u5904\u65F6\u95F4\u5145\u7535\uFF0C\u522B\u628A\u70ED\u95F9\u5F53\u6210\u5FC5\u987B\u3002" : el.strong === "water" || el.strong === "metal" ? "\u4F60\u7684\u793E\u4EA4\u504F\u7406\u6027\u6162\u70ED\uFF0C\u66F4\u9002\u5408\u5C0F\u5708\u5B50\u6DF1\u804A\uFF0C\u4E0D\u5FC5\u5F3A\u8FEB\u81EA\u5DF1\u9002\u5E94\u9AD8\u9891\u6CDB\u793E\u4EA4\u3002" : "\u4F60\u7684\u793E\u4EA4\u8282\u594F\u504F\u7A33\u5B9A\uFF0C\u719F\u6089\u7684\u957F\u671F\u5173\u7CFB\u6BD4\u4E0D\u65AD\u8BA4\u8BC6\u65B0\u4EBA\u66F4\u80FD\u8BA9\u4F60\u653E\u677E\u3002",
          "\u76F8\u5BF9\u7A81\u51FA\uFF1A" + el.strongName + " " + el.strongPct + "%",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u793E\u4EA4\u8282\u594F",
          ["\u6309\u81EA\u5DF1\u7684\u80FD\u91CF\u8282\u594F\u793E\u4EA4\uFF0C\u6BD4\u786C\u6491\u66F4\u53EF\u6301\u7EED\u3002"]
        ),
        card(
          "\u76F8\u5904\u5EFA\u8BAE",
          g.output >= 2 ? "\u4F60\u8868\u8FBE\u76F4\u63A5\uFF0C\u9047\u5230\u5206\u6B67\u65F6\u5148\u542C\u5B8C\u5BF9\u65B9\u518D\u56DE\u5E94\uFF0C\u4F1A\u51CF\u5C11\u300C\u660E\u660E\u662F\u4E3A\u4F60\u597D\u5374\u5435\u8D77\u6765\u300D\u7684\u60C5\u51B5\u3002" : g.authority >= 2 ? "\u4F60\u4E60\u60EF\u7528\u89C4\u5219\u5224\u65AD\u5BF9\u9519\uFF0C\u4EA4\u670B\u53CB\u53EF\u4EE5\u5C11\u4E00\u70B9\u6807\u51C6\u3001\u591A\u4E00\u70B9\u7406\u89E3\uFF0C\u4E0D\u7528\u6025\u7740\u628A\u4EBA\u5F52\u7C7B\u3002" : "\u4F60\u6574\u4F53\u504F\u6E29\u548C\uFF0C\u9047\u5230\u8D8A\u754C\u7684\u8981\u6C42\u65F6\u7EC3\u4E60\u8BF4\u51FA\u300C\u8FD9\u6B21\u6211\u4E0D\u65B9\u4FBF\u300D\uFF0C\u8FB9\u754C\u6E05\u6670\u53CD\u800C\u66F4\u8F7B\u677E\u3002",
          "\u8868\u8FBE\u7C7B " + g.output + " \u9879 \xB7 \u89C4\u5219\u7C7B " + g.authority + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u76F8\u5904\u5EFA\u8BAE",
          ["\u672C\u9879\u53EA\u63CF\u8FF0\u503E\u5411\uFF0C\u4E0D\u9488\u5BF9\u4EFB\u4F55\u5177\u4F53\u7684\u4EBA\u505A\u8BC4\u4EF7\u3002"]
        )
      ];
    }
    function childrenExtras(ctx) {
      var g = groupCounts(ctx);
      var counts = g.raw;
      var isMale = ctx.gender === "male";
      var starKeys = isMale ? ["zhengguan", "qisha"] : ["shishen", "shangguan"];
      var starNames = isMale ? "\u5B98\u6740" : "\u98DF\u4F24";
      var n = starKeys.reduce(function(acc, k) {
        return acc + (counts[k] || 0);
      }, 0);
      return [
        card(
          "\u966A\u4F34\u98CE\u683C",
          n >= 2 ? "\u4F60\u5BF9\u665A\u8F88\u7684\u4E8B\u6295\u5165\u4E0D\u5C11\u6CE8\u610F\u529B\uFF0C\u5BB9\u6613\u4E3B\u52A8\u627F\u62C5\u7167\u987E\u548C\u5F15\u5BFC\uFF0C\u4F46\u4E5F\u53EF\u4EE5\u7ED9\u5F7C\u6B64\u7559\u4E00\u70B9\u5598\u606F\u7A7A\u95F4\u3002" : n === 1 ? "\u4F60\u548C\u665A\u8F88\u76F8\u5904\u8BB2\u7A76\u5206\u5BF8\uFF0C\u613F\u610F\u5728\u5173\u952E\u65F6\u523B\u7ED9\u5EFA\u8BAE\uFF0C\u4E5F\u5C0A\u91CD\u5BF9\u65B9\u81EA\u5DF1\u7684\u9009\u62E9\u3002" : "\u4F60\u548C\u665A\u8F88\u7684\u5173\u7CFB\u66F4\u4F9D\u8D56\u540E\u5929\u76F8\u5904\u4E0E\u7ECF\u8425\uFF0C\u591A\u4E00\u70B9\u7A33\u5B9A\u966A\u4F34\uFF0C\u5173\u7CFB\u4F1A\u6162\u6162\u4EB2\u8FD1\u3002",
          (isMale ? "\u7537\u547D" : "\u5973\u547D") + "\u4EE5" + starNames + "\u4E3A\u5B50\u5973\u661F\uFF0C\u5171 " + n + " \u4F4D",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u966A\u4F34\u503E\u5411",
          ["\u8FD9\u91CC\u7684\u5B50\u5973\u661F\u53EA\u6307\u4E0E\u665A\u8F88\u76F8\u5904\u7684\u503E\u5411\u3002"]
        ),
        card(
          "\u8010\u5FC3\u4E0E\u89C4\u5219",
          g.resource + g.authority >= 3 ? "\u4F60\u5BB9\u6613\u65E2\u60F3\u7167\u987E\u5230\u4F4D\u53C8\u60F3\u7ACB\u597D\u89C4\u77E9\uFF0C\u5EFA\u8BAE\u628A\u300C\u5B89\u5168\u5E95\u7EBF\u300D\u548C\u300C\u53EF\u4EE5\u5546\u91CF\u7684\u4E8B\u300D\u5206\u5F00\u3002" : g.output >= 2 ? "\u4F60\u66F4\u64C5\u957F\u7528\u804A\u5929\u548C\u966A\u4F34\u5EFA\u7ACB\u5173\u7CFB\uFF0C\u89C4\u5219\u6700\u597D\u5C11\u800C\u6E05\u695A\uFF0C\u8BF4\u4E00\u904D\u5E76\u505A\u5230\u6BD4\u53CD\u590D\u5FF5\u53E8\u6709\u7528\u3002" : "\u4F60\u6574\u4F53\u8282\u594F\u8F83\u6E29\u548C\uFF0C\u966A\u4F34\u91CD\u5728\u7A33\u5B9A\u51FA\u73B0\u7684\u65E5\u5E38\u5C0F\u4E8B\uFF0C\u6BD4\u5076\u5C14\u7684\u5927\u5B89\u6392\u66F4\u80FD\u5EFA\u7ACB\u4FE1\u4EFB\u3002",
          "\u5B66\u4E60\u7C7B " + g.resource + " \u9879 \xB7 \u89C4\u5219\u7C7B " + g.authority + " \u9879 \xB7 \u8868\u8FBE\u7C7B " + g.output + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u76F8\u5904\u65B9\u5F0F",
          ["\u76F8\u5904\u65B9\u5F0F\u53EF\u4EE5\u968F\u5B69\u5B50\u5E74\u9F84\u8C03\u6574\u3002"]
        ),
        card(
          "\u6C9F\u901A\u5C0F\u5EFA\u8BAE",
          isMale ? "\u5BF9\u665A\u8F88\u591A\u95EE\u300C\u4F60\u600E\u4E48\u770B\u300D\uFF0C\u7ED9\u5BF9\u65B9\u8868\u8FBE\u7684\u7A7A\u95F4\uFF0C\u4F1A\u6BD4\u76F4\u63A5\u7ED9\u7B54\u6848\u66F4\u6709\u5E2E\u52A9\u3002" : "\u5BF9\u665A\u8F88\u591A\u80AF\u5B9A\u5177\u4F53\u7684\u884C\u4E3A\u548C\u52AA\u529B\uFF0C\u5C11\u7528\u6BD4\u8F83\u5F0F\u8868\u8FBE\uFF0C\u4F1A\u8BA9\u5BF9\u65B9\u66F4\u613F\u610F\u4E3B\u52A8\u5206\u4EAB\u3002",
          "\u6027\u522B\u89C6\u89D2\uFF1A" + (isMale ? "\u7537\u547D\u4EE5\u5B98\u6740\u4E3A\u5B50\u5973\u661F" : "\u5973\u547D\u4EE5\u98DF\u4F24\u4E3A\u5B50\u5973\u661F"),
          "\u51FA\u751F\u4FE1\u606F \xB7 \u6C9F\u901A\u5EFA\u8BAE",
          ["\u672C\u9879\u4E0D\u6784\u6210\u4EFB\u4F55\u751F\u80B2\u3001\u517B\u80B2\u6216\u5BB6\u5EAD\u51B3\u7B56\u5EFA\u8BAE\u3002"]
        )
      ];
    }
    function compatExtras(a, b) {
      var mapA = a.pillars.pillars || a.pillars;
      var mapB = b.pillars.pillars || b.pillars;
      var ea = elementInfo(a);
      var eb = elementInfo(b);
      var ga = groupCounts(a);
      var gb = groupCounts(b);
      return [
        card(
          "\u770B\u95EE\u9898\u7684\u89D2\u5EA6",
          "\u4F60\u7684\u65E5\u5E72\u4E3A\u300C" + mapA.day.gan + "\u300D\uFF0C\u5BF9\u65B9\u65E5\u5E72\u4E3A\u300C" + mapB.day.gan + "\u300D\u3002\u4E24\u4E2A\u4EBA\u770B\u95EE\u9898\u7684\u9ED8\u8BA4\u89D2\u5EA6\u4E0D\u592A\u4E00\u6837\uFF0C\u5148\u8BF4\u6E05\u5404\u81EA\u5728\u610F\u4EC0\u4E48\uFF0C\u6BD4\u4E89\u8C01\u5BF9\u8C01\u9519\u66F4\u91CD\u8981\u3002",
          "\u65E5\u5E72\uFF1A" + mapA.day.gan + " \xB7 " + mapB.day.gan,
          "\u51FA\u751F\u4FE1\u606F \xB7 \u6027\u683C\u5E95\u8272\u5BF9\u7167",
          ["\u65E5\u5E72\u53EA\u4EE3\u8868\u57FA\u7840\u6C14\u8D28\uFF0C\u76F8\u5904\u65B9\u5F0F\u8FD8\u53D7\u7ECF\u5386\u548C\u9009\u62E9\u5F71\u54CD\u3002"]
        ),
        card(
          "\u4E92\u8865\u65B9\u5411",
          "\u4F60\u76F8\u5BF9\u7A81\u51FA\u7684\u662F" + ea.strongName + "\uFF0C\u5BF9\u65B9\u76F8\u5BF9\u7A81\u51FA\u7684\u662F" + eb.strongName + "\uFF1B\u4F60\u504F\u5C11\u7684\u662F" + ea.weakName + "\uFF0C\u5BF9\u65B9\u504F\u5C11\u7684\u662F" + eb.weakName + "\u3002" + (ea.strong === eb.weak || eb.strong === ea.weak ? "\u4F60\u4EEC\u8EAB\u4E0A\u6070\u597D\u6709\u5BF9\u65B9\u7F3A\u5C11\u7684\u90E8\u5206\uFF0C\u5BB9\u6613\u4E92\u76F8\u8865\u4F4D\uFF0C\u4E5F\u8981\u907F\u514D\u628A\u5BF9\u65B9\u5F53\u6210\u300C\u5FC5\u987B\u8865\u9F50\u6211\u300D\u7684\u4EBA\u3002" : "\u4E24\u4EBA\u7684\u5F3A\u9879\u4E0D\u5B8C\u5168\u5BF9\u5E94\u5F7C\u6B64\u7684\u77ED\u677F\uFF0C\u66F4\u9700\u8981\u5728\u5177\u4F53\u4E8B\u52A1\u4E0A\u5206\u5DE5\uFF0C\u800C\u4E0D\u662F\u671F\u5F85\u5BF9\u65B9\u81EA\u7136\u61C2\u3002"),
          "\u4F60\uFF1A" + ea.strongName + ea.strongPct + "% / \u5C11" + ea.weakName + " \xB7 \u5BF9\u65B9\uFF1A" + eb.strongName + eb.strongPct + "% / \u5C11" + eb.weakName,
          "\u51FA\u751F\u4FE1\u606F \xB7 \u4E92\u8865\u53C2\u8003",
          ["\u4E92\u8865\u5EA6\u9AD8\u4E0D\u4EE3\u8868\u76F8\u5904\u8F7B\u677E\uFF0C\u53EA\u8BF4\u660E\u6709\u4E92\u76F8\u8865\u4F4D\u7684\u7A7A\u95F4\u3002"]
        ),
        card(
          "\u78E8\u5408\u63D0\u793A",
          ga.output > gb.output + 1 ? "\u4F60\u66F4\u60F3\u8BF4\u51FA\u6765\uFF0C\u5BF9\u65B9\u53EF\u80FD\u66F4\u60F3\u5148\u6D88\u5316\uFF0C\u7EA6\u5B9A\u300C\u5148\u542C\u5B8C\u518D\u56DE\u5E94\u300D\u80FD\u51CF\u5C11\u8BEF\u4F1A\u3002" : gb.output > ga.output + 1 ? "\u5BF9\u65B9\u8868\u8FBE\u66F4\u76F4\u63A5\uFF0C\u4F60\u53EF\u80FD\u66F4\u4E60\u60EF\u5148\u60F3\u6E05\u695A\uFF0C\u63D0\u524D\u8BF4\u300C\u6211\u9700\u8981\u4E00\u70B9\u65F6\u95F4\u300D\u4E0D\u662F\u51B7\u6F20\u3002" : "\u4E24\u4EBA\u7684\u8868\u8FBE\u8282\u594F\u6BD4\u8F83\u63A5\u8FD1\uFF0C\u5206\u6B67\u65F6\u5BB9\u6613\u8BF4\u5F00\uFF0C\u4F46\u4E5F\u8981\u7559\u610F\u522B\u5404\u8BF4\u5404\u8BDD\u3002",
          "\u8868\u8FBE\u503E\u5411\uFF1A\u4F60 " + ga.output + " / \u5BF9\u65B9 " + gb.output,
          "\u51FA\u751F\u4FE1\u606F \xB7 \u6C9F\u901A\u8282\u594F",
          ["\u628A\u5DEE\u5F02\u5F53\u6210\u9700\u8981\u534F\u5546\u7684\u4FE1\u606F\uFF0C\u800C\u4E0D\u662F\u5BF9\u9519\u3002"]
        ),
        card(
          "\u76F8\u5904\u5EFA\u8BAE",
          "\u51B2\u7A81\u53D1\u751F\u65F6\u5148\u5904\u7406\u60C5\u7EEA\u518D\u5904\u7406\u4E8B\u60C5\uFF1B\u5E73\u65F6\u628A\u5BB6\u52A1\u3001\u91D1\u94B1\u3001\u966A\u4F34\u65F6\u95F4\u8FD9\u4E9B\u73B0\u5B9E\u8BAE\u9898\u5B9A\u671F\u804A\u4E00\u804A\uFF0C\u6BD4\u7B49\u5230\u7206\u53D1\u518D\u8C08\u66F4\u6709\u6548\u3002",
          "\u57FA\u4E8E\u53CC\u65B9\u7684\u7ED3\u6784\u5BF9\u7167",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u76F8\u5904\u5EFA\u8BAE",
          ["\u5408\u5A5A\u5C5E\u4F20\u7EDF\u8BF4\u6CD5\uFF0C\u4E0D\u6784\u6210\u5A5A\u914D\u5224\u65AD\uFF0C\u6700\u7EC8\u53D6\u51B3\u4E8E\u53CC\u65B9\u610F\u613F\u4E0E\u76F8\u5904\u3002"]
        )
      ];
    }
    function teamworkExtras(a, b) {
      var ga = groupCounts(a);
      var gb = b ? groupCounts(b) : null;
      return [
        card(
          "\u5206\u5DE5\u89D2\u8272",
          ga.output >= ga.authority ? "\u4F60\u66F4\u9002\u5408\u5BF9\u5916\u6C9F\u901A\u3001\u51FA\u65B9\u6848\u548C\u63A8\u8FDB\u8282\u594F\uFF0C\u6267\u884C\u7EC6\u8282\u548C\u98CE\u63A7\u6700\u597D\u4EA4\u7ED9\u64C5\u957F\u7684\u4EBA\u3002" : "\u4F60\u66F4\u9002\u5408\u5B9A\u89C4\u5219\u3001\u76EF\u8FDB\u5EA6\u548C\u515C\u5E95\uFF0C\u521B\u610F\u8868\u8FBE\u53EF\u4EE5\u591A\u542C\u542C\u4F19\u4F34\u7684\u60F3\u6CD5\u3002",
          "\u4F60\u7684\u503E\u5411\uFF1A\u8868\u8FBE " + ga.output + " \xB7 \u89C4\u5219 " + ga.authority + " \xB7 \u5B66\u4E60 " + ga.resource + " \xB7 \u81EA\u4E3B " + ga.self,
          "\u51FA\u751F\u4FE1\u606F \xB7 \u5206\u5DE5\u53C2\u8003",
          ["\u5206\u5DE5\u6309\u80FD\u529B\u548C\u610F\u613F\u6765\uFF0C\u4E0D\u5FC5\u88AB\u6807\u7B7E\u56FA\u5B9A\u89D2\u8272\u3002"]
        ),
        card(
          "\u51B3\u7B56\u65B9\u5F0F",
          gb ? ga.authority + gb.authority >= 3 ? "\u53CC\u65B9\u90FD\u60F3\u62CD\u677F\u65F6\u5BB9\u6613\u50F5\u4F4F\uFF0C\u5EFA\u8BAE\u63D0\u524D\u7EA6\u5B9A\u300C\u8C01\u8D1F\u8D23\u4E00\u7968\u51B3\u5B9A\u3001\u8C01\u8D1F\u8D23\u590D\u6838\u300D\u3002" : ga.output + gb.output >= 3 ? "\u53CC\u65B9\u70B9\u5B50\u90FD\u591A\u4F46\u5BB9\u6613\u53D1\u6563\uFF0C\u5EFA\u8BAE\u6BCF\u6B21\u8BA8\u8BBA\u90FD\u843D\u5230\u300C\u8C01\u3001\u4EC0\u4E48\u65F6\u5019\u3001\u4EA4\u4ED8\u4EC0\u4E48\u300D\u3002" : "\u53CC\u65B9\u98CE\u683C\u4E92\u8865\uFF0C\u505A\u51B3\u5B9A\u65F6\u4E00\u4E2A\u63D0\u65B9\u6848\u3001\u4E00\u4E2A\u770B\u98CE\u9669\uFF0C\u628A\u8BA8\u8BBA\u7ED3\u8BBA\u5199\u4E0B\u6765\u907F\u514D\u540E\u9762\u7406\u89E3\u4E0D\u4E00\u81F4\u3002" : "\u53EA\u6709\u4F60\u81EA\u5DF1\u7684\u4FE1\u606F\uFF1A\u4F60\u504F" + (ga.output >= ga.authority ? "\u5BF9\u5916\u63A8\u8FDB\u4E0E\u8868\u8FBE" : "\u89C4\u5219\u4E0E\u6267\u884C") + "\uFF0C\u8865\u4E0A\u5BF9\u65B9\u4FE1\u606F\u540E\u53EF\u4EE5\u505A\u53CC\u4EBA\u5BF9\u7167\u3002",
          gb ? "\u53CC\u65B9\u89C4\u5219\u7C7B\u5408\u8BA1 " + (ga.authority + gb.authority) + " \u9879 \xB7 \u8868\u8FBE\u7C7B\u5408\u8BA1 " + (ga.output + gb.output) + " \u9879" : "\u4EC5\u5355\u65B9\u4FE1\u606F",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u51B3\u7B56\u53C2\u8003",
          ["\u51B3\u7B56\u673A\u5236\u63D0\u524D\u7EA6\u5B9A\uFF0C\u6BD4\u4E8B\u540E\u4E89\u8BBA\u66F4\u7701\u4E8B\u3002"]
        ),
        card(
          "\u5229\u76CA\u8FB9\u754C",
          ga.self >= 2 ? "\u4F60\u5728\u5408\u4F5C\u91CC\u91CD\u89C6\u8BDD\u8BED\u6743\u548C\u6295\u5165\u611F\uFF0C\u5EFA\u8BAE\u4E00\u5F00\u59CB\u5C31\u5199\u6E05\u51FA\u8D44\u3001\u5206\u5DE5\u3001\u5206\u6210\u548C\u9000\u51FA\u65B9\u5F0F\u3002" : "\u4F60\u5728\u5229\u76CA\u5206\u914D\u4E0A\u76F8\u5BF9\u7406\u6027\uFF0C\u4F46\u4ECD\u5EFA\u8BAE\u628A\u8D26\u76EE\u516C\u5F00\u900F\u660E\uFF0C\u5B9A\u671F\u540C\u6B65\u6536\u652F\uFF0C\u907F\u514D\u9760\u9ED8\u5951\u3002",
          "\u81EA\u4E3B\u7C7B\u503E\u5411 " + ga.self + " \u9879",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u5408\u4F5C\u8FB9\u754C",
          ["\u5148\u628A\u89C4\u5219\u8BF4\u6E05\u695A\uFF0C\u662F\u5BF9\u5408\u4F5C\u7684\u4FDD\u62A4\u3002"]
        ),
        card(
          "\u5408\u4F5C\u63D0\u9192",
          "\u4EFB\u4F55\u5408\u4F5C\u90FD\u5EFA\u8BAE\u4FDD\u7559\u4E66\u9762\u8BB0\u5F55\u3001\u8BBE\u7F6E\u9636\u6BB5\u590D\u76D8\u70B9\uFF1B\u9047\u5230\u5206\u6B67\u5148\u56DE\u5230\u5171\u540C\u76EE\u6807\uFF0C\u518D\u8C08\u5404\u81EA\u8BC9\u6C42\u3002",
          "\u57FA\u4E8E\u53CC\u65B9\u7684\u7ED3\u6784\u5BF9\u7167",
          "\u51FA\u751F\u4FE1\u606F \xB7 \u5408\u4F5C\u5EFA\u8BAE",
          ["\u672C\u9879\u53EA\u63D0\u793A\u503E\u5411\uFF0C\u4E0D\u51B3\u5B9A\u5408\u4F5C\u6210\u8D25\u3002"]
        )
      ];
    }
    module.exports = {
      marriageExtras,
      careerExtras,
      wealthExtras,
      helperExtras,
      childrenExtras,
      compatExtras,
      teamworkExtras
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/farm/terms.js
var require_terms = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/farm/terms.js"(exports, module) {
    var TERMS = [
      {
        name: "\u7ACB\u6625",
        month: 2,
        index: 0,
        hou: ["\u4E1C\u98CE\u89E3\u51BB", "\u86F0\u866B\u59CB\u632F", "\u9C7C\u965F\u8D1F\u51B0"],
        farm: "\u5907\u8015\u6574\u5730\uFF0C\u68C0\u4FEE\u519C\u5177\uFF0C\u51C6\u5907\u6625\u64AD\u79CD\u5B50",
        note: "\u6C14\u6E29\u56DE\u5347\u4F46\u4ECD\u6709\u51B7\u6696\u53CD\u590D"
      },
      {
        name: "\u96E8\u6C34",
        month: 2,
        index: 1,
        hou: ["\u736D\u796D\u9C7C", "\u5019\u96C1\u5317", "\u8349\u6728\u840C\u52A8"],
        farm: "\u6625\u704C\u4FDD\u5892\uFF0C\u679C\u6811\u4FEE\u526A\uFF0C\u5927\u68DA\u80B2\u82D7",
        note: "\u964D\u6C34\u589E\u591A\uFF0C\u6CE8\u610F\u6392\u6C34"
      },
      {
        name: "\u60CA\u86F0",
        month: 3,
        index: 2,
        hou: ["\u6843\u59CB\u534E", "\u4ED3\u5E9A\u9E23", "\u9E70\u5316\u4E3A\u9E20"],
        farm: "\u6625\u64AD\u5F00\u59CB\uFF0C\u9632\u6CBB\u8D8A\u51AC\u5BB3\u866B\uFF0C\u9EA6\u7530\u8FFD\u80A5",
        note: "\u866B\u5BB3\u521D\u8D77\uFF0C\u5B9C\u65E9\u9632"
      },
      {
        name: "\u6625\u5206",
        month: 3,
        index: 3,
        hou: ["\u7384\u9E1F\u81F3", "\u96F7\u4E43\u53D1\u58F0", "\u59CB\u7535"],
        farm: "\u6625\u64AD\u76DB\u671F\uFF0C\u6C34\u7A3B\u80B2\u79E7\uFF0C\u68C9\u7530\u5907\u8015",
        note: "\u663C\u591C\u5E73\u5206\uFF0C\u6C14\u6E29\u7A33\u5B9A"
      },
      {
        name: "\u6E05\u660E",
        month: 4,
        index: 4,
        hou: ["\u6850\u59CB\u534E", "\u7530\u9F20\u5316\u4E3A\u9D3D", "\u8679\u59CB\u89C1"],
        farm: "\u6625\u64AD\u6536\u5C3E\uFF0C\u690D\u6811\u9020\u6797\uFF0C\u9EA6\u7530\u7BA1\u7406",
        note: "\u96E8\u91CF\u589E\u52A0\uFF0C\u5892\u60C5\u8F6C\u597D"
      },
      {
        name: "\u8C37\u96E8",
        month: 4,
        index: 5,
        hou: ["\u840D\u59CB\u751F", "\u9E23\u9E20\u62C2\u5176\u7FBD", "\u6234\u80DC\u964D\u4E8E\u6851"],
        farm: "\u6C34\u7A3B\u63D2\u79E7\uFF0C\u68C9\u82B1\u64AD\u79CD\uFF0C\u8336\u56ED\u91C7\u6458",
        note: "\u96E8\u751F\u767E\u8C37\uFF0C\u5B9C\u62A2\u5892\u64AD\u79CD"
      },
      {
        name: "\u7ACB\u590F",
        month: 5,
        index: 6,
        hou: ["\u877C\u8748\u9E23", "\u86AF\u8693\u51FA", "\u738B\u74DC\u751F"],
        farm: "\u590F\u6536\u4F5C\u7269\u7BA1\u7406\uFF0C\u6C34\u7A3B\u8FD4\u9752\u65BD\u80A5",
        note: "\u4F5C\u7269\u8FDB\u5165\u65FA\u957F\u671F"
      },
      {
        name: "\u5C0F\u6EE1",
        month: 5,
        index: 7,
        hou: ["\u82E6\u83DC\u79C0", "\u9761\u8349\u6B7B", "\u9EA6\u79CB\u81F3"],
        farm: "\u9EA6\u7C7B\u704C\u6D46\uFF0C\u9632\u6CBB\u75C5\u866B\u5BB3\uFF0C\u590F\u64AD\u51C6\u5907",
        note: "\u9EA6\u7C92\u6E10\u6EE1\uFF0C\u5C1A\u672A\u6210\u719F"
      },
      {
        name: "\u8292\u79CD",
        month: 6,
        index: 8,
        hou: ["\u87B3\u8782\u751F", "\u9D59\u59CB\u9E23", "\u53CD\u820C\u65E0\u58F0"],
        farm: "\u9EA6\u6536\u62A2\u65F6\uFF0C\u590F\u64AD\u62A2\u79CD\uFF0C\u6C34\u7A3B\u5206\u8616\u7BA1\u7406",
        note: "\u6536\u79CD\u5E76\u884C\uFF0C\u519C\u4E8B\u6700\u5FD9"
      },
      {
        name: "\u590F\u81F3",
        month: 6,
        index: 9,
        hou: ["\u9E7F\u89D2\u89E3", "\u8729\u59CB\u9E23", "\u534A\u590F\u751F"],
        farm: "\u6C34\u7A3B\u9664\u8349\uFF0C\u68C9\u82B1\u6574\u679D\uFF0C\u9632\u65F1\u9632\u6D9D",
        note: "\u767D\u663C\u6700\u957F\uFF0C\u9AD8\u6E29\u6765\u4E34"
      },
      {
        name: "\u5C0F\u6691",
        month: 7,
        index: 10,
        hou: ["\u6E29\u98CE\u81F3", "\u87CB\u87C0\u5C45\u58C1", "\u9E70\u59CB\u631A"],
        farm: "\u4F5C\u7269\u8FFD\u80A5\uFF0C\u9632\u6CBB\u4F0F\u65F1\uFF0C\u679C\u56ED\u9632\u866B",
        note: "\u8FDB\u5165\u4F0F\u5929\uFF0C\u6CE8\u610F\u704C\u6E89"
      },
      {
        name: "\u5927\u6691",
        month: 7,
        index: 11,
        hou: ["\u8150\u8349\u4E3A\u8424", "\u571F\u6DA6\u6EBD\u6691", "\u5927\u96E8\u65F6\u884C"],
        farm: "\u9632\u65F1\u9632\u6D9D\u5E76\u91CD\uFF0C\u4F5C\u7269\u770B\u82D7\u7BA1\u7406",
        note: "\u4E00\u5E74\u4E2D\u6700\u70ED\uFF0C\u96F7\u96E8\u9891\u7E41"
      },
      {
        name: "\u7ACB\u79CB",
        month: 8,
        index: 12,
        hou: ["\u51C9\u98CE\u81F3", "\u767D\u9732\u964D", "\u5BD2\u8749\u9E23"],
        farm: "\u79CB\u6536\u51C6\u5907\uFF0C\u6C34\u7A3B\u6652\u7530\uFF0C\u679C\u56ED\u8FFD\u80A5",
        note: "\u6691\u6C14\u672A\u6D88\uFF0C\u4F5C\u7269\u704C\u6D46"
      },
      {
        name: "\u5904\u6691",
        month: 8,
        index: 13,
        hou: ["\u9E70\u4E43\u796D\u9E1F", "\u5929\u5730\u59CB\u8083", "\u79BE\u4E43\u767B"],
        farm: "\u65E9\u7A3B\u6536\u5272\uFF0C\u79CB\u64AD\u6574\u5730\uFF0C\u9632\u79CB\u65F1",
        note: "\u6691\u6C14\u7ED3\u675F\uFF0C\u663C\u591C\u6E29\u5DEE\u589E\u5927"
      },
      {
        name: "\u767D\u9732",
        month: 9,
        index: 14,
        hou: ["\u9E3F\u96C1\u6765", "\u7384\u9E1F\u5F52", "\u7FA4\u9E1F\u517B\u7F9E"],
        farm: "\u79CB\u6536\u5F00\u59CB\uFF0C\u51AC\u5C0F\u9EA6\u5907\u64AD\uFF0C\u68C9\u82B1\u91C7\u6536",
        note: "\u9732\u51DD\u800C\u767D\uFF0C\u6CE8\u610F\u9632\u971C"
      },
      {
        name: "\u79CB\u5206",
        month: 9,
        index: 15,
        hou: ["\u96F7\u59CB\u6536\u58F0", "\u86F0\u866B\u576F\u6237", "\u6C34\u59CB\u6DB8"],
        farm: "\u79CB\u6536\u76DB\u671F\uFF0C\u51AC\u5C0F\u9EA6\u64AD\u79CD\uFF0C\u79CB\u8015",
        note: "\u663C\u591C\u5E73\u5206\uFF0C\u79CB\u9AD8\u6C14\u723D"
      },
      {
        name: "\u5BD2\u9732",
        month: 10,
        index: 16,
        hou: ["\u9E3F\u96C1\u6765\u5BBE", "\u96C0\u5165\u5927\u6C34\u4E3A\u86E4", "\u83CA\u6709\u9EC4\u534E"],
        farm: "\u665A\u7A3B\u6536\u5272\uFF0C\u51AC\u5C0F\u9EA6\u64AD\u79CD\uFF0C\u679C\u56ED\u6E05\u56ED",
        note: "\u9732\u6C14\u5BD2\u51B7\uFF0C\u5C06\u51DD\u4E3A\u971C"
      },
      {
        name: "\u971C\u964D",
        month: 10,
        index: 17,
        hou: ["\u8C7A\u4E43\u796D\u517D", "\u8349\u6728\u9EC4\u843D", "\u86F0\u866B\u54B8\u4FEF"],
        farm: "\u79CB\u6536\u6536\u5C3E\uFF0C\u9632\u971C\u9632\u51BB\uFF0C\u51AC\u8D2E\u51C6\u5907",
        note: "\u521D\u971C\u51FA\u73B0\uFF0C\u4F5C\u7269\u9632\u51BB"
      },
      {
        name: "\u7ACB\u51AC",
        month: 11,
        index: 18,
        hou: ["\u6C34\u59CB\u51B0", "\u5730\u59CB\u51BB", "\u96C9\u5165\u5927\u6C34\u4E3A\u8703"],
        farm: "\u51AC\u8015\u6574\u5730\uFF0C\u5927\u68DA\u4FDD\u6E29\uFF0C\u7272\u755C\u9632\u5BD2",
        note: "\u4F5C\u7269\u8FDB\u5165\u8D8A\u51AC\u671F"
      },
      {
        name: "\u5C0F\u96EA",
        month: 11,
        index: 19,
        hou: ["\u8679\u85CF\u4E0D\u89C1", "\u5929\u6C14\u4E0A\u5347\u5730\u6C14\u4E0B\u964D", "\u95ED\u585E\u800C\u6210\u51AC"],
        farm: "\u51AC\u5C0F\u9EA6\u8D8A\u51AC\u7BA1\u7406\uFF0C\u679C\u6811\u9632\u5BD2\uFF0C\u50A8\u85CF\u4FDD\u9C9C",
        note: "\u964D\u96EA\u5F00\u59CB\uFF0C\u6CE8\u610F\u4FDD\u5892"
      },
      {
        name: "\u5927\u96EA",
        month: 12,
        index: 20,
        hou: ["\u9E56\u9D20\u4E0D\u9E23", "\u864E\u59CB\u4EA4", "\u8354\u633A\u51FA"],
        farm: "\u5927\u68DA\u9632\u5BD2\uFF0C\u79EF\u96EA\u4FDD\u5892\uFF0C\u7272\u755C\u4FDD\u6696",
        note: "\u96EA\u91CF\u589E\u5927\uFF0C\u8986\u76D6\u4FDD\u6E29"
      },
      {
        name: "\u51AC\u81F3",
        month: 12,
        index: 21,
        hou: ["\u86AF\u8693\u7ED3", "\u9E8B\u89D2\u89E3", "\u6C34\u6CC9\u52A8"],
        farm: "\u6E29\u5BA4\u80B2\u82D7\uFF0C\u519C\u95F2\u79EF\u80A5\uFF0C\u68C0\u4FEE\u6C34\u5229",
        note: "\u767D\u663C\u6700\u77ED\uFF0C\u6570\u4E5D\u5F00\u59CB"
      },
      {
        name: "\u5C0F\u5BD2",
        month: 1,
        index: 22,
        hou: ["\u96C1\u5317\u4E61", "\u9E4A\u59CB\u5DE2", "\u96C9\u59CB\u96CA"],
        farm: "\u9632\u51BB\u4FDD\u6E29\uFF0C\u79EF\u80A5\u5907\u8015\uFF0C\u679C\u6811\u4FEE\u526A",
        note: "\u5BD2\u6C14\u6E10\u91CD\uFF0C\u6CE8\u610F\u4FDD\u82D7"
      },
      {
        name: "\u5927\u5BD2",
        month: 1,
        index: 23,
        hou: ["\u9E21\u59CB\u4E73", "\u5F81\u9E1F\u5389\u75BE", "\u6C34\u6CFD\u8179\u575A"],
        farm: "\u5907\u8015\u79EF\u80A5\uFF0C\u68DA\u5BA4\u7BA1\u7406\uFF0C\u8BA1\u5212\u6765\u5E74\u6625\u64AD",
        note: "\u4E00\u5E74\u6700\u51B7\uFF0C\u519C\u4E8B\u4EE5\u51C6\u5907\u4E3A\u4E3B"
      }
    ];
    var TERM_NAMES = TERMS.map(function(t) {
      return t.name;
    });
    function termByName(name) {
      for (var i = 0; i < TERMS.length; i += 1) {
        if (TERMS[i].name === name) return TERMS[i];
      }
      return null;
    }
    function termByIndex(index) {
      return TERMS[index] || null;
    }
    module.exports = {
      TERMS,
      TERM_NAMES,
      termByName,
      termByIndex
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/farm/harvest.js
var require_harvest = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/farm/harvest.js"(exports, module) {
    var terms = require_terms();
    var SEASON_NAMES = { spring: "\u6625\u5B63", summer: "\u590F\u5B63", autumn: "\u79CB\u5B63", winter: "\u51AC\u5B63" };
    var BY_REGION = {
      \u534E\u5317: {
        spring: {
          crops: "\u51AC\u5C0F\u9EA6\u3001\u6625\u7389\u7C73\u3001\u68C9\u82B1\uFF08\u80B2\u82D7\uFF09",
          harvest: "\u51AC\u5C0F\u9EA6\u6B63\u5904\u5728\u8FD4\u9752\u8D77\u8EAB\u9636\u6BB5\uFF0C\u8FD8\u4E0D\u5230\u6536\u83B7\u7684\u65F6\u5019\uFF1B\u5148\u770B\u5892\u60C5\u548C\u82D7\u60C5\u3002",
          farm: "\u9EA6\u7530\u8FD4\u9752\u8FFD\u80A5\u3001\u6D47\u8FD4\u9752\u6C34\uFF1B\u6625\u64AD\u524D\u6574\u5730\u4FDD\u5892\u3002",
          note: "\u6625\u5B63\u591A\u98CE\u5C11\u96E8\uFF0C\u7559\u610F\u4FDD\u5892\u548C\u5012\u6625\u5BD2\u3002"
        },
        summer: {
          crops: "\u51AC\u5C0F\u9EA6\u3001\u590F\u7389\u7C73\u3001\u68C9\u82B1",
          harvest: "\u51AC\u5C0F\u9EA6\u5728\u8292\u79CD\u524D\u540E\u6210\u719F\uFF0C\u662F\u8FD9\u4E00\u5B63\u7684\u4E3B\u8981\u6536\u6210\uFF1B\u590F\u7389\u7C73\u968F\u540E\u51FA\u82D7\u3002",
          farm: "\u9EA6\u6536\u540E\u62A2\u79CD\u590F\u7389\u7C73\uFF0C\u68C9\u82B1\u6574\u679D\u6253\u6748\u3002",
          note: "\u62A2\u6536\u62A2\u79CD\uFF0C\u9632\u5E72\u70ED\u98CE\u3002"
        },
        autumn: {
          crops: "\u590F\u7389\u7C73\u3001\u68C9\u82B1\u3001\u82B1\u751F",
          harvest: "\u590F\u7389\u7C73\u3001\u68C9\u82B1\u3001\u82B1\u751F\u9646\u7EED\u6210\u719F\uFF0C\u9002\u5408\u5206\u6279\u6536\u83B7\u3002",
          farm: "\u6536\u540E\u53CA\u65F6\u6574\u5730\uFF0C\u6309\u8BA1\u5212\u64AD\u51AC\u5C0F\u9EA6\u3002",
          note: "\u79CB\u96E8\u591A\u65F6\u62A2\u6674\u6536\u6652\u3002"
        },
        winter: {
          crops: "\u51AC\u5C0F\u9EA6\u3001\u6E29\u5BA4\u852C\u83DC",
          harvest: "\u51AC\u5C0F\u9EA6\u8FDB\u5165\u8D8A\u51AC\u671F\uFF0C\u5927\u7530\u6CA1\u6709\u5F53\u5B63\u6536\u6210\uFF1B\u6E29\u5BA4\u852C\u83DC\u53EF\u5206\u6279\u91C7\u6536\u3002",
          farm: "\u51AC\u524D\u6D47\u51BB\u6C34\u3001\u9547\u538B\u4FDD\u5892\uFF1B\u6E29\u5BA4\u6CE8\u610F\u591C\u95F4\u4FDD\u6E29\u3002",
          note: "\u5BD2\u6F6E\u6765\u524D\u5148\u62A4\u68DA\u819C\u548C\u5E7C\u82D7\u3002"
        }
      },
      \u534E\u4E1C: {
        spring: {
          crops: "\u51AC\u5C0F\u9EA6\u3001\u6CB9\u83DC\u3001\u65E9\u7A3B\u79E7\u82D7",
          harvest: "\u6CB9\u83DC\u6B63\u5728\u7ED3\u835A\uFF0C\u51AC\u5C0F\u9EA6\u62BD\u7A57\uFF0C\u79BB\u6536\u83B7\u8FD8\u6709\u4E00\u6BB5\uFF1B\u53EF\u4EE5\u5148\u770B\u957F\u52BF\u3002",
          farm: "\u65E9\u7A3B\u80B2\u79E7\u3001\u6CB9\u83DC\u8865\u80A5\uFF1B\u9EA6\u7530\u6E05\u6C9F\u6392\u6C34\u3002",
          note: "\u6625\u96E8\u8FDE\u7EF5\uFF0C\u6E05\u6C9F\u9632\u6E0D\u3002"
        },
        summer: {
          crops: "\u65E9\u7A3B\u3001\u5355\u5B63\u7A3B\u3001\u7389\u7C73\u3001\u68C9\u82B1",
          harvest: "\u65E9\u7A3B\u4E03\u6708\u6210\u719F\uFF0C\u53CC\u62A2\u5F00\u59CB\uFF1B\u5355\u5B63\u7A3B\u8FDB\u5165\u62D4\u8282\u5B55\u7A57\u3002",
          farm: "\u62A2\u6536\u65E9\u7A3B\u540E\u62A2\u63D2\u665A\u7A3B\uFF0C\u7A3B\u7530\u6D45\u6C34\u52E4\u704C\u3002",
          note: "\u6885\u96E8\u6216\u53F0\u98CE\u6765\u524D\u5148\u6E05\u6C9F\u3002"
        },
        autumn: {
          crops: "\u5355\u5B63\u7A3B\u3001\u665A\u7A3B\u3001\u7389\u7C73\u3001\u68C9\u82B1",
          harvest: "\u5355\u5B63\u7A3B\u548C\u7389\u7C73\u9646\u7EED\u6536\u83B7\uFF0C\u665A\u7A3B\u53EF\u5148\u770B\u704C\u6D46\u60C5\u51B5\u3002",
          farm: "\u79CB\u6536\u540E\u64AD\u6CB9\u83DC\u3001\u79CD\u5C0F\u9EA6\uFF1B\u665A\u7A3B\u4FDD\u6301\u7530\u95F4\u6E7F\u6DA6\u3002",
          note: "\u8FDE\u9634\u96E8\u65F6\u62A2\u6674\u6536\u6652\u3002"
        },
        winter: {
          crops: "\u51AC\u5C0F\u9EA6\u3001\u6CB9\u83DC\u3001\u5927\u68DA\u852C\u83DC",
          harvest: "\u5927\u7530\u8FDB\u5165\u8D8A\u51AC\u671F\uFF0C\u4E3B\u8981\u6709\u5927\u68DA\u852C\u83DC\u53EF\u91C7\u6536\uFF1B\u7559\u610F\u82D7\u60C5\u548C\u51BB\u5BB3\u3002",
          farm: "\u6E05\u6C9F\u7406\u5892\uFF0C\u6CB9\u83DC\u3001\u5C0F\u9EA6\u65BD\u814A\u80A5\uFF1B\u5927\u68DA\u4FDD\u6E29\u3002",
          note: "\u5BD2\u6F6E\u524D\u52A0\u56FA\u68DA\u67B6\u3002"
        }
      },
      \u534E\u5357: {
        spring: {
          crops: "\u65E9\u7A3B\u3001\u6625\u82B1\u751F\u3001\u51AC\u79CD\u852C\u83DC\u3001\u8354\u679D\uFF08\u82B1\u671F\uFF09",
          harvest: "\u51AC\u79CD\u9A6C\u94C3\u85AF\u548C\u852C\u83DC\u8FDB\u5165\u6536\u5C3E\uFF1B\u65E9\u7A3B\u6B63\u5728\u80B2\u79E7\u63D2\u79E7\u3002",
          farm: "\u65E9\u7A3B\u63D2\u79E7\uFF0C\u8354\u679D\u4FDD\u82B1\u4FDD\u679C\u3002",
          note: "\u56DE\u5357\u5929\u6E7F\u5EA6\u5927\uFF0C\u6CE8\u610F\u75C5\u5BB3\u3002"
        },
        summer: {
          crops: "\u65E9\u7A3B\u3001\u8354\u679D\u3001\u9F99\u773C\u3001\u51AC\u74DC",
          harvest: "\u8354\u679D\u548C\u65E9\u7A3B\u5148\u540E\u6210\u719F\uFF1B\u9F99\u773C\u8FDB\u5165\u5750\u679C\u671F\u3002",
          farm: "\u65E9\u7A3B\u6536\u5272\u540E\u62A2\u63D2\u665A\u7A3B\uFF0C\u679C\u56ED\u6392\u704C\u3002",
          note: "\u53F0\u98CE\u6765\u524D\u6E05\u6C9F\u3001\u62A4\u6811\u3002"
        },
        autumn: {
          crops: "\u665A\u7A3B\u3001\u67D1\u6A58\u3001\u7518\u85AF\u3001\u9999\u8549",
          harvest: "\u665A\u7A3B\u3001\u7518\u85AF\u3001\u67D1\u6A58\u548C\u9999\u8549\u9646\u7EED\u6210\u719F\uFF0C\u53EF\u4EE5\u5206\u6279\u6536\u3002",
          farm: "\u665A\u7A3B\u540E\u671F\u5E72\u6E7F\u4EA4\u66FF\uFF0C\u51AC\u79CD\u852C\u83DC\u5907\u5730\u3002",
          note: "\u53F0\u98CE\u5B63\u6CE8\u610F\u679C\u56ED\u6392\u6C34\u3002"
        },
        winter: {
          crops: "\u51AC\u79CD\u852C\u83DC\u3001\u9A6C\u94C3\u85AF\u3001\u67D1\u6A58",
          harvest: "\u67D1\u6A58\u8FDB\u5165\u91C7\u6536\u671F\uFF0C\u51AC\u79CD\u852C\u83DC\u53EF\u9646\u7EED\u4E0A\u5E02\uFF1B\u665A\u7A3B\u5DF2\u7ECF\u6536\u5B8C\u3002",
          farm: "\u6E05\u56ED\u3001\u9632\u5BD2\uFF0C\u51C6\u5907\u6625\u8015\u3002",
          note: "\u5BD2\u6F6E\u6765\u65F6\u8986\u76D6\u5E7C\u82D7\u3002"
        }
      },
      \u897F\u5357: {
        spring: {
          crops: "\u6C34\u7A3B\u79E7\u82D7\u3001\u7389\u7C73\u3001\u6CB9\u83DC\u3001\u9A6C\u94C3\u85AF",
          harvest: "\u51AC\u6625\u9A6C\u94C3\u85AF\u53EF\u6536\uFF0C\u6CB9\u83DC\u6B63\u5728\u7ED3\u835A\u3001\u5C0F\u9EA6\u62BD\u7A57\uFF1B\u6C34\u7530\u5F00\u59CB\u6CE1\u7530\u3002",
          farm: "\u6C34\u7A3B\u80B2\u79E7\u3001\u7389\u7C73\u64AD\u79CD\uFF0C\u6CB9\u83DC\u8FFD\u80A5\u3002",
          note: "\u5C71\u5730\u6E29\u5DEE\u5927\uFF0C\u6CE8\u610F\u5012\u6625\u5BD2\u3002"
        },
        summer: {
          crops: "\u6C34\u7A3B\u3001\u7389\u7C73\u3001\u70E4\u70DF\u3001\u8FA3\u6912",
          harvest: "\u51AC\u5C0F\u9EA6\u3001\u9A6C\u94C3\u85AF\u6536\u5C3E\uFF1B\u6C34\u7A3B\u62BD\u7A57\u626C\u82B1\uFF0C\u7389\u7C73\u62D4\u8282\u3002",
          farm: "\u6C34\u7A3B\u7BA1\u6C34\u3001\u7389\u7C73\u8FFD\u80A5\uFF0C\u70E4\u70DF\u6253\u9876\u3002",
          note: "\u96E8\u5B63\u6CE8\u610F\u9632\u6D2A\u6392\u6D9D\u3002"
        },
        autumn: {
          crops: "\u6C34\u7A3B\u3001\u7389\u7C73\u3001\u7EA2\u85AF\u3001\u8FA3\u6912",
          harvest: "\u6C34\u7A3B\u3001\u7389\u7C73\u3001\u7EA2\u85AF\u9646\u7EED\u6210\u719F\uFF0C\u5C71\u533A\u53EF\u4EE5\u5206\u6279\u6536\u3002",
          farm: "\u6536\u540E\u6E05\u5730\u79CD\u6CB9\u83DC\u3001\u852C\u83DC\uFF0C\u84C4\u6C34\u4FDD\u51AC\u3002",
          note: "\u79CB\u96E8\u7EF5\uFF0C\u62A2\u6674\u6536\u6652\u3002"
        },
        winter: {
          crops: "\u51AC\u5C0F\u9EA6\u3001\u8695\u8C46\u3001\u6CB9\u83DC\u3001\u9732\u5730\u852C\u83DC",
          harvest: "\u5927\u7530\u4EE5\u8D8A\u51AC\u4F5C\u7269\u4E3A\u4E3B\uFF0C\u9732\u5730\u852C\u83DC\u53EF\u6536\uFF1B\u7559\u610F\u971C\u51BB\u3002",
          farm: "\u6E05\u6C9F\u3001\u65BD\u519C\u5BB6\u80A5\uFF0C\u8986\u76D6\u9632\u51BB\u3002",
          note: "\u9AD8\u6D77\u62D4\u5730\u533A\u9632\u971C\u51BB\u3002"
        }
      },
      \u897F\u5317: {
        spring: {
          crops: "\u6625\u5C0F\u9EA6\u3001\u68C9\u82B1\u3001\u7389\u7C73\u3001\u9A6C\u94C3\u85AF",
          harvest: "\u51AC\u5C0F\u9EA6\u8FD4\u9752\uFF0C\u6625\u64AD\u521A\u8D77\u6B65\uFF1B\u8FD8\u6CA1\u6709\u5F53\u5B63\u6536\u6210\u3002",
          farm: "\u6625\u704C\u6574\u5730\uFF0C\u64AD\u6625\u5C0F\u9EA6\u3001\u68C9\u82B1\uFF0C\u8986\u819C\u4FDD\u5892\u3002",
          note: "\u6625\u65F1\u591A\u98CE\uFF0C\u6CE8\u610F\u4FDD\u6C34\u548C\u6C99\u5C18\u3002"
        },
        summer: {
          crops: "\u6625\u5C0F\u9EA6\u3001\u7389\u7C73\u3001\u68C9\u82B1\u3001\u8461\u8404",
          harvest: "\u6625\u5C0F\u9EA6\u4E03\u6708\u6210\u719F\uFF0C\u674F\u548C\u897F\u74DC\u9646\u7EED\u4E0A\u5E02\uFF1B\u7559\u610F\u704C\u6D46\u3002",
          farm: "\u5C0F\u9EA6\u540E\u671F\u9632\u5E72\u70ED\u98CE\uFF0C\u68C9\u82B1\u704C\u6C34\u3002",
          note: "\u5C11\u96E8\uFF0C\u6EF4\u704C\u6309\u9700\u3002"
        },
        autumn: {
          crops: "\u7389\u7C73\u3001\u9A6C\u94C3\u85AF\u3001\u82F9\u679C\u3001\u8461\u8404\u3001\u68C9\u82B1",
          harvest: "\u7389\u7C73\u3001\u9A6C\u94C3\u85AF\u3001\u82F9\u679C\u3001\u8461\u8404\u3001\u68C9\u82B1\u8FDB\u5165\u6536\u83B7\u671F\u3002",
          farm: "\u6536\u540E\u6DF1\u8015\uFF0C\u6309\u8BA1\u5212\u79CB\u704C\u3001\u64AD\u51AC\u5C0F\u9EA6\u3002",
          note: "\u663C\u591C\u6E29\u5DEE\u5927\uFF0C\u82F9\u679C\u7740\u8272\u597D\u3002"
        },
        winter: {
          crops: "\u51AC\u5C0F\u9EA6\u3001\u8BBE\u65BD\u852C\u83DC",
          harvest: "\u51AC\u5C0F\u9EA6\u8D8A\u51AC\uFF0C\u8BBE\u65BD\u852C\u83DC\u53EF\u5206\u6279\u91C7\u6536\uFF1B\u79EF\u96EA\u6709\u5229\u4FDD\u5892\u3002",
          farm: "\u51AC\u704C\u538B\u78B1\u3001\u6E05\u626B\u79EF\u96EA\u3001\u6E29\u5BA4\u4FDD\u6E29\u3002",
          note: "\u5BD2\u6F6E\u65F6\u9632\u51BB\u9632\u96EA\u3002"
        }
      },
      \u4E1C\u5317: {
        spring: {
          crops: "\u7389\u7C73\u3001\u5927\u8C46\u3001\u6C34\u7A3B\u3001\u6625\u5C0F\u9EA6",
          harvest: "\u5927\u7530\u6B63\u5728\u6574\u5730\u64AD\u79CD\uFF0C\u8FD8\u6CA1\u6709\u5F53\u5B63\u6536\u6210\uFF1B\u53EF\u5173\u6CE8\u5730\u6E29\u548C\u5892\u60C5\u3002",
          farm: "\u6574\u5730\u8D77\u5784\uFF0C\u64AD\u7389\u7C73\u3001\u5927\u8C46\uFF1B\u6C34\u7A3B\u80B2\u79E7\u3002",
          note: "\u6625\u5B63\u56DE\u6696\u6162\uFF0C\u522B\u62A2\u65E9\u64AD\u3002"
        },
        summer: {
          crops: "\u6C34\u7A3B\u3001\u7389\u7C73\u3001\u5927\u8C46",
          harvest: "\u7389\u7C73\u62D4\u8282\u3001\u5927\u8C46\u5F00\u82B1\u3001\u6C34\u7A3B\u5206\u8616\uFF1B\u79BB\u6536\u83B7\u8FD8\u6709\u4E00\u6BB5\u65F6\u95F4\u3002",
          farm: "\u8FFD\u80A5\u3001\u704C\u6E89\uFF0C\u9632\u75C5\u866B\u5BB3\u3002",
          note: "\u6C5B\u671F\u6CE8\u610F\u6392\u6D9D\u3002"
        },
        autumn: {
          crops: "\u7389\u7C73\u3001\u5927\u8C46\u3001\u6C34\u7A3B\u3001\u9A6C\u94C3\u85AF",
          harvest: "\u7389\u7C73\u3001\u5927\u8C46\u3001\u6C34\u7A3B\u4ECE\u4E5D\u6708\u8D77\u9646\u7EED\u6210\u719F\uFF0C\u4E00\u5E74\u4E00\u719F\u96C6\u4E2D\u79CB\u6536\u3002",
          farm: "\u9002\u65F6\u665A\u6536\u3001\u62A2\u6674\u667E\u6652\uFF0C\u79CB\u540E\u8D77\u5784\u3002",
          note: "\u65E9\u971C\u524D\u63A7\u6C34\u4FC3\u719F\u3002"
        },
        winter: {
          crops: "\u5927\u68DA\u852C\u83DC\u3001\u8349\u8393\uFF08\u8BBE\u65BD\uFF09",
          harvest: "\u5927\u7530\u5DF2\u7ECF\u6536\u5B8C\u8FDB\u5165\u4F11\u8015\uFF0C\u8BBE\u65BD\u8349\u8393\u548C\u852C\u83DC\u53EF\u91C7\u6536\u3002",
          farm: "\u6E05\u96EA\u3001\u68C0\u4FEE\u519C\u673A\uFF0C\u4E3A\u6625\u8015\u5907\u79CD\u3002",
          note: "\u957F\u671F\u5C01\u5730\uFF0C\u68DA\u5185\u4FDD\u6E29\u3002"
        }
      }
    };
    function seasonOfTerm(termName) {
      var idx = -1;
      for (var i = 0; i < terms.TERMS.length; i += 1) {
        if (terms.TERMS[i].name === termName) {
          idx = i;
          break;
        }
      }
      if (idx < 0) return "";
      if (idx < 6) return "spring";
      if (idx < 12) return "summer";
      if (idx < 18) return "autumn";
      return "winter";
    }
    function harvestFor(termName, regionName) {
      var region = BY_REGION[regionName];
      if (!region) return null;
      var season = seasonOfTerm(termName);
      if (!season || !region[season]) return null;
      var item = region[season];
      var seasonName = SEASON_NAMES[season];
      return {
        regionName,
        seasonName,
        crops: item.crops,
        harvest: "\u300C" + termName + "\u300D\u524D\u540E\uFF0C" + item.harvest,
        farm: "\u300C" + termName + "\u300D\u524D\u540E\uFF0C" + item.farm,
        note: item.note
      };
    }
    module.exports = {
      REGION_NAMES: Object.keys(BY_REGION),
      SEASON_NAMES,
      seasonOfTerm,
      harvestFor
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/farm/index.js
var require_farm = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/farm/index.js"(exports, module) {
    var terms = require_terms();
    var solarTerms = require_solar_terms();
    var harvest = require_harvest();
    function currentTerm(year, month, day) {
      if (!isFinite(year) || !isFinite(month) || !isFinite(day)) return null;
      var first = solarTerms.getSolarTermDate(year, month * 2 - 1);
      var second = solarTerms.getSolarTermDate(year, month * 2);
      if (!first) return null;
      var active = null;
      var elapsed = 0;
      if (second && day >= second.day) {
        active = second;
        elapsed = day - second.day;
      } else if (day >= first.day) {
        active = first;
        elapsed = day - first.day;
      } else {
        var prevMonth = month === 1 ? 12 : month - 1;
        var prevYear = month === 1 ? year - 1 : year;
        var prevSecond = solarTerms.getSolarTermDate(prevYear, prevMonth * 2);
        if (!prevSecond) return null;
        active = prevSecond;
        var prevMonthDays = new Date(Date.UTC(prevYear, prevMonth, 0)).getUTCDate();
        elapsed = prevMonthDays - prevSecond.day + day;
      }
      var term = terms.termByName(active.name);
      if (!term) return null;
      if (elapsed < 0) elapsed = 0;
      var houIndex = Math.min(2, Math.floor(elapsed / 5));
      return {
        term,
        name: active.name,
        hou: term.hou[houIndex] || "",
        houIndex,
        daysIn: elapsed + 1,
        startDate: { year: active.year, month: active.month, day: active.day }
      };
    }
    function farmOfTerm(name) {
      var term = terms.termByName(name);
      if (!term) return null;
      return {
        name: term.name,
        hou: term.hou,
        farm: term.farm,
        note: term.note
      };
    }
    function listYear() {
      return terms.TERMS.map(function(t) {
        return {
          name: t.name,
          hou: t.hou,
          farm: t.farm,
          note: t.note
        };
      });
    }
    module.exports = {
      currentTerm,
      farmOfTerm,
      listYear,
      harvestFor: harvest.harvestFor,
      harvestRegions: harvest.REGION_NAMES,
      TERMS: terms.TERMS,
      TERM_NAMES: terms.TERM_NAMES
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/bazi/dayun.js
var require_dayun = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/bazi/dayun.js"(exports, module) {
    var terms = require_solar_terms();
    var GAN = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
    var ZHI = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
    function genderIsMale(gender) {
      return gender === "male" || gender === "\u7537" || gender === 1;
    }
    function genderIsFemale(gender) {
      return gender === "female" || gender === "\u5973" || gender === 0;
    }
    function collectJie(year) {
      var list = [];
      [year - 1, year, year + 1].forEach(function(y) {
        terms.listJie(y).forEach(function(term) {
          if (term) {
            list.push({
              term,
              serial: terms.toSerial(term.year, term.month, term.day, term.hour, term.minute)
            });
          }
        });
      });
      list.sort(function(a, b) {
        return a.serial - b.serial;
      });
      return list;
    }
    function computeDayun(pillars, input) {
      if (!pillars || !pillars.pillars || !input) return null;
      var male = genderIsMale(input.gender);
      var female = genderIsFemale(input.gender);
      if (!male && !female) return null;
      var birthSerial = pillars.meta && pillars.meta.birthSerial;
      if (!birthSerial) {
        birthSerial = terms.toSerial(input.year, input.month, input.day, input.hour, input.minute);
      }
      var yearGanIndex = pillars.pillars.year.ganIndex;
      var yangYear = yearGanIndex % 2 === 0;
      var forward = yangYear && male || !yangYear && female;
      var jie = collectJie(Number(input.year));
      var target = null;
      var i;
      if (forward) {
        for (i = 0; i < jie.length; i += 1) {
          if (jie[i].serial > birthSerial) {
            target = jie[i];
            break;
          }
        }
      } else {
        for (i = jie.length - 1; i >= 0; i -= 1) {
          if (jie[i].serial < birthSerial) {
            target = jie[i];
            break;
          }
        }
      }
      if (!target) return null;
      var minutes = Math.abs(target.serial - birthSerial);
      var startAge = Math.round(minutes / 4320 * 1e4) / 1e4;
      var firstStartYear = Math.floor(Number(input.year) + startAge);
      var monthIndex = pillars.pillars.month.index60;
      var luck = [];
      for (i = 1; i <= 10; i += 1) {
        var offset = forward ? i : -i;
        var index = ((monthIndex + offset) % 60 + 60) % 60;
        var start = firstStartYear + (i - 1) * 10;
        luck.push({
          index: i,
          startYear: start,
          endYear: start + 9,
          gan: GAN[index % 10],
          zhi: ZHI[index % 12],
          name: GAN[index % 10] + ZHI[index % 12]
        });
      }
      return {
        forward,
        startAge,
        startYear: firstStartYear,
        startTerm: target.term.name,
        luck
      };
    }
    module.exports = {
      computeDayun,
      collectJie
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/local-extras.js
var require_local_extras = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/local-extras.js"(exports, module) {
    var shishenLib = require_shishen();
    var ELEMENT = { metal: "\u91D1", wood: "\u6728", water: "\u6C34", fire: "\u706B", earth: "\u571F" };
    var DAY_MASTER = {
      metal: "\u91CD\u89C6\u539F\u5219\u4E0E\u6548\u7387\uFF0C\u5224\u65AD\u76F4\u63A5\uFF0C\u559C\u6B22\u628A\u4E8B\u60C5\u505A\u5230\u5229\u843D\u6E05\u695A\u3002",
      wood: "\u91CD\u89C6\u6210\u957F\u4E0E\u7A7A\u95F4\uFF0C\u505A\u4E8B\u6709\u97E7\u6027\uFF0C\u613F\u610F\u957F\u671F\u6295\u5165\u6162\u6162\u6253\u78E8\u3002",
      water: "\u601D\u7EF4\u7075\u6D3B\u3001\u9002\u5E94\u529B\u5F3A\uFF0C\u5584\u4E8E\u89C2\u5BDF\u73AF\u5883\u548C\u4ED6\u4EBA\u60C5\u7EEA\u3002",
      fire: "\u70ED\u60C5\u5916\u663E\u3001\u884C\u52A8\u529B\u5F3A\uFF0C\u9700\u8981\u88AB\u770B\u89C1\u53CD\u9988\uFF0C\u4E5F\u5BB9\u6613\u5E26\u52A8\u6C14\u6C1B\u3002",
      earth: "\u7A33\u91CD\u8E0F\u5B9E\u3001\u5305\u5BB9\u5EA6\u9AD8\uFF0C\u4E60\u60EF\u628A\u57FA\u7840\u6253\u7262\u518D\u5F80\u524D\u8D70\u3002"
    };
    var ELEMENT_TIPS = {
      metal: "\u9002\u5408\u7528\u6E05\u5355\u4E0E\u6807\u51C6\u63A8\u8FDB\uFF0C\u628A\u6A21\u7CCA\u7684\u4E8B\u5199\u5177\u4F53\u3002",
      wood: "\u7ED9\u81EA\u5DF1\u7559\u51FA\u6301\u7EED\u751F\u957F\u7684\u7A7A\u95F4\uFF0C\u5148\u642D\u6846\u67B6\u518D\u9010\u6B65\u8FED\u4EE3\u3002",
      water: "\u591A\u501F\u52A9\u6C9F\u901A\u4E0E\u4FE1\u606F\u6D41\u52A8\uFF0C\u9047\u5230\u53D8\u5316\u5148\u89C2\u5BDF\u518D\u8C03\u6574\u3002",
      fire: "\u628A\u70ED\u60C5\u62C6\u6210\u9636\u6BB5\u76EE\u6807\uFF0C\u8BB0\u5F97\u7ED9\u81EA\u5DF1\u5B89\u6392\u4F11\u606F\u548C\u6536\u5C3E\u3002",
      earth: "\u4FDD\u6301\u7A33\u5B9A\u8282\u594F\uFF0C\u628A\u957F\u671F\u76EE\u6807\u62C6\u6210\u53EF\u4EE5\u6BCF\u5929\u505A\u4E00\u70B9\u7684\u5C0F\u4E8B\u3002"
    };
    function card(title, body, evidence, source) {
      return { title, body, evidence, source: source || "\u672C\u5730\u89E3\u8BFB" };
    }
    function groupsOf(pillars) {
      var s = shishenLib.computeShishen(pillars);
      if (!s) return null;
      var c = s.counts || {};
      var g = s.groups || {};
      return {
        output: g.output != null ? g.output : (c.shishen || 0) + (c.shangguan || 0),
        authority: g.authority != null ? g.authority : (c.zhengguan || 0) + (c.qisha || 0),
        resource: g.resource != null ? g.resource : (c.zhengyin || 0) + (c.pianyin || 0),
        wealth: g.wealth != null ? g.wealth : (c.zhengcai || 0) + (c.piancai || 0),
        self: g.self != null ? g.self : (c.biqian || 0) + (c.jiecai || 0),
        counts: c
      };
    }
    function baziExtras(p, w) {
      if (!p || !p.pillars) return [];
      var dayGan = p.pillars.day.gan;
      var dayEl = w && w.dayMaster && w.dayMaster.element;
      var elKey = dayEl || null;
      var g = groupsOf(p);
      var list = ["metal", "wood", "water", "fire", "earth"];
      var percents = w && w.percents || {};
      var strongest = list.slice().sort(function(a, b) {
        return (percents[b] || 0) - (percents[a] || 0);
      })[0];
      var weakest = list.slice().sort(function(a, b) {
        return (percents[a] || 0) - (percents[b] || 0);
      })[0];
      list = [];
      list.push(card(
        "\u4F60\u7684\u6027\u683C\u5E95\u8272",
        "\u51FA\u751F\u65E5\u7684\u5929\u5E72\u4E3A\u300C" + dayGan + "\u300D" + (elKey ? "\uFF08\u4E94\u884C\u5C5E" + ELEMENT[elKey] + "\uFF09" : "") + "\uFF1A" + (elKey && DAY_MASTER[elKey] ? DAY_MASTER[elKey] : "\u6574\u4F53\u6C14\u8D28\u504F\u7A33\uFF0C\u9047\u4E8B\u6709\u81EA\u5DF1\u7684\u4E00\u5957\u8282\u594F\u3002"),
        "\u51FA\u751F\u65E5\u5929\u5E72 " + dayGan + (elKey ? " \xB7 " + ELEMENT[elKey] : ""),
        "\u51FA\u751F\u4FE1\u606F \xB7 \u6027\u683C\u5E95\u8272"
      ));
      if (g) {
        var parts = [];
        if (g.output >= 2) parts.push("\u4F60\u5728\u8868\u8FBE\u548C\u521B\u610F\u65B9\u9762\u6BD4\u8F83\u7A81\u51FA\uFF0C\u9002\u5408\u628A\u60F3\u6CD5\u8BF4\u51FA\u6765\u3001\u505A\u6210\u4F5C\u54C1");
        if (g.authority >= 2) parts.push("\u4F60\u5728\u89C4\u5219\u548C\u6267\u884C\u65B9\u9762\u6BD4\u8F83\u7A81\u51FA\uFF0C\u8D23\u4EFB\u611F\u5F3A\u3001\u80FD\u625B\u4E8B");
        if (g.resource >= 2) parts.push("\u4F60\u5728\u5B66\u4E60\u548C\u7814\u7A76\u65B9\u9762\u6BD4\u8F83\u7A81\u51FA\uFF0C\u9002\u5408\u957F\u7EBF\u79EF\u7D2F");
        if (g.wealth >= 2) parts.push("\u4F60\u5728\u8D44\u6E90\u7ECF\u8425\u65B9\u9762\u6BD4\u8F83\u7A81\u51FA\uFF0C\u5BF9\u7ED3\u679C\u548C\u6295\u5165\u4EA7\u51FA\u6BD4\u8F83\u654F\u611F");
        if (g.self >= 2) parts.push("\u4F60\u7684\u81EA\u4E3B\u6027\u6BD4\u8F83\u5F3A\uFF0C\u91CD\u89C6\u540C\u8F88\u5173\u7CFB\uFF0C\u4E5F\u4E60\u60EF\u81EA\u5DF1\u62FF\u4E3B\u610F");
        list.push(card(
          "\u505A\u4E8B\u7279\u70B9",
          parts.length ? parts.join("\uFF1B") + "\u3002" : "\u5404\u65B9\u9762\u6BD4\u8F83\u5747\u8861\uFF0C\u9002\u5E94\u9762\u8F83\u5BBD\uFF0C\u72B6\u6001\u4F1A\u968F\u73AF\u5883\u53D8\u5316\u3002",
          "\u8868\u8FBE " + g.output + " \xB7 \u89C4\u5219 " + g.authority + " \xB7 \u5B66\u4E60 " + g.resource + " \xB7 \u8D44\u6E90 " + g.wealth + " \xB7 \u81EA\u4E3B " + g.self,
          "\u51FA\u751F\u4FE1\u606F \xB7 \u505A\u4E8B\u503E\u5411"
        ));
      }
      list.push(card(
        "\u4E94\u884C\u5206\u5E03",
        "\u4E94\u884C\u4E2D" + ELEMENT[strongest] + "\u5360\u6BD4\u76F8\u5BF9\u6700\u9AD8\uFF08\u7EA6 " + Math.round(percents[strongest] || 0) + "%\uFF09\uFF0C" + ELEMENT[weakest] + "\u76F8\u5BF9\u6700\u4F4E\uFF08\u7EA6 " + Math.round(percents[weakest] || 0) + "%\uFF09\u3002" + (ELEMENT_TIPS[strongest] || "") + "\u504F\u5C11\u7684\u90E8\u5206\u4E0D\u5FC5\u786C\u6491\uFF0C\u53EF\u4EE5\u501F\u8EAB\u8FB9\u4EBA\u7684\u957F\u5904\u6216\u5DE5\u5177\u5E2E\u5FD9\u3002",
        "\u5360\u6BD4\u6700\u9AD8 " + ELEMENT[strongest] + " \xB7 \u6700\u4F4E " + ELEMENT[weakest],
        "\u51FA\u751F\u4FE1\u606F \xB7 \u4E94\u884C\u5360\u6BD4"
      ));
      list.push(card(
        "\u6210\u957F\u4E0E\u9636\u6BB5",
        "\u4F60\u7684\u51FA\u751F\u5E74\u6708\u65E5\u65F6\u5206\u522B\u5BF9\u5E94\u300C" + p.pillars.year.name + "\u3001" + p.pillars.month.name + "\u3001" + p.pillars.day.name + "\u3001" + p.pillars.hour.name + "\u300D\u3002\u4F20\u7EDF\u4E0A\u628A\u5E74\u770B\u4F5C\u6210\u957F\u73AF\u5883\uFF0C\u6708\u770B\u4F5C\u505A\u4E8B\u5E95\u8272\uFF0C\u65E5\u652F\u770B\u4F5C\u4EB2\u5BC6\u5173\u7CFB\u91CC\u7684\u76F8\u5904\u65B9\u5F0F\uFF0C\u65F6\u652F\u770B\u957F\u671F\u613F\u666F\u3002",
        "\u51FA\u751F\u56DB\u67F1\uFF1A" + [p.pillars.year.name, p.pillars.month.name, p.pillars.day.name, p.pillars.hour.name].join(" \xB7 "),
        "\u51FA\u751F\u4FE1\u606F \xB7 \u56DB\u67F1"
      ));
      return list;
    }
    function dayunExtras(d, currentYear) {
      if (!d) return [];
      var list = [];
      var luck = d.luck || [];
      list.push(card(
        "\u9636\u6BB5\u8D77\u70B9",
        "\u51FA\u751F\u540E\u7EA6 " + Number(d.startAge).toFixed(2) + " \u5C81\u5F00\u59CB\u8FDB\u5165\u7B2C\u4E00\u4E2A\u5341\u5E74\u9636\u6BB5\uFF0C\u6309" + (d.forward ? "\u987A\u6392" : "\u9006\u6392") + "\u6392\u5217\uFF0C\u8D77\u70B9\u5728\u300C" + d.startTerm + "\u300D\u8282\u6C14\u3002\u5F00\u59CB\u65E9\u665A\u53EA\u662F\u8282\u594F\u5DEE\u5F02\uFF0C\u4E0D\u4EE3\u8868\u597D\u574F\u3002",
        "\u7EA6 " + Number(d.startAge).toFixed(2) + " \u5C81\u8D77 \xB7 " + (d.forward ? "\u987A\u6392" : "\u9006\u6392") + " \xB7 " + d.startTerm,
        "\u51FA\u751F\u4FE1\u606F \xB7 \u9636\u6BB5\u8282\u594F"
      ));
      var steps = luck.map(function(x, i) {
        return i + 1 + ". " + x.name + "\uFF08" + x.startYear + "-" + x.endYear + "\uFF09";
      });
      list.push(card(
        "\u5341\u5E74\u9636\u6BB5\u4E00\u89C8",
        steps.join("\uFF1B") + "\u3002\u6BCF\u5341\u5E74\u4E00\u4E2A\u9636\u6BB5\uFF0C\u53EF\u4EE5\u5BF9\u7167\u81EA\u5DF1\u4E0D\u540C\u9636\u6BB5\u7684\u72B6\u6001\u53D8\u5316\u6765\u770B\u3002",
        "\u5171 " + luck.length + " \u4E2A\u5341\u5E74\u9636\u6BB5",
        "\u51FA\u751F\u4FE1\u606F \xB7 \u9636\u6BB5\u5212\u5206"
      ));
      var cur = null;
      luck.forEach(function(x) {
        if (currentYear >= x.startYear && currentYear <= x.endYear) cur = x;
      });
      list.push(card(
        "\u5F53\u524D\u9636\u6BB5",
        cur ? "\u5F53\u524D\u5904\u4E8E\u300C" + cur.name + "\u300D\u9636\u6BB5\uFF08" + cur.startYear + "-" + cur.endYear + "\uFF09\uFF0C\u5DF2\u7ECF\u8D70\u8FC7\u7EA6 " + Math.max(0, currentYear - cur.startYear) + " \u5E74\u3002\u8FD9\u4E2A\u9636\u6BB5\u66F4\u9002\u5408\u590D\u76D8\u5DF2\u7ECF\u5F62\u6210\u7684\u80FD\u529B\uFF0C\u518D\u51B3\u5B9A\u4E0B\u4E00\u6B65\u628A\u7CBE\u529B\u653E\u5728\u54EA\u91CC\u3002" : "\u5F53\u524D\u5E74\u4EFD\u4E0D\u5728\u5DF2\u5217\u51FA\u7684\u9636\u6BB5\u533A\u95F4\u5185\uFF0C\u53EF\u7ED3\u5408\u9875\u9762\u4E0A\u7684\u533A\u95F4\u505A\u53C2\u8003\u3002",
        cur ? "\u5F53\u524D " + currentYear + " \u5E74 \xB7 " + cur.name : "\u5F53\u524D " + currentYear + " \u5E74",
        "\u51FA\u751F\u4FE1\u606F \xB7 \u5F53\u524D\u9636\u6BB5"
      ));
      list.push(card(
        "\u8282\u594F\u5C0F\u5EFA\u8BAE",
        "\u628A\u5341\u5E74\u9636\u6BB5\u5F53\u6210\u300C\u4E00\u6BB5\u65F6\u95F4\u4E3B\u9898\u300D\u800C\u4E0D\u662F\u7ED3\u679C\u9884\u544A\uFF1A\u6BCF\u5230\u4E00\u4E2A\u65B0\u9636\u6BB5\uFF0C\u8BB0\u5F55\u5F53\u65F6\u6700\u5728\u610F\u7684\u4E8B\u4E0E\u505A\u8FC7\u7684\u9009\u62E9\uFF0C\u51E0\u5E74\u540E\u56DE\u770B\u4F1A\u66F4\u6E05\u695A\u81EA\u5DF1\u7684\u53D8\u5316\u3002",
        "\u57FA\u4E8E\u9636\u6BB5\u5212\u5206",
        "\u672C\u5730\u89E3\u8BFB"
      ));
      return list;
    }
    function nameExtras(result) {
      if (!result) return [];
      var grids = result.gridList || [];
      var gridText = grids.map(function(g) {
        return (g.label || "") + " " + g.value + "\uFF08" + (g.role || "") + "\uFF09";
      }).join("\uFF0C");
      var list = [];
      list.push(card(
        "\u4E94\u683C\u89E3\u8BFB",
        gridText ? "\u4E94\u683C\u5206\u522B\u4E3A\uFF1A" + gridText + "\u3002\u5929\u683C\u6765\u81EA\u59D3\u6C0F\uFF0C\u4EBA\u683C\u662F\u6838\u5FC3\uFF0C\u5730\u683C\u4E3B\u524D\u534A\u6BB5\u4EBA\u9645\uFF0C\u5916\u683C\u770B\u5916\u5728\u4E92\u52A8\uFF0C\u603B\u683C\u770B\u6574\u4F53\u683C\u5C40\u3002" : "\u4E94\u683C\u6570\u636E\u4E0D\u8DB3\u3002",
        gridText || "\u4E94\u683C",
        "\u59D3\u540D\u5B66 \xB7 \u4E94\u683C"
      ));
      if (result.sancai) {
        list.push(card(
          "\u4E09\u624D\u914D\u7F6E",
          "\u4E09\u624D\u4E3A\u300C" + result.sancai.label + "\u300D\uFF0C" + (result.sancai.note || "") + "\u4E09\u624D\u8BB2\u7684\u662F\u5929\u683C\u3001\u4EBA\u683C\u3001\u5730\u683C\u4E4B\u95F4\u7684\u4E94\u884C\u642D\u914D\u4E0E\u534F\u8C03\u611F\u3002",
          "\u5929\u683C " + result.sancai.tian + " \xB7 \u4EBA\u683C " + result.sancai.ren + " \xB7 \u5730\u683C " + result.sancai.di,
          "\u59D3\u540D\u5B66 \xB7 \u4E09\u624D"
        ));
      }
      var strokes = result.strokeList || [];
      list.push(card(
        "\u7B14\u753B\u5B57\u5F62",
        "\u6309\u5EB7\u7199\u7B14\u753B\u7EDF\u8BA1\uFF1A" + strokes.map(function(s) {
          return s.char + s.strokes + "\u753B";
        }).join("\u3001") + "\u3002\u5B57\u5F62\u7ED3\u6784\u662F\u5426\u5300\u79F0\u3001\u8BFB\u8D77\u6765\u662F\u5426\u987A\u53E3\uFF0C\u4E5F\u4F1A\u5F71\u54CD\u65E5\u5E38\u4E66\u5199\u4E0E\u79F0\u547C\u7684\u611F\u53D7\u3002",
        "\u5171 " + strokes.length + " \u5B57",
        "\u59D3\u540D\u5B66 \xB7 \u5EB7\u7199\u7B14\u753B"
      ));
      list.push(card(
        "\u4F7F\u7528\u5EFA\u8BAE",
        "\u59D3\u540D\u662F\u957F\u671F\u88AB\u79F0\u547C\u7684\u7B26\u53F7\uFF0C\u6BD4\u8D77\u5355\u770B\u67D0\u4E00\u683C\u6570\u5B57\uFF0C\u66F4\u5EFA\u8BAE\u5173\u6CE8\u8BFB\u97F3\u662F\u5426\u987A\u53E3\u3001\u542B\u4E49\u662F\u5426\u559C\u6B22\u3001\u4E66\u5199\u662F\u5426\u65B9\u4FBF\u3002",
        "\u57FA\u4E8E\u4E94\u683C\u4E0E\u4E09\u624D\u7ED3\u6784",
        "\u672C\u5730\u89E3\u8BFB"
      ));
      return list;
    }
    function natalExtras(result) {
      if (!result) return [];
      var sun = result.sun || {};
      var moon = result.moon || {};
      var asc = result.ascendant || {};
      var el = result.elements || {};
      var pct = el.percents || {};
      var keys = ["fire", "earth", "air", "water"];
      var cn = { fire: "\u706B", earth: "\u571F", air: "\u98CE", water: "\u6C34" };
      var strong = keys.slice().sort(function(a, b) {
        return (pct[b] || 0) - (pct[a] || 0);
      })[0];
      var weak = keys.slice().sort(function(a, b) {
        return (pct[a] || 0) - (pct[b] || 0);
      })[0];
      var elText = {
        fire: "\u884C\u52A8\u529B\u548C\u70ED\u60C5\u662F\u4E3B\u8C03\uFF0C\u559C\u6B22\u76F4\u63A5\u3001\u6709\u53CD\u9988\u7684\u4E92\u52A8\u3002",
        earth: "\u52A1\u5B9E\u7A33\u5B9A\u662F\u4E3B\u8C03\uFF0C\u91CD\u89C6\u5177\u4F53\u7ED3\u679C\u548C\u53EF\u843D\u5730\u7684\u5B89\u6392\u3002",
        air: "\u601D\u8003\u4E0E\u4EA4\u6D41\u662F\u4E3B\u8C03\uFF0C\u4E60\u60EF\u5148\u7406\u89E3\u518D\u884C\u52A8\uFF0C\u64C5\u957F\u62BD\u79BB\u770B\u95EE\u9898\u3002",
        water: "\u611F\u53D7\u4E0E\u5171\u60C5\u662F\u4E3B\u8C03\uFF0C\u5BF9\u6C1B\u56F4\u548C\u60C5\u7EEA\u53D8\u5316\u6BD4\u8F83\u654F\u611F\u3002"
      };
      return [
        card(
          "\u592A\u9633\u6838\u5FC3",
          "\u592A\u9633\u843D\u5728" + (sun.name || "\u672A\u77E5") + "\uFF1A\u8FD9\u662F\u6700\u5916\u663E\u7684\u6027\u683C\u5E95\u8272\uFF0C" + (elText[strong] || "\u6309\u81EA\u5DF1\u7684\u8282\u594F\u7A33\u5B9A\u53D1\u6325\u3002"),
          "\u592A\u9633 " + (sun.name || "") + " " + (sun.degree || "") + "\xB0",
          "\u897F\u65B9\u5360\u661F \xB7 \u592A\u9633"
        ),
        card(
          "\u6708\u4EAE\u60C5\u7EEA",
          "\u6708\u4EAE\u843D\u5728" + (moon.name || "\u672A\u77E5") + "\uFF1A\u72EC\u5904\u6216\u653E\u677E\u65F6\u66F4\u5BB9\u6613\u5448\u73B0\u7684\u4E00\u9762\uFF0C\u60C5\u7EEA\u9700\u8981\u88AB\u600E\u6837\u5B89\u629A\u53EF\u4EE5\u53C2\u8003\u5B83\u3002",
          "\u6708\u4EAE " + (moon.name || "") + " " + (moon.degree || "") + "\xB0",
          "\u897F\u65B9\u5360\u661F \xB7 \u6708\u4EAE"
        ),
        card(
          "\u4E0A\u5347\u5916\u663E",
          "\u4E0A\u5347\u5728" + (asc.name || "\u672A\u77E5") + "\uFF1A\u521D\u6B21\u89C1\u9762\u7ED9\u4EBA\u7684\u7B2C\u4E00\u5370\u8C61\uFF0C\u4E5F\u662F\u9762\u5BF9\u964C\u751F\u73AF\u5883\u65F6\u7684\u9ED8\u8BA4\u59FF\u6001\u3002",
          "\u4E0A\u5347 " + (asc.name || "") + " " + (asc.degree || "") + "\xB0",
          "\u897F\u65B9\u5360\u661F \xB7 \u4E0A\u5347"
        ),
        card(
          "\u5143\u7D20\u5E73\u8861",
          "\u5143\u7D20\u4E2D" + cn[strong] + "\u6700\u7A81\u51FA\uFF0C" + cn[weak] + "\u76F8\u5BF9\u504F\u5C11\u3002" + (elText[strong] || "") + "\u504F\u5C11\u7684" + cn[weak] + "\u80FD\u91CF\u53EF\u4EE5\u5728\u751F\u6D3B\u91CC\u6709\u610F\u8BC6\u5730\u8865\u4E00\u70B9\uFF0C\u6BD4\u5982\u6362\u4E00\u79CD\u8282\u594F\u505A\u4E8B\u6216\u6362\u4E00\u79CD\u65B9\u5F0F\u8868\u8FBE\u3002",
          "\u706B " + Math.round(pct.fire || 0) + "% \xB7 \u571F " + Math.round(pct.earth || 0) + "% \xB7 \u98CE " + Math.round(pct.air || 0) + "% \xB7 \u6C34 " + Math.round(pct.water || 0) + "%",
          "\u897F\u65B9\u5360\u661F \xB7 \u5143\u7D20\u5206\u5E03"
        )
      ];
    }
    function ziweiExtras(chart) {
      if (!chart) return [];
      var palaces = chart.palaces || [];
      var life = chart.lifePalace || {};
      var body = chart.bodyPalace || {};
      var lifePalace = palaces.filter(function(p) {
        return p.isLife;
      })[0] || {};
      var bodyPalace = palaces.filter(function(p) {
        return p.isBody;
      })[0] || lifePalace;
      function starsOf(p) {
        return p && p.stars && p.stars.length ? p.stars.join("\u3001") : "\u7A7A\u5BAB\uFF08\u501F\u5BF9\u5BAB\u53C2\u8003\uFF09";
      }
      var list = [];
      list.push(card(
        "\u547D\u5BAB\u4E3B\u661F",
        "\u547D\u5BAB\u5728\u300C" + (life.gan || "") + (life.zhi || "") + "\u300D\uFF0C\u4E3B\u661F\uFF1A" + starsOf(lifePalace) + "\u3002\u547D\u5BAB\u662F\u7D2B\u5FAE\u76D8\u7684\u6838\u5FC3\uFF0C\u4EE3\u8868\u505A\u4E8B\u5E95\u8272\u4E0E\u81EA\u6211\u8BA4\u77E5\u3002",
        "\u547D\u5BAB " + (life.gan || "") + (life.zhi || "") + " \xB7 " + starsOf(lifePalace),
        "\u7D2B\u5FAE\u6597\u6570 \xB7 \u547D\u5BAB"
      ));
      list.push(card(
        "\u8EAB\u5BAB",
        "\u8EAB\u5BAB\u5728\u300C" + (body.zhi || "") + "\u300D\uFF0C\u4E3B\u661F\uFF1A" + starsOf(bodyPalace) + "\u3002\u8EAB\u5BAB\u4EE3\u8868\u4E2D\u5E74\u4EE5\u540E\u66F4\u770B\u91CD\u7684\u751F\u6D3B\u91CD\u5FC3\u3002",
        "\u8EAB\u5BAB " + (body.zhi || "") + " \xB7 " + starsOf(bodyPalace),
        "\u7D2B\u5FAE\u6597\u6570 \xB7 \u8EAB\u5BAB"
      ));
      list.push(card(
        "\u4E94\u884C\u5C40",
        "\u547D\u76D8\u4E94\u884C\u5C40\u4E3A\u300C" + (chart.bureau || "") + "\u300D\uFF0C\u7528\u4E8E\u6392\u5E03\u7D2B\u5FAE\u661F\u7CFB\uFF1B\u5B83\u66F4\u50CF\u547D\u76D8\u7684\u57FA\u7840\u8BBE\u7F6E\uFF0C\u672C\u8EAB\u4E0D\u8868\u793A\u5F3A\u5F31\u3002",
        "\u4E94\u884C\u5C40 " + (chart.bureau || ""),
        "\u7D2B\u5FAE\u6597\u6570 \xB7 \u4E94\u884C\u5C40"
      ));
      var keys = ["\u5B98\u7984", "\u8D22\u5E1B", "\u8FC1\u79FB", "\u592B\u59BB"];
      keys.forEach(function(k) {
        var p = palaces.filter(function(x) {
          return x.name === k;
        })[0];
        if (!p) return;
        list.push(card(
          k + "\u5BAB",
          k + "\u5BAB\u5728\u300C" + (p.gan || "") + (p.zhi || "") + "\u300D\uFF0C\u4E3B\u661F\uFF1A" + starsOf(p) + "\u3002" + (k === "\u5B98\u7984" ? "\u770B\u4E8B\u4E1A\u8282\u594F\u4E0E\u5DE5\u4F5C\u65B9\u5F0F\u3002" : k === "\u8D22\u5E1B" ? "\u770B\u8D44\u6E90\u53D6\u5411\u4E0E\u7528\u94B1\u4E60\u60EF\u3002" : k === "\u8FC1\u79FB" ? "\u770B\u5916\u51FA\u4E0E\u5916\u90E8\u73AF\u5883\u4E2D\u7684\u72B6\u6001\u3002" : "\u770B\u4EB2\u5BC6\u5173\u7CFB\u4E2D\u7684\u76F8\u5904\u6A21\u5F0F\u3002"),
          k + "\u5BAB " + (p.gan || "") + (p.zhi || "") + " \xB7 " + starsOf(p),
          "\u7D2B\u5FAE\u6597\u6570 \xB7 " + k + "\u5BAB"
        ));
      });
      return list;
    }
    function hexagramExtras(result) {
      if (!result || !result.ben) return [];
      var ben = result.ben;
      var bian = result.bian;
      var upper = ben.upper || {};
      var lower = ben.lower || {};
      var list = [];
      list.push(card(
        "\u5366\u8C61\u7ED3\u6784",
        "\u672C\u5366\u4E3A\u300C" + (ben.fullName || ben.name) + "\u300D\uFF0C\u4E0A\u5366" + (upper.name || "") + "\uFF08" + (upper.nature || "") + "\xB7" + (upper.quality || "") + "\uFF09\uFF0C\u4E0B\u5366" + (lower.name || "") + "\uFF08" + (lower.nature || "") + "\xB7" + (lower.quality || "") + "\uFF09\u3002\u4E0A\u5366\u770B\u5916\u90E8\u73AF\u5883\uFF0C\u4E0B\u5366\u770B\u5185\u5728\u57FA\u7840\u3002",
        "\u4E0A\u5366 " + (upper.name || "") + " \xB7 \u4E0B\u5366 " + (lower.name || ""),
        "\u516D\u5341\u56DB\u5366 \xB7 \u5366\u8C61"
      ));
      var movingLabels = result.movingLabels || [];
      list.push(card(
        "\u52A8\u723B\u63D0\u793A",
        movingLabels.length ? "\u672C\u6B21\u52A8\u723B\u5728\u300C" + movingLabels.join("\u3001") + "\u300D\uFF0C\u52A8\u723B\u662F\u5366\u91CC\u53D8\u5316\u6700\u660E\u663E\u7684\u4F4D\u7F6E\uFF0C\u53EF\u4EE5\u4F18\u5148\u770B\u5BF9\u5E94\u7684\u723B\u8F9E\u3002" : "\u672C\u6B21\u65E0\u52A8\u723B\uFF0C\u5366\u8C61\u76F8\u5BF9\u7A33\u5B9A\uFF0C\u53EF\u4EE5\u6309\u672C\u5366\u7684\u6838\u5FC3\u610F\u601D\u7406\u89E3\uFF0C\u4E0D\u5FC5\u8FC7\u5EA6\u62C5\u5FC3\u53D8\u5316\u3002",
        movingLabels.length ? "\u52A8\u723B\uFF1A" + movingLabels.join("\u3001") : "\u65E0\u52A8\u723B",
        "\u516D\u5341\u56DB\u5366 \xB7 \u52A8\u723B"
      ));
      if (bian) {
        list.push(card(
          "\u53D8\u5366\u8D70\u5411",
          "\u53D8\u5366\u4E3A\u300C" + (bian.fullName || bian.name) + "\u300D\uFF1A" + (bian.image || "") + "\u3002\u53D8\u5366\u8868\u793A\u4E8B\u60C5\u7EE7\u7EED\u53D1\u5C55\u540E\u53EF\u80FD\u5448\u73B0\u7684\u65B9\u5411\uFF0C\u4E0E\u672C\u5366\u5BF9\u7167\u770B\u66F4\u6709\u53C2\u8003\u610F\u4E49\u3002",
          "\u53D8\u5366 " + (bian.name || ""),
          "\u516D\u5341\u56DB\u5366 \xB7 \u53D8\u5366"
        ));
      }
      var tendency = ben.tendency === "active" ? "\u504F\u63A8\u8FDB\uFF1A\u65F6\u673A\u504F\u5411\u4E3B\u52A8\u884C\u52A8\uFF0C\u53EF\u4EE5\u628A\u60F3\u6CD5\u843D\u5230\u5177\u4F53\u4E00\u6B65\u3002" : ben.tendency === "waiting" ? "\u504F\u89C2\u5BDF\uFF1A\u6B64\u523B\u66F4\u9002\u5408\u6536\u96C6\u4FE1\u606F\u3001\u7B49\u6761\u4EF6\u660E\u6717\u518D\u52A8\u3002" : "\u504F\u6536\u53E3\uFF1A\u9002\u5408\u590D\u76D8\u6536\u5C3E\uFF0C\u628A\u5DF2\u7ECF\u5F00\u59CB\u7684\u9636\u6BB5\u6574\u7406\u6E05\u695A\u3002";
      list.push(card(
        "\u884C\u52A8\u5EFA\u8BAE",
        tendency + (result.readingGuide && result.readingGuide.body ? " " + result.readingGuide.body : ""),
        "\u5366\u52BF\uFF1A" + (ben.tendency || "\u4E2D\u6027"),
        "\u516D\u5341\u56DB\u5366 \xB7 \u672C\u5730\u5EFA\u8BAE"
      ));
      return list;
    }
    function tarotExtras(cards) {
      if (!Array.isArray(cards) || !cards.length) return [];
      var names = cards.map(function(c) {
        return c.name + "\uFF08" + (c.reversed ? "\u9006\u4F4D" : "\u6B63\u4F4D") + "\uFF09";
      });
      var rev = cards.filter(function(c) {
        return c.reversed;
      }).length;
      var keywords = [];
      cards.forEach(function(c) {
        String(c.keywordsText || "").split("\xB7").forEach(function(k) {
          var t = k.trim();
          if (t && keywords.indexOf(t) === -1 && keywords.length < 6) keywords.push(t);
        });
      });
      var list = [];
      list.push(card(
        "\u724C\u9635\u6574\u4F53",
        "\u672C\u6B21\u62BD\u5230\uFF1A" + names.join("\u3001") + "\u3002" + (cards.length > 1 ? "\u724C\u4E0E\u724C\u4E4B\u95F4\u53EF\u4EE5\u8FDE\u8D77\u6765\u770B\uFF1A\u5148\u770B\u6BCF\u5F20\u724C\u7684\u5173\u952E\u8BCD\uFF0C\u518D\u627E\u5171\u540C\u51FA\u73B0\u7684\u4E3B\u9898\u3002" : "\u5355\u5F20\u724C\u4EE3\u8868\u6B64\u523B\u6700\u9700\u8981\u5173\u6CE8\u7684\u4E00\u4E2A\u5207\u9762\u3002"),
        "\u5171 " + cards.length + " \u5F20 \xB7 \u6B63\u4F4D " + (cards.length - rev) + " \u5F20 / \u9006\u4F4D " + rev + " \u5F20",
        "\u5854\u7F57 \xB7 \u724C\u9635"
      ));
      list.push(card(
        "\u6B63\u9006\u4F4D\u63D0\u793A",
        rev === 0 ? "\u672C\u6B21\u5168\u4E3A\u6B63\u4F4D\uFF0C\u724C\u9762\u80FD\u91CF\u6BD4\u8F83\u987A\u7545\uFF0C\u91CD\u70B9\u5728\u4E8E\u628A\u724C\u4E49\u843D\u5B9E\u5230\u884C\u52A8\u3002" : rev >= cards.length ? "\u672C\u6B21\u5168\u4E3A\u9006\u4F4D\uFF0C\u4F20\u7EDF\u8BFB\u6CD5\u504F\u5411\u300C\u5148\u5411\u5185\u6574\u7406\u3001\u6682\u7F13\u5916\u52A8\u300D\uFF0C\u9002\u5408\u590D\u76D8\u800C\u4E0D\u662F\u6025\u7740\u4E0B\u7ED3\u8BBA\u3002" : "\u672C\u6B21\u6B63\u9006\u4F4D\u5E76\u5B58\uFF0C\u8868\u793A\u4E8B\u60C5\u540C\u65F6\u6709\u987A\u7545\u7684\u4E00\u9762\u548C\u9700\u8981\u8C03\u6574\u7684\u4E00\u9762\uFF0C\u53EF\u4EE5\u628A\u6B63\u4F4D\u5F53\u53EF\u501F\u529B\u5904\u3001\u9006\u4F4D\u5F53\u63D0\u9192\u70B9\u3002",
        "\u9006\u4F4D " + rev + " / \u5171 " + cards.length + " \u5F20",
        "\u5854\u7F57 \xB7 \u6B63\u9006\u4F4D"
      ));
      list.push(card(
        "\u5173\u952E\u8BCD\u6458\u5F55",
        keywords.length ? "\u672C\u6B21\u724C\u9762\u5173\u952E\u8BCD\uFF1A" + keywords.join("\u3001") + "\u3002\u53EF\u4EE5\u6311 1-2 \u4E2A\u6700\u89E6\u52A8\u4F60\u7684\u8BCD\uFF0C\u60F3\u60F3\u5B83\u6700\u8FD1\u51FA\u73B0\u5728\u751F\u6D3B\u91CC\u7684\u54EA\u4E2A\u573A\u666F\u3002" : "\u724C\u9762\u5173\u952E\u8BCD\u8F83\u5C11\uFF0C\u5EFA\u8BAE\u56DE\u5230\u6BCF\u5F20\u724C\u7684\u724C\u4E49\u6162\u6162\u4F53\u4F1A\u3002",
        keywords.join("\u3001") || "\u5173\u952E\u8BCD",
        "\u5854\u7F57 \xB7 \u5173\u952E\u8BCD"
      ));
      list.push(card(
        "\u884C\u52A8\u5EFA\u8BAE",
        "\u5854\u7F57\u66F4\u9002\u5408\u7528\u6765\u6574\u7406\u601D\u8DEF\uFF1A\u4ECE\u724C\u9762\u91CC\u6311\u4E00\u4E2A\u4F60\u6700\u60F3\u6539\u53D8\u7684\u70B9\uFF0C\u5199\u4E0B\u4E00\u4EF6\u8FD9\u5468\u5C31\u80FD\u505A\u7684\u5C0F\u4E8B\uFF0C\u518D\u89C2\u5BDF\u63A5\u4E0B\u6765\u7684\u53D8\u5316\u3002",
        "\u57FA\u4E8E\u672C\u6B21\u62BD\u724C\u7ED3\u679C",
        "\u5854\u7F57 \xB7 \u672C\u5730\u5EFA\u8BAE"
      ));
      return list;
    }
    var XLR_TEXT = {
      "\u5927\u5B89": { trait: "\u5927\u5B89\u4E3B\u7A33\uFF0C\u4E8B\u60C5\u504F\u5411\u6309\u90E8\u5C31\u73ED\u3001\u5E73\u7A33\u63A8\u8FDB\u3002", act: "\u9002\u5408\u5148\u628A\u624B\u5934\u7684\u4E8B\u505A\u624E\u5B9E\uFF0C\u4E0D\u5B9C\u540C\u65F6\u94FA\u5F00\u592A\u591A\u65B0\u8BA1\u5212\u3002" },
      "\u7559\u8FDE": { trait: "\u7559\u8FDE\u4E3B\u7F13\uFF0C\u4E8B\u60C5\u5BB9\u6613\u6709\u62D6\u5EF6\u6216\u53CD\u590D\uFF0C\u9700\u8981\u591A\u4E00\u70B9\u8010\u5FC3\u3002", act: "\u628A\u5927\u76EE\u6807\u62C6\u5C0F\u3001\u7ED9\u81EA\u5DF1\u8BBE\u622A\u6B62\u65F6\u95F4\uFF0C\u907F\u514D\u9677\u5728\u72B9\u8C6B\u91CC\u3002" },
      "\u901F\u559C": { trait: "\u901F\u559C\u4E3B\u5FEB\uFF0C\u6D88\u606F\u3001\u56DE\u5E94\u6216\u8FDB\u5C55\u6765\u5F97\u6BD4\u8F83\u8FC5\u901F\u3002", act: "\u9002\u5408\u4E3B\u52A8\u8054\u7CFB\u3001\u53CA\u65F6\u8868\u8FBE\uFF0C\u6293\u7D27\u7A97\u53E3\u628A\u4E8B\u60C5\u63A8\u8FDB\u3002" },
      "\u8D64\u53E3": { trait: "\u8D64\u53E3\u4E3B\u53E3\u820C\uFF0C\u6C9F\u901A\u91CC\u5BB9\u6613\u6709\u8BEF\u4F1A\u6216\u4E89\u6267\u3002", act: "\u91CD\u8981\u6C9F\u901A\u5148\u5199\u6E05\u695A\u518D\u5F00\u53E3\uFF0C\u907F\u514D\u60C5\u7EEA\u5316\u56DE\u5E94\u3002" },
      "\u5C0F\u5409": { trait: "\u5C0F\u5409\u4E3B\u987A\uFF0C\u4E8B\u60C5\u5BB9\u6613\u6709\u5C0F\u7684\u52A9\u529B\u4E0E\u8F6C\u673A\u3002", act: "\u9002\u5408\u591A\u5411\u8EAB\u8FB9\u7684\u4EBA\u6C42\u52A9\u6216\u5408\u4F5C\uFF0C\u5C0F\u6B65\u524D\u8FDB\u4F1A\u79EF\u5C11\u6210\u591A\u3002" },
      "\u7A7A\u4EA1": { trait: "\u7A7A\u4EA1\u4E3B\u7A7A\uFF0C\u4E8B\u60C5\u53EF\u80FD\u4E0D\u5982\u9884\u671F\uFF0C\u4FE1\u606F\u9700\u8981\u518D\u6838\u5B9E\u3002", act: "\u5148\u964D\u4F4E\u9884\u671F\u3001\u8865\u9F50\u4FE1\u606F\uFF0C\u91CD\u8981\u51B3\u5B9A\u7559\u51FA\u7F13\u51B2\u518D\u5B9A\u3002" }
    };
    function xiaoliurenExtras(result) {
      if (!result) return [];
      var t = XLR_TEXT[result.god] || {};
      var d = result.detail || {};
      return [
        card(
          "\u516D\u795E\u6027\u60C5",
          result.god + "\uFF1A" + (d.trait || "") + " " + (t.trait || ""),
          "\u843D\u5BAB\uFF1A" + result.god + (d.element ? " \xB7 " + d.element : ""),
          "\u5C0F\u516D\u58EC \xB7 \u516D\u795E"
        ),
        card(
          "\u884C\u4E8B\u8282\u594F",
          t.act || result.read || "",
          "\u638C\u8BC0\uFF1A" + (result.read || "").slice(0, 40),
          "\u5C0F\u516D\u58EC \xB7 \u672C\u5730\u5EFA\u8BAE"
        ),
        card(
          "\u65B9\u4F4D\u4E0E\u65F6\u673A",
          "\u4F20\u7EDF\u4E0A" + result.god + "\u5BF9\u5E94\u65B9\u4F4D" + (d.direction || "") + (d.color ? "\u3001\u8272" + d.color : "") + (d.element ? "\u3001\u4E94\u884C\u5C5E" + d.element : "") + "\u3002\u53EF\u4EE5\u628A\u5B83\u5F53\u4F5C\u4E00\u4E2A\u63D0\u9192\uFF1A\u5F80\u8FD9\u4E2A\u65B9\u5411\u60F3\u6216\u5F80\u8FD9\u4E2A\u65B9\u5411\u627E\uFF0C\u591A\u4E00\u4EFD\u68C0\u67E5\u7684\u7EBF\u7D22\u3002",
          d.element + " \xB7 " + d.direction + " \xB7 " + d.color,
          "\u5C0F\u516D\u58EC \xB7 \u65B9\u4F4D"
        )
      ];
    }
    var ZODIAC_EXTRA = {
      "\u767D\u7F8A\u5EA7": { relation: "\u76F8\u5904\u76F4\u63A5\u3001\u8282\u594F\u5FEB\uFF0C\u559C\u6B22\u628A\u8BDD\u644A\u5F00\u8BF4\u3002", growth: "\u884C\u52A8\u524D\u591A\u505C\u4E09\u79D2\uFF0C\u628A\u51B2\u52B2\u7528\u5728\u6700\u503C\u5F97\u7684\u4E8B\u60C5\u4E0A\u3002" },
      "\u91D1\u725B\u5EA7": { relation: "\u6162\u70ED\u4F46\u7A33\u5B9A\uFF0C\u91CD\u89C6\u627F\u8BFA\u548C\u65E5\u5E38\u7684\u8E0F\u5B9E\u611F\u3002", growth: "\u7ED9\u81EA\u5DF1\u8BBE\u4E00\u70B9\u5C0F\u5F39\u6027\uFF0C\u53D8\u5316\u4E0D\u4E00\u5B9A\u662F\u574F\u4E8B\u3002" },
      "\u53CC\u5B50\u5EA7": { relation: "\u597D\u5947\u5FC3\u5F3A\u3001\u8BDD\u9898\u591A\uFF0C\u9700\u8981\u80FD\u804A\u5F97\u6765\u7684\u4F19\u4F34\u3002", growth: "\u628A\u5174\u8DA3\u805A\u7126\u5230\u4E00\u4E24\u4E2A\u91CD\u70B9\uFF0C\u4F1A\u66F4\u51FA\u6210\u679C\u3002" },
      "\u5DE8\u87F9\u5EA7": { relation: "\u91CD\u89C6\u60C5\u7EEA\u5B89\u5168\uFF0C\u4F1A\u9ED8\u9ED8\u7167\u987E\u5728\u610F\u7684\u4EBA\u3002", growth: "\u6709\u9700\u8981\u76F4\u63A5\u8BF4\uFF0C\u4E0D\u5FC5\u603B\u7B49\u5BF9\u65B9\u6765\u731C\u3002" },
      "\u72EE\u5B50\u5EA7": { relation: "\u5927\u65B9\u70ED\u60C5\uFF0C\u5E0C\u671B\u88AB\u8BA4\u53EF\u548C\u770B\u89C1\u3002", growth: "\u591A\u7ED9\u522B\u4EBA\u4E00\u70B9\u821E\u53F0\uFF0C\u5173\u7CFB\u4F1A\u66F4\u8F7B\u677E\u3002" },
      "\u5904\u5973\u5EA7": { relation: "\u7EC6\u5FC3\u9760\u8C31\uFF0C\u4E60\u60EF\u7528\u884C\u52A8\u8868\u8FBE\u5173\u5FC3\u3002", growth: "\u5141\u8BB8\u4E8B\u60C5\u6709 80 \u5206\u7684\u5B8C\u6210\uFF0C\u522B\u5BF9\u81EA\u5DF1\u592A\u82DB\u523B\u3002" },
      "\u5929\u79E4\u5EA7": { relation: "\u91CD\u89C6\u5E73\u8861\u4E0E\u4F53\u9762\uFF0C\u64C5\u957F\u534F\u8C03\u4E0D\u540C\u610F\u89C1\u3002", growth: "\u5148\u542C\u6E05\u81EA\u5DF1\u771F\u6B63\u7684\u504F\u597D\uFF0C\u518D\u53BB\u505A\u9009\u62E9\u3002" },
      "\u5929\u874E\u5EA7": { relation: "\u8BA4\u771F\u4E13\u4E00\u3001\u6D1E\u5BDF\u529B\u5F3A\uFF0C\u9700\u8981\u88AB\u771F\u8BDA\u5BF9\u5F85\u3002", growth: "\u628A\u5728\u610F\u8BF4\u51FA\u6765\uFF0C\u800C\u4E0D\u662F\u7528\u8BD5\u63A2\u786E\u8BA4\u3002" },
      "\u5C04\u624B\u5EA7": { relation: "\u4E50\u89C2\u5766\u7387\u3001\u7231\u81EA\u7531\uFF0C\u9700\u8981\u7A7A\u95F4\u548C\u65B0\u9C9C\u611F\u3002", growth: "\u7ED9\u76EE\u6807\u52A0\u4E00\u70B9\u6301\u7EED\u8DDF\u8E2A\uFF0C\u70ED\u60C5\u4F1A\u8D70\u5F97\u66F4\u8FDC\u3002" },
      "\u6469\u7FAF\u5EA7": { relation: "\u8D23\u4EFB\u611F\u5F3A\uFF0C\u7528\u957F\u671F\u884C\u52A8\u8BC1\u660E\u53EF\u9760\u3002", growth: "\u522B\u628A\u6240\u6709\u4E8B\u90FD\u625B\u5728\u81EA\u5DF1\u80A9\u4E0A\uFF0C\u5B66\u4F1A\u5206\u62C5\u3002" },
      "\u6C34\u74F6\u5EA7": { relation: "\u72EC\u7ACB\u6709\u60F3\u6CD5\uFF0C\u91CD\u89C6\u7CBE\u795E\u5C42\u9762\u804A\u5F97\u6765\u3002", growth: "\u628A\u72EC\u4E00\u65E0\u4E8C\u7684\u521B\u610F\u843D\u5230\u5177\u4F53\u884C\u52A8\u91CC\u3002" },
      "\u53CC\u9C7C\u5EA7": { relation: "\u5171\u60C5\u529B\u5F3A\u3001\u6E29\u67D4\u4F53\u8D34\uFF0C\u5BB9\u6613\u88AB\u6C1B\u56F4\u5F71\u54CD\u3002", growth: "\u4FDD\u6301\u4E00\u70B9\u73B0\u5B9E\u7684\u8FB9\u754C\uFF0C\u7167\u987E\u597D\u81EA\u5DF1\u518D\u7167\u987E\u522B\u4EBA\u3002" }
    };
    function zodiacExtras(result) {
      if (!result || !result.sign) return [];
      var sign = result.sign;
      var ext = ZODIAC_EXTRA[sign.name] || { relation: "\u6309\u81EA\u5DF1\u7684\u8282\u594F\u4E0E\u559C\u6B22\u7684\u65B9\u5F0F\u76F8\u5904\u3002", growth: "\u4FDD\u6301\u597D\u5947\uFF0C\u591A\u89C2\u5BDF\u81EA\u5DF1\u7684\u771F\u5B9E\u611F\u53D7\u3002" };
      return [
        card(
          "\u6027\u683C\u5173\u952E\u8BCD",
          sign.name + "\u7684\u5E38\u89C1\u7279\u8D28\uFF1A" + (sign.traits || []).join("\u3001") + "\u3002\u8FD9\u4E9B\u662F\u592A\u9633\u661F\u5EA7\u7684\u6C14\u8D28\u5E95\u8272\uFF0C\u5177\u4F53\u6027\u683C\u8FD8\u4F1A\u53D7\u6210\u957F\u7ECF\u5386\u5F71\u54CD\u3002",
          "\u592A\u9633\u661F\u5EA7\uFF1A" + sign.name,
          "\u661F\u5EA7 \xB7 \u6027\u683C\u7279\u8D28"
        ),
        card("\u76F8\u5904\u65B9\u5F0F", ext.relation, "\u661F\u5EA7\uFF1A" + sign.name, "\u661F\u5EA7 \xB7 \u76F8\u5904"),
        card("\u6210\u957F\u5C0F\u5EFA\u8BAE", ext.growth, "\u661F\u5EA7\uFF1A" + sign.name, "\u661F\u5EA7 \xB7 \u672C\u5730\u5EFA\u8BAE")
      ];
    }
    function lotExtras(result) {
      if (!result) return [];
      return [
        card(
          "\u7B7E\u610F\u5173\u952E\u8BCD",
          "\u7B2C" + result.no + "\u7B7E\u300C" + (result.title || "") + "\u300D\u4E3A" + (result.level || "") + "\u7B7E\u3002\u7B7E\u8BD7\uFF1A" + (result.poem || "") + "\u3002\u4F20\u7EDF\u8BFB\u7B7E\u4F1A\u7ED3\u5408\u6C42\u95EE\u4E8B\u9879\u6765\u770B\uFF0C\u5148\u8BB0\u4E0B\u4F60\u62BD\u7B7E\u65F6\u6700\u60F3\u95EE\u7684\u95EE\u9898\uFF0C\u518D\u5BF9\u7167\u89E3\u8BFB\u4F1A\u66F4\u6709\u542F\u53D1\u3002",
          "\u7B2C" + result.no + "\u7B7E \xB7 " + (result.level || ""),
          "\u89C2\u97F3\u7B7E \xB7 \u7B7E\u8BD7"
        ),
        card(
          "\u884C\u52A8\u5EFA\u8BAE",
          "\u628A\u7B7E\u6587\u5F53\u6210\u4E00\u9762\u955C\u5B50\uFF1A\u5982\u679C\u7B7E\u610F\u504F\u987A\uFF0C\u5C31\u60F3\u60F3\u600E\u4E48\u628A\u673A\u4F1A\u843D\u5230\u5177\u4F53\u884C\u52A8\uFF1B\u5982\u679C\u63D0\u9192\u8C28\u614E\uFF0C\u5C31\u5217\u51FA\u6700\u9700\u8981\u518D\u786E\u8BA4\u7684\u4E00\u4E24\u4EF6\u4E8B\u3002",
          "\u7B7E\u53F7 " + result.no,
          "\u6C42\u7B7E \xB7 \u672C\u5730\u5EFA\u8BAE"
        )
      ];
    }
    function jiaobeiExtras(result) {
      if (!result) return [];
      return [
        card(
          "\u4E09\u63B7\u6982\u89C8",
          (result.detail || []).map(function(x) {
            return "\u7B2C" + x.index + "\u63B7" + x.name;
          }).join("\uFF0C") + "\u3002\u4E09\u6B21\u7ED3\u679C\u8FDE\u8D77\u6765\u770B\uFF0C\u4F20\u7EDF\u4E0A\u4F9D\u6B21\u4EE3\u8868\u521D\u59CB\u3001\u8FC7\u7A0B\u4E0E\u7ED3\u679C\u3002",
          "\u5171 3 \u63B7",
          "\u63B7\u7B4A \xB7 \u4E09\u63B7"
        ),
        card(
          "\u884C\u52A8\u5EFA\u8BAE",
          "\u63B7\u7B4A\u66F4\u5E38\u88AB\u7528\u6765\u5E2E\u52A9\u786E\u8BA4\u5185\u5FC3\u5DF2\u6709\u7684\u503E\u5411\uFF1A\u5982\u679C\u4E00\u6B63\u4E00\u53CD\u601D\u4E0D\u6E05\uFF0C\u4E0D\u5982\u628A\u4E24\u4E2A\u9009\u9879\u5404\u81EA\u6700\u574F\u4E0E\u6700\u597D\u7684\u7ED3\u679C\u5199\u4E0B\u6765\u518D\u6BD4\u8F83\u3002",
          "\u57FA\u4E8E\u4E09\u6B21\u63B7\u676F\u7ED3\u679C",
          "\u63B7\u7B4A \xB7 \u672C\u5730\u5EFA\u8BAE"
        )
      ];
    }
    module.exports = {
      baziExtras,
      dayunExtras,
      nameExtras,
      natalExtras,
      ziweiExtras,
      hexagramExtras,
      tarotExtras,
      xiaoliurenExtras,
      zodiacExtras,
      lotExtras,
      jiaobeiExtras
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/face/palm.js
var require_palm = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/face/palm.js"(exports, module) {
    var PALM_TYPES = {
      metal: {
        name: "\u91D1\u5F62\u638C",
        trait: "\u65B9\u6574\u575A\u5B9E\uFF0C\u9AA8\u8282\u5206\u660E",
        body: "\u638C\u578B\u65B9\u6B63\u3001\u6307\u8282\u6E05\u695A\u6709\u529B\uFF0C\u4F20\u7EDF\u5F52\u4E3A\u91D1\u5F62\u3002\u8FD9\u4E00\u578B\u91CD\u5728\u7ED3\u6784\u611F\u4E0E\u6267\u884C\u529B\uFF0C\u9047\u4E8B\u5148\u60F3\u7740\u628A\u89C4\u5219\u7ACB\u8D77\u6765\u3002",
        strength: "\u505A\u4E8B\u6709\u6761\u7406\uFF0C\u4EA4\u4ED8\u7A33\u5B9A\u3002",
        caution: "\u6807\u51C6\u8BA2\u5F97\u504F\u9AD8\u65F6\uFF0C\u5BB9\u6613\u5BF9\u7EC6\u8282\u8FC7\u5EA6\u8BA1\u8F83\u3002"
      },
      wood: {
        name: "\u6728\u5F62\u638C",
        trait: "\u638C\u957F\u6307\u957F\uFF0C\u6E05\u7626",
        body: "\u638C\u4E0E\u6307\u90FD\u504F\u957F\uFF0C\u6574\u4F53\u6E05\u7626\uFF0C\u4F20\u7EDF\u5F52\u4E3A\u6728\u5F62\u3002\u8FD9\u4E00\u578B\u91CD\u5728\u751F\u957F\u4E0E\u5EF6\u5C55\uFF0C\u5BF9\u8FD8\u6CA1\u6210\u5F62\u7684\u4E8B\u6700\u6709\u8010\u5FC3\u3002",
        strength: "\u957F\u671F\u6295\u5165\u7684\u8010\u529B\u597D\u3002",
        caution: "\u540C\u65F6\u94FA\u5F00\u7684\u4E8B\u60C5\u591A\uFF0C\u6536\u5C3E\u5E38\u88AB\u63A8\u540E\u3002"
      },
      water: {
        name: "\u6C34\u5F62\u638C",
        trait: "\u638C\u8089\u67D4\u8F6F\uFF0C\u6307\u8179\u9971\u6EE1",
        body: "\u638C\u8089\u504F\u8F6F\u3001\u6307\u8179\u5706\u6DA6\uFF0C\u4F20\u7EDF\u5F52\u4E3A\u6C34\u5F62\u3002\u8FD9\u4E00\u578B\u91CD\u5728\u6D41\u52A8\u4E0E\u611F\u77E5\uFF0C\u5BF9\u73AF\u5883\u7684\u53D8\u5316\u6BD4\u8F83\u654F\u9510\u3002",
        strength: "\u9002\u5E94\u529B\u5F3A\uFF0C\u5584\u4E8E\u5BDF\u89C9\u6C14\u6C1B\u3002",
        caution: "\u7ACB\u573A\u5BB9\u6613\u88AB\u73AF\u5883\u5E26\u8D70\uFF0C\u9700\u8981\u523B\u610F\u5B9A\u951A\u3002"
      },
      fire: {
        name: "\u706B\u5F62\u638C",
        trait: "\u4E0A\u5BBD\u4E0B\u7A84\uFF0C\u638C\u8272\u504F\u7EA2",
        body: "\u638C\u4E0A\u5BBD\u4E0B\u7A84\u3001\u989C\u8272\u504F\u7EA2\uFF0C\u4F20\u7EDF\u5F52\u4E3A\u706B\u5F62\u3002\u8FD9\u4E00\u578B\u91CD\u5728\u5916\u663E\u4E0E\u70ED\u529B\uFF0C\u8D77\u52BF\u5FEB\u3002",
        strength: "\u5E26\u52A8\u529B\u5F3A\uFF0C\u5BB9\u6613\u70B9\u706B\u3002",
        caution: "\u70ED\u5EA6\u9000\u5F97\u4E5F\u5FEB\uFF0C\u4E2D\u6BB5\u5BB9\u6613\u5931\u901F\u3002"
      },
      earth: {
        name: "\u571F\u5F62\u638C",
        trait: "\u638C\u539A\u638C\u5BBD\uFF0C\u8089\u539A\u65B9\u6B63",
        body: "\u638C\u539A\u800C\u5BBD\u3001\u8089\u8D28\u9971\u6EE1\uFF0C\u4F20\u7EDF\u5F52\u4E3A\u571F\u5F62\u3002\u8FD9\u4E00\u578B\u91CD\u5728\u627F\u8F7D\u4E0E\u7A33\u5B9A\uFF0C\u80FD\u628A\u91CD\u590D\u7684\u4E8B\u505A\u4E0B\u53BB\u3002",
        strength: "\u7A33\u5F97\u4F4F\uFF0C\u662F\u56E2\u961F\u91CC\u7684\u6258\u5E95\u89D2\u8272\u3002",
        caution: "\u60EF\u6027\u5927\uFF0C\u8F6C\u5411\u7684\u6210\u672C\u6BD4\u4E00\u822C\u4EBA\u9AD8\u3002"
      }
    };
    var LINES = {
      life: {
        name: "\u751F\u547D\u7EBF",
        alias: "\u5730\u7EB9",
        base: "\u8D77\u4E8E\u62C7\u98DF\u6307\u4E4B\u95F4\uFF0C\u73AF\u62B1\u62C7\u6307\u6839\u90E8\u800C\u4E0B",
        long: "\u7EBF\u957F\u800C\u6E05\u6670\uFF1A\u4F20\u7EDF\u8BFB\u4F5C\u7CBE\u529B\u50A8\u5907\u8F83\u8DB3\uFF0C\u6062\u590D\u529B\u5F3A\uFF0C\u9002\u5408\u957F\u7EBF\u6295\u5165\u3002",
        short: "\u7EBF\u504F\u77ED\uFF1A\u4F20\u7EDF\u8BFB\u4F5C\u7CBE\u529B\u96C6\u4E2D\uFF0C\u9002\u5408\u77ED\u5468\u671F\u3001\u9AD8\u4E13\u6CE8\u7684\u4E8B\uFF0C\u6CE8\u610F\u4E0D\u8981\u900F\u652F\u3002",
        broken: "\u7EBF\u6709\u65AD\u7EED\uFF1A\u4F20\u7EDF\u8BFB\u4F5C\u72B6\u6001\u8D77\u4F0F\uFF0C\u9047\u4E8B\u9700\u8981\u4E3B\u52A8\u5B89\u6392\u4F11\u606F\u3002"
      },
      wisdom: {
        name: "\u667A\u6167\u7EBF",
        alias: "\u4EBA\u7EB9",
        base: "\u8D77\u4E8E\u751F\u547D\u7EBF\u9644\u8FD1\uFF0C\u6A2A\u5411\u638C\u4E2D",
        long: "\u7EBF\u957F\u800C\u5E73\u76F4\uFF1A\u504F\u7406\u6027\uFF0C\u5224\u65AD\u8BB2\u4F9D\u636E\uFF0C\u9002\u5408\u9700\u8981\u5206\u6790\u7684\u65B9\u5411\u3002",
        short: "\u7EBF\u504F\u77ED\uFF1A\u60F3\u6CD5\u843D\u5F97\u5FEB\uFF0C\u66F4\u770B\u91CD\u80FD\u4E0D\u80FD\u9A6C\u4E0A\u505A\uFF0C\u4E0D\u592A\u7EA0\u7ED3\u524D\u63D0\u3002",
        broken: "\u7EBF\u6709\u65AD\u7EED\uFF1A\u6CE8\u610F\u529B\u5BB9\u6613\u88AB\u65B0\u4E1C\u897F\u6253\u65AD\uFF0C\u9700\u8981\u5916\u90E8\u7ED3\u6784\u5B88\u4F4F\u8282\u594F\u3002"
      },
      emotion: {
        name: "\u611F\u60C5\u7EBF",
        alias: "\u5929\u7EB9",
        base: "\u8D77\u4E8E\u5C0F\u6307\u4E0B\u65B9\uFF0C\u6A2A\u5411\u5EF6\u5C55",
        long: "\u7EBF\u957F\u800C\u5E73\u7F13\uFF1A\u60C5\u7EEA\u8868\u8FBE\u7A33\u5B9A\uFF0C\u5BB9\u6613\u8BA9\u4EBA\u5B89\u5FC3\u3002",
        short: "\u7EBF\u504F\u77ED\uFF1A\u60C5\u7EEA\u6765\u5F97\u76F4\u63A5\uFF0C\u53BB\u5F97\u4E5F\u5FEB\uFF0C\u4E0D\u8BB0\u9694\u591C\u7684\u4E8B\u3002",
        broken: "\u7EBF\u6709\u65AD\u7EED\uFF1A\u5BF9\u5173\u7CFB\u7684\u611F\u53D7\u53D8\u5316\u660E\u663E\uFF0C\u9700\u8981\u5728\u5173\u952E\u5904\u8BF4\u6E05\u695A\u3002"
      }
    };
    function classifyType(traits) {
      var set = {};
      (traits || []).forEach(function(t) {
        set[t] = true;
      });
      if (set.square && set.bone) return "metal";
      if (set.long && set.thin) return "wood";
      if (set.soft) return "water";
      if (set.red || set.narrow) return "fire";
      if (set.wide || set.thick) return "earth";
      if (set.square) return "metal";
      if (set.long) return "wood";
      return null;
    }
    function buildPalmReading(input) {
      var source = input || {};
      var typeKey = classifyType(source.traits);
      var sections = [];
      if (typeKey) {
        var t = PALM_TYPES[typeKey];
        sections.push({
          title: t.name + " \xB7 " + t.trait,
          body: t.body,
          evidence: "\u7279\u5F81\u6807\u7B7E\uFF1A" + (source.traits || []).join("\u3001")
        });
        sections.push({ title: "", body: "\u4F18\u52BF\uFF1A" + t.strength, evidence: "" });
        sections.push({ title: "", body: "\u7559\u610F\uFF1A" + t.caution, evidence: "" });
      } else {
        sections.push({
          title: "\u638C\u578B\u672A\u5F52\u7C7B",
          body: "\u5F53\u524D\u6CA1\u6709\u8DB3\u591F\u6E05\u6670\u7684\u638C\u578B\u7279\u5F81\uFF0C\u65E0\u6CD5\u5F52\u5165\u4F20\u7EDF\u4E94\u5F62\u3002\u53EF\u4EE5\u6362\u4E00\u5F20\u5149\u7EBF\u66F4\u597D\u3001\u624B\u638C\u644A\u5E73\u7684\u7167\u7247\u518D\u8BD5\u3002",
          evidence: ""
        });
      }
      var lines = source.lineState || {};
      ["life", "wisdom", "emotion"].forEach(function(key) {
        var state = lines[key];
        if (!state) return;
        var meta = LINES[key];
        var text = meta[state];
        if (!text) return;
        sections.push({
          title: meta.name + "\uFF08" + meta.alias + "\uFF09",
          body: text,
          evidence: meta.base
        });
      });
      return {
        typeKey,
        typeName: typeKey ? PALM_TYPES[typeKey].name : "",
        lineCount: Object.keys(lines).filter(function(k) {
          return !!lines[k];
        }).length,
        hand: source.hand || "",
        sections
      };
    }
    function buildVisionPrompt(input) {
      var opt = input || {};
      var gender = opt.gender === "female" ? "\u5973\u751F" : "\u7537\u751F";
      var hand = opt.hand === "left" ? "\u5DE6\u624B" : "\u53F3\u624B";
      return [
        "\u4F60\u662F\u624B\u76F8\u89E3\u8BFB\u5E08\u5085\uFF0C\u8BC6\u522B\u8FD9\u5F20\u624B\u638C\u7167\u7247\u3002",
        "\u6211\u662F" + gender + "\uFF0C\u8BE5\u56FE\u7247\u662F" + hand + "\u624B\u638C\u7167\u7247\u3002",
        "\u91CD\u70B9\u89E3\u8BFB\u59FB\u7F18\u5A5A\u59FB\u3001\u6027\u683C\u3001\u4E8B\u4E1A\u3001\u5065\u5EB7\uFF1B\u5DE6\u624B\u770B\u5148\u5929\u5FC3\u6027\uFF0C\u53F3\u624B\u770B\u540E\u5929\u53D1\u5C55\u3002",
        "\u8BED\u8A00\u81EA\u7136\uFF0C\u4E0D\u8981\u6781\u7AEF\u51F6\u65AD\u3002\u4E0D\u8981\u51FA\u73B0\u591A\u4F59\u7B26\u53F7\uFF0C\u5206\u70B9\u56DE\u7B54\uFF0C\u683C\u5F0F\u6574\u9F50\u7EDF\u4E00\u3002",
        "",
        "\u5982\u679C\u7167\u7247\u4E0D\u662F\u624B\u638C\uFF0C\u6216\u7EB9\u8DEF\u5B8C\u5168\u65E0\u6CD5\u8FA8\u8BA4\uFF0C\u8BF7\u53EA\u56DE\u4E00\u53E5\u8BDD\u8BF4\u660E\u7167\u7247\u65E0\u6CD5\u8FA8\u8BA4\uFF0C\u4E0D\u8981\u7F16\u9020\u3002"
      ].join("\n");
    }
    module.exports = {
      PALM_TYPES,
      LINES,
      classifyType,
      buildPalmReading,
      buildVisionPrompt
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/face/home.js
var require_home = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/face/home.js"(exports, module) {
    var GUA = {
      kan: { name: "\u574E", direction: "\u5317", element: "water", trine: "\u4E1C\u56DB" },
      zhen: { name: "\u9707", direction: "\u4E1C", element: "wood", trine: "\u4E1C\u56DB" },
      zhen2: { name: "\u5DFD", direction: "\u4E1C\u5357", element: "wood", trine: "\u4E1C\u56DB" },
      li: { name: "\u79BB", direction: "\u5357", element: "fire", trine: "\u4E1C\u56DB" },
      kun: { name: "\u5764", direction: "\u897F\u5357", element: "earth", trine: "\u897F\u56DB" },
      dui: { name: "\u5151", direction: "\u897F", element: "metal", trine: "\u897F\u56DB" },
      qian: { name: "\u4E7E", direction: "\u897F\u5317", element: "metal", trine: "\u897F\u56DB" },
      gen: { name: "\u826E", direction: "\u4E1C\u5317", element: "earth", trine: "\u897F\u56DB" }
    };
    var SIT_DIRECTIONS = [
      { key: "kan", name: "\u574E", label: "\u5750\u5317\u671D\u5357", from: 337.5, to: 22.5 },
      { key: "gen", name: "\u826E", label: "\u5750\u4E1C\u5317\u671D\u897F\u5357", from: 22.5, to: 67.5 },
      { key: "zhen", name: "\u9707", label: "\u5750\u4E1C\u671D\u897F", from: 67.5, to: 112.5 },
      { key: "zhen2", name: "\u5DFD", label: "\u5750\u4E1C\u5357\u671D\u897F\u5317", from: 112.5, to: 157.5 },
      { key: "li", name: "\u79BB", label: "\u5750\u5357\u671D\u5317", from: 157.5, to: 202.5 },
      { key: "kun", name: "\u5764", label: "\u5750\u897F\u5357\u671D\u4E1C\u5317", from: 202.5, to: 247.5 },
      { key: "dui", name: "\u5151", label: "\u5750\u897F\u671D\u4E1C", from: 247.5, to: 292.5 },
      { key: "qian", name: "\u4E7E", label: "\u5750\u897F\u5317\u671D\u4E1C\u5357", from: 292.5, to: 337.5 }
    ];
    var YOUNIAN = {
      kan: {
        "\u5317": "\u4F0F\u4F4D",
        "\u4E1C\u5317": "\u4E94\u9B3C",
        "\u4E1C": "\u5929\u533B",
        "\u4E1C\u5357": "\u751F\u6C14",
        "\u5357": "\u5EF6\u5E74",
        "\u897F\u5357": "\u7EDD\u547D",
        "\u897F": "\u7978\u5BB3",
        "\u897F\u5317": "\u516D\u715E"
      },
      gen: {
        "\u5317": "\u4E94\u9B3C",
        "\u4E1C\u5317": "\u4F0F\u4F4D",
        "\u4E1C": "\u516D\u715E",
        "\u4E1C\u5357": "\u7EDD\u547D",
        "\u5357": "\u7978\u5BB3",
        "\u897F\u5357": "\u751F\u6C14",
        "\u897F": "\u5EF6\u5E74",
        "\u897F\u5317": "\u5929\u533B"
      },
      zhen: {
        "\u5317": "\u5929\u533B",
        "\u4E1C\u5317": "\u516D\u715E",
        "\u4E1C": "\u4F0F\u4F4D",
        "\u4E1C\u5357": "\u5EF6\u5E74",
        "\u5357": "\u751F\u6C14",
        "\u897F\u5357": "\u7978\u5BB3",
        "\u897F": "\u7EDD\u547D",
        "\u897F\u5317": "\u4E94\u9B3C"
      },
      zhen2: {
        "\u5317": "\u751F\u6C14",
        "\u4E1C\u5317": "\u7EDD\u547D",
        "\u4E1C": "\u5EF6\u5E74",
        "\u4E1C\u5357": "\u4F0F\u4F4D",
        "\u5357": "\u5929\u533B",
        "\u897F\u5357": "\u4E94\u9B3C",
        "\u897F": "\u516D\u715E",
        "\u897F\u5317": "\u7978\u5BB3"
      },
      li: {
        "\u5317": "\u5EF6\u5E74",
        "\u4E1C\u5317": "\u7978\u5BB3",
        "\u4E1C": "\u751F\u6C14",
        "\u4E1C\u5357": "\u5929\u533B",
        "\u5357": "\u4F0F\u4F4D",
        "\u897F\u5357": "\u516D\u715E",
        "\u897F": "\u4E94\u9B3C",
        "\u897F\u5317": "\u7EDD\u547D"
      },
      kun: {
        "\u5317": "\u7EDD\u547D",
        "\u4E1C\u5317": "\u751F\u6C14",
        "\u4E1C": "\u7978\u5BB3",
        "\u4E1C\u5357": "\u4E94\u9B3C",
        "\u5357": "\u516D\u715E",
        "\u897F\u5357": "\u4F0F\u4F4D",
        "\u897F": "\u5929\u533B",
        "\u897F\u5317": "\u5EF6\u5E74"
      },
      dui: {
        "\u5317": "\u7978\u5BB3",
        "\u4E1C\u5317": "\u5EF6\u5E74",
        "\u4E1C": "\u7EDD\u547D",
        "\u4E1C\u5357": "\u516D\u715E",
        "\u5357": "\u4E94\u9B3C",
        "\u897F\u5357": "\u5929\u533B",
        "\u897F": "\u4F0F\u4F4D",
        "\u897F\u5317": "\u751F\u6C14"
      },
      qian: {
        "\u5317": "\u516D\u715E",
        "\u4E1C\u5317": "\u5929\u533B",
        "\u4E1C": "\u4E94\u9B3C",
        "\u4E1C\u5357": "\u7978\u5BB3",
        "\u5357": "\u7EDD\u547D",
        "\u897F\u5357": "\u5EF6\u5E74",
        "\u897F": "\u751F\u6C14",
        "\u897F\u5317": "\u4F0F\u4F4D"
      }
    };
    var STAR_NOTE = {
      "\u4F0F\u4F4D": "\u4E0E\u5B85\u540C\u6C14\uFF0C\u4E3B\u5E73\u7A33\uFF0C\u9002\u5408\u4F5C\u4E3A\u65E5\u5E38\u6D3B\u52A8\u6216\u9759\u5904\u7684\u533A\u57DF\u3002",
      "\u751F\u6C14": "\u6728\u6C14\u5916\u53D1\uFF0C\u4E3B\u751F\u53D1\uFF0C\u9002\u5408\u9700\u8981\u6D3B\u529B\u548C\u542F\u7528\u7684\u4F4D\u7F6E\u3002",
      "\u5929\u533B": "\u4E3B\u8C03\u517B\u4E0E\u4FEE\u590D\uFF0C\u9002\u5408\u4F11\u606F\u3001\u9759\u517B\u7684\u533A\u57DF\u3002",
      "\u5EF6\u5E74": "\u4E3B\u548C\u5408\uFF0C\u9002\u5408\u591A\u4EBA\u5171\u5904\u7684\u533A\u57DF\u3002",
      "\u516D\u715E": "\u6C14\u504F\u6EDE\uFF0C\u9002\u5408\u505A\u50A8\u85CF\u6216\u8FC7\u6E21\u7A7A\u95F4\u3002",
      "\u4E94\u9B3C": "\u6C14\u504F\u6025\uFF0C\u4F20\u7EDF\u4E0A\u4E0D\u5B9C\u4E45\u5750\uFF0C\u5B9C\u505A\u77ED\u65F6\u6D3B\u52A8\u7A7A\u95F4\u3002",
      "\u7EDD\u547D": "\u4E0E\u5B85\u76F8\u6096\uFF0C\u9002\u5408\u5B8C\u5168\u529F\u80FD\u7684\u533A\u57DF\uFF0C\u5982\u536B\u6D74\u3001\u50A8\u85CF\u3002",
      "\u7978\u5BB3": "\u6C14\u504F\u6563\uFF0C\u9002\u5408\u901A\u98CE\u6216\u8FC7\u9053\u3002"
    };
    function guaOfDegree(degree) {
      var d = Number(degree);
      if (!isFinite(d)) return null;
      d = (d % 360 + 360) % 360;
      for (var i = 0; i < SIT_DIRECTIONS.length; i += 1) {
        var s = SIT_DIRECTIONS[i];
        if (s.from < s.to) {
          if (d >= s.from && d < s.to) return s;
        } else {
          if (d >= s.from || d < s.to) return s;
        }
      }
      return null;
    }
    function guaOfName(name) {
      var n = String(name || "").trim();
      for (var i = 0; i < SIT_DIRECTIONS.length; i += 1) {
        if (SIT_DIRECTIONS[i].name === n) return SIT_DIRECTIONS[i];
      }
      return null;
    }
    function lifeGua(year, gender) {
      var y = Math.floor(Number(year));
      if (!isFinite(y) || y < 1900 || y > 2100) return null;
      var tail = y % 100;
      var raw;
      if (gender === "female") {
        raw = (tail - 4) % 9;
        if (raw <= 0) raw += 9;
      } else {
        raw = (100 - tail) % 9;
        if (raw === 0) raw = 9;
      }
      var MAP = {
        1: { key: "kan", name: "\u574E", trine: "\u4E1C\u56DB" },
        2: { key: "kun", name: "\u5764", trine: "\u897F\u56DB" },
        3: { key: "zhen", name: "\u9707", trine: "\u4E1C\u56DB" },
        4: { key: "zhen2", name: "\u5DFD", trine: "\u4E1C\u56DB" },
        5: gender === "female" ? { key: "gen", name: "\u826E", trine: "\u897F\u56DB" } : { key: "kun", name: "\u5764", trine: "\u897F\u56DB" },
        6: { key: "qian", name: "\u4E7E", trine: "\u897F\u56DB" },
        7: { key: "dui", name: "\u5151", trine: "\u897F\u56DB" },
        8: { key: "gen", name: "\u826E", trine: "\u897F\u56DB" },
        9: { key: "li", name: "\u79BB", trine: "\u4E1C\u56DB" }
      };
      var m = MAP[raw];
      if (!m) return null;
      return {
        num: raw,
        key: m.key,
        name: m.name,
        trine: m.trine,
        note: raw === 5 ? "\u4F59\u6570\u843D\u4E2D\u5BAB\uFF0C\u4F20\u7EDF\u4E0A\u7537\u5BC4\u5764\u3001\u5973\u5BC4\u826E" : ""
      };
    }
    function buildHomeReading(input) {
      var source = input || {};
      var sit = source.sitName ? guaOfName(source.sitName) : guaOfDegree(source.degree);
      if (!sit) return null;
      var g = GUA[sit.key];
      var sections = [];
      sections.push({
        title: "\u5750" + sit.name + " \xB7 " + sit.label,
        body: "\u4EE5\u5750\u5C71\u5B9A\u5B85\uFF0C\u5C5E" + g.trine + "\u5B85\u3002\u5BA2\u5385\u4E0E\u4E3B\u8981\u6D3B\u52A8\u533A\u57DF\u671D\u5411" + g.direction + "\u4E00\u4FA7\u3002",
        evidence: "\u516B\u5B85\u4EE5\u5750\u5C71\u4E3A\u51C6\uFF0C\u5750\u5411\u4E0E\u671D\u5411\u76F8\u5DEE 180 \u5EA6"
      });
      var table = YOUNIAN[sit.key];
      if (table) {
        var cells = Object.keys(table).map(function(dir) {
          return { direction: dir, star: table[dir], note: STAR_NOTE[table[dir]] || "" };
        });
        var ORDER = ["\u751F\u6C14", "\u5929\u533B", "\u5EF6\u5E74", "\u4F0F\u4F4D", "\u516D\u715E", "\u4E94\u9B3C", "\u7978\u5BB3", "\u7EDD\u547D"];
        cells.sort(function(a, b) {
          return ORDER.indexOf(a.star) - ORDER.indexOf(b.star);
        });
        sections.push({
          title: "\u4E5D\u661F\u65B9\u4F4D\u5BF9\u7167",
          body: "\u4F20\u7EDF\u516B\u5B85\u628A\u4F4F\u5B85\u5206\u4E3A\u516B\u4E2A\u65B9\u4F4D\uFF0C\u5404\u914D\u4E00\u4E2A\u661F\u540D\uFF0C\u7528\u6765\u5BF9\u5E94\u4E0D\u540C\u7684\u4F7F\u7528\u529F\u80FD\u3002",
          evidence: "",
          cells
        });
      }
      if (source.birthYear) {
        var life = lifeGua(source.birthYear, source.gender);
        if (life) {
          var same = life.trine === g.trine;
          sections.push({
            title: "\u547D\u5366\u5BF9\u7167\uFF1A" + life.name + "\u5366 \xB7 " + life.trine + "\u547D",
            body: "\u4F60\u7684\u547D\u5366\u5C5E" + life.trine + "\uFF0C\u8FD9\u5957\u623F\u5B50\u5C5E" + g.trine + "\u5B85\u3002" + (same ? "\u4E24\u8005\u540C\u5C5E\u4E00\u7CFB\uFF0C\u4F20\u7EDF\u4E0A\u89C6\u4E3A\u76F8\u5408\uFF0C\u5C45\u4F4F\u7684\u9002\u914D\u5EA6\u8F83\u9AD8\u3002" : "\u4E24\u8005\u5206\u5C5E\u4E0D\u540C\u7CFB\uFF0C\u4F20\u7EDF\u4E0A\u79F0\u4E3A\u300C\u4E1C\u897F\u6DF7\u5B85\u300D\uFF0C\u5B9E\u8DF5\u4E2D\u66F4\u591A\u9760\u623F\u95F4\u529F\u80FD\u5206\u914D\u6765\u8C03\u8282\uFF0C\u5E76\u4E0D\u4EE3\u8868\u4E0D\u80FD\u4F4F\u3002") + (life.note ? "\uFF08" + life.note + "\uFF09" : ""),
            evidence: source.birthYear + " \u5E74\u751F \xB7 \u547D\u5366" + life.name
          });
        }
      }
      return {
        sitKey: sit.key,
        sitName: sit.name,
        sitLabel: sit.label,
        trine: g.trine,
        direction: g.direction,
        sections
      };
    }
    function buildVisionPrompt(input) {
      var opt = input || {};
      var sit = opt.sitName ? String(opt.sitName) : "";
      var lines = [
        "\u4F60\u662F\u9633\u5B85\u89E3\u8BFB\u5E08\u5085\uFF0C\u8BC6\u522B\u8FD9\u5F20\u623F\u5C4B\u6237\u578B\u56FE\u3002"
      ];
      if (sit) {
        lines.push("\u672C\u5B85\u5750" + sit + "\u5411" + oppositeOf(sit) + "\u3002");
      }
      lines.push(
        "\u91CD\u70B9\u89E3\u8BFB\u683C\u5C40\u3001\u91C7\u5149\u901A\u98CE\u3001\u52A8\u7EBF\u3001\u5C45\u4F4F\u8212\u9002\u5EA6\u56DB\u4E2A\u65B9\u9762\uFF1B\u7ED3\u5408\u516B\u5B85\u7684\u5750\u5411\u5173\u7CFB\uFF0C\u8BF4\u660E\u5404\u533A\u57DF\u9002\u5408\u627F\u62C5\u7684\u529F\u80FD\u3002",
        "\u6BCF\u9879\u4E0D\u8D85\u8FC7\u4E09\u53E5\u8BDD\uFF0C\u4E0D\u8981\u5C55\u5F00\u957F\u7BC7\u8BBA\u8FF0\u3002",
        "\u8BED\u8A00\u81EA\u7136\uFF0C\u4E0D\u8981\u6781\u7AEF\u51F6\u65AD\u3002\u4E0D\u8981\u51FA\u73B0\u591A\u4F59\u7B26\u53F7\uFF0C\u5206\u70B9\u56DE\u7B54\uFF0C\u683C\u5F0F\u6574\u9F50\u7EDF\u4E00\u3002",
        "",
        "\u5982\u679C\u7167\u7247\u4E0D\u662F\u6237\u578B\u56FE\u6216\u623F\u5C4B\uFF0C\u6216\u683C\u5C40\u5B8C\u5168\u65E0\u6CD5\u8FA8\u8BA4\uFF0C\u8BF7\u53EA\u56DE\u4E00\u53E5\u8BDD\u8BF4\u660E\u65E0\u6CD5\u8FA8\u8BA4\uFF0C\u4E0D\u8981\u7F16\u9020\u3002"
      );
      return lines.join("\n");
    }
    var OPPOSITE = {
      "\u574E": "\u79BB",
      "\u79BB": "\u574E",
      "\u9707": "\u5151",
      "\u5151": "\u9707",
      "\u826E": "\u5764",
      "\u5764": "\u826E",
      "\u5DFD": "\u4E7E",
      "\u4E7E": "\u5DFD"
    };
    function oppositeOf(sitName) {
      return OPPOSITE[String(sitName || "").trim()] || "";
    }
    module.exports = {
      GUA,
      SIT_DIRECTIONS,
      YOUNIAN,
      STAR_NOTE,
      guaOfDegree,
      guaOfName,
      lifeGua,
      buildHomeReading,
      buildVisionPrompt
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/face/index.js
var require_face = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/face/index.js"(exports, module) {
    var palm = require_palm();
    var home = require_home();
    function readPalm(input) {
      var source = input || {};
      var reading = palm.buildPalmReading(source);
      if (!reading) return null;
      return {
        kind: "palm",
        typeName: reading.typeName,
        sections: reading.sections,
        aiText: source.aiText || "",
        prompt: palm.buildVisionPrompt(source.hand || "")
      };
    }
    function readHome(input) {
      var source = input || {};
      var reading = home.buildHomeReading(source);
      if (!reading) return null;
      return {
        kind: "home",
        sitName: reading.sitName,
        sitLabel: reading.sitLabel,
        trine: reading.trine,
        sections: reading.sections,
        aiText: source.aiText || "",
        prompt: home.buildVisionPrompt()
      };
    }
    module.exports = {
      readPalm,
      readHome,
      palm,
      home,
      PALM_TYPES: palm.PALM_TYPES,
      SIT_DIRECTIONS: home.SIT_DIRECTIONS,
      lifeGua: home.lifeGua,
      guaOfDegree: home.guaOfDegree
    };
  }
});

// ../san-shang-lab/packages/fortune/lib/fortune/ai-brief.js
var require_ai_brief = __commonJS({
  "../san-shang-lab/packages/fortune/lib/fortune/ai-brief.js"(exports, module) {
    var meta = require_meta();
    var baziWuxing = require_wuxing();
    var SEGMENT_MAX = 180;
    var BRIEF_MAX = 1100;
    function str(value) {
      if (value === null || value === void 0) return "";
      return String(value).replace(/\s+/g, " ").trim();
    }
    function cut(text, max) {
      const t = String(text || "");
      const limit = max || SEGMENT_MAX;
      if (t.length <= limit) return t;
      return t.slice(0, limit - 1) + "\u2026";
    }
    function add(lines, label, value) {
      const text = cut(str(value));
      if (!text) return;
      lines.push((label ? label + "\uFF1A" : "") + text);
    }
    function genericCollect(obj, lines, depth) {
      if (!obj || depth > 3) return;
      if (Array.isArray(obj)) {
        obj.slice(0, 8).forEach(function(item) {
          genericCollect(item, lines, depth + 1);
        });
        return;
      }
      if (typeof obj !== "object") return;
      const readable = [
        "title",
        "name",
        "fullName",
        "summary",
        "headline",
        "body",
        "read",
        "reading",
        "text",
        "note",
        "evidence",
        "advice",
        "label",
        "level",
        "trait",
        "god"
      ];
      readable.forEach(function(key) {
        if (typeof obj[key] === "string" && str(obj[key])) {
          add(lines, "", obj[key]);
        }
      });
      ["items", "sections", "detail", "blocks"].forEach(function(key) {
        if (obj[key]) genericCollect(obj[key], lines, depth + 1);
      });
    }
    function buildBazi(result, lines) {
      const p = result.pillars || {};
      const names = ["year", "month", "day", "hour"].map(function(k) {
        return p[k] && p[k].name;
      }).filter(Boolean);
      if (names.length) add(lines, "\u56DB\u67F1", names.join(" / "));
      if (p.day && p.day.gan) add(lines, "\u65E5\u4E3B", p.day.gan);
      try {
        const w = baziWuxing.computeWuxing(result);
        if (w && w.percents) {
          const labels = { metal: "\u91D1", wood: "\u6728", water: "\u6C34", fire: "\u706B", earth: "\u571F" };
          const parts = ["metal", "wood", "water", "fire", "earth"].map(function(key) {
            return labels[key] + (w.percents[key] || 0) + "%";
          });
          add(lines, "\u4E94\u884C\u5360\u6BD4", parts.join(" "));
          if (w.strongest) add(lines, "\u4E94\u884C\u6700\u9AD8", labels[w.strongest] + "\uFF08" + (w.percents[w.strongest] || 0) + "%\uFF09");
          if (w.weakest) add(lines, "\u4E94\u884C\u6700\u4F4E", labels[w.weakest] + "\uFF08" + (w.percents[w.weakest] || 0) + "%\uFF09");
          if (w.dayMaster && w.dayMaster.name) add(lines, "\u65E5\u4E3B\u4E94\u884C", w.dayMaster.name);
          add(lines, "\u8BF4\u660E", "\u4E94\u884C\u5360\u6BD4\u53EA\u662F\u5929\u5E72\u5730\u652F\u7684\u52A0\u6743\u6570\u91CF\u5206\u5E03\uFF0C\u4E0D\u662F\u65FA\u8870\u3001\u559C\u7528\u795E\u6216\u8C03\u5019\u7ED3\u8BBA\u3002");
        }
      } catch (e) {
      }
      if (result.solarTime) {
        add(lines, "\u771F\u592A\u9633\u65F6", result.solarTime.correctedHour + ":" + (result.solarTime.correctedMinute || 0));
      }
    }
    function buildDayun(result, lines) {
      if (result.startAge) {
        add(lines, "\u8D77\u8FD0", result.startAge + " \u5C81 \xB7 " + (result.forward ? "\u987A\u6392" : "\u9006\u6392") + (result.startTerm ? " \xB7 \u8D77\u8FD0\u8282 " + result.startTerm : ""));
      }
      const luck = Array.isArray(result.luck) ? result.luck : [];
      if (luck.length) {
        add(lines, "\u5927\u8FD0\u6B65\u9AA4", luck.map(function(x) {
          return (x.name || "") + "\uFF08" + x.startYear + "-" + x.endYear + "\uFF09";
        }).join("\uFF0C"));
      }
      if (result.current) add(lines, "\u5F53\u524D\u5927\u8FD0", (result.current.name || "") + "\uFF08" + result.current.startYear + "-" + result.current.endYear + "\uFF09");
    }
    function buildName(result, lines) {
      add(lines, "\u59D3\u540D", result.fullName);
      const strokes = Array.isArray(result.strokeList) ? result.strokeList : [];
      if (strokes.length) {
        add(lines, "\u5EB7\u7199\u7B14\u753B", strokes.map(function(x) {
          return x.char + x.strokes + "\u753B";
        }).join(" "));
      }
      const grids = Array.isArray(result.gridList) ? result.gridList : [];
      if (grids.length) {
        add(lines, "\u4E94\u683C", grids.map(function(x) {
          return (x.label || "") + x.value + "\uFF08" + (x.role || "") + "\uFF09";
        }).join("\uFF0C"));
      }
      if (result.sancai) {
        add(lines, "\u4E09\u624D", (result.sancai.label || "") + "\uFF1A" + (result.sancai.note || ""));
      }
    }
    function buildHexagramLike(result, lines) {
      const benName = result.ben ? result.ben.fullName || result.ben.name : "";
      const bianName = result.bian ? result.bian.fullName || result.bian.name : "";
      const huName = result.hu ? result.hu.fullName || result.hu.name : "";
      if (benName) add(lines, "\u672C\u5366", benName + (result.ben.reading ? "\uFF1A" + result.ben.reading : ""));
      if (bianName) add(lines, "\u53D8\u5366", bianName + (result.bian.reading ? "\uFF1A" + result.bian.reading : ""));
      if (huName) add(lines, "\u4E92\u5366", huName);
      if (result.dongYao && result.dongYao.length) add(lines, "\u52A8\u723B", result.dongYao.join("\u3001"));
      if (result.moving) add(lines, "\u52A8\u723B", "\u7B2C " + result.moving + " \u723B");
      if (result.relationName) add(lines, "\u4F53\u7528\u5173\u7CFB", result.relationName);
      if (result.body && result.body.name) add(lines, "\u4F53\u5366", result.body.name + (result.body.elementName || ""));
      if (result.use && result.use.name) add(lines, "\u7528\u5366", result.use.name + (result.use.elementName || ""));
      if (result.readingGuide) {
        add(lines, "\u89E3\u8BFB\u6807\u9898", result.readingGuide.title);
        add(lines, "\u89E3\u8BFB\u6B63\u6587", result.readingGuide.body);
        add(lines, "\u89E3\u8BFB\u4F9D\u636E", result.readingGuide.evidence);
      }
      if (Array.isArray(result.sections)) {
        result.sections.slice(0, 4).forEach(function(sec) {
          add(lines, sec.title || "\u89E3\u8BFB", sec.body);
        });
      }
      if (Array.isArray(result.symbols)) {
        add(lines, "\u8C61\u4E49", result.symbols.map(function(x) {
          return x.label + "\uFF1A" + x.value;
        }).join("\uFF1B"));
      }
    }
    function buildDatePick(result, lines) {
      add(lines, "\u4E8B\u9879", result.subjectName);
      if (result.start && result.end) add(lines, "\u67E5\u8BE2\u8303\u56F4", result.start + " \u81F3 " + result.end + "\uFF08\u5171 " + (result.totalDays || "") + " \u5929\uFF09");
      const preferred = Array.isArray(result.preferred) ? result.preferred : [];
      if (preferred.length) {
        add(lines, "\u63A8\u8350\u65E5\u671F", preferred.map(function(x) {
          return x.date + "\uFF08" + (x.jianchu || "") + "\u65E5\uFF09";
        }).join("\uFF0C"));
      } else {
        add(lines, "\u63A8\u8350\u65E5\u671F", "\u8303\u56F4\u5185\u6CA1\u6709\u660E\u663E\u504F\u5B9C\u7684\u65E5\u671F");
      }
      if (Array.isArray(result.items) && result.items.length) {
        add(lines, "\u9010\u65E5\u6982\u89C8", result.items.slice(0, 10).map(function(x) {
          return x.date + " " + (x.tag || "") + " " + (x.jianchu || "");
        }).join("\uFF1B"));
      }
    }
    function buildTarot(cards, lines) {
      if (!Array.isArray(cards)) return;
      cards.forEach(function(card) {
        add(lines, card.position || "\u724C\u9762", (card.name || "") + "\uFF08" + (card.reversed ? "\u9006\u4F4D" : "\u6B63\u4F4D") + "\uFF09" + (card.keywordsText ? " \u5173\u952E\u8BCD\uFF1A" + card.keywordsText : "") + (card.text ? " \u724C\u4E49\uFF1A" + card.text : ""));
      });
    }
    function buildZiwei(result, lines) {
      if (result.lunar) add(lines, "\u519C\u5386", result.lunar.month + " \u6708 " + result.lunar.day + " \u65E5");
      add(lines, "\u4E94\u884C\u5C40", result.bureau);
      if (result.lifePalace) add(lines, "\u547D\u5BAB", result.lifePalace.gan + result.lifePalace.zhi);
      if (result.bodyPalace) add(lines, "\u8EAB\u5BAB", result.bodyPalace.zhi);
      if (result.bodyPalace && result.bodyPalace.name) add(lines, "\u8EAB\u5BAB\u6240\u5728", result.bodyPalace.name);
      const palaces = Array.isArray(result.palaces) ? result.palaces : [];
      if (palaces.length) {
        const chosen = palaces.filter(function(p) {
          return p.isLife || p.isBody || p.stars && p.stars.length;
        }).slice(0, 6);
        chosen.forEach(function(p) {
          add(lines, p.name || "\u5BAB\u4F4D", p.stars && p.stars.length ? p.stars.join("\u3001") : "\u7A7A\u5BAB");
        });
      }
    }
    function buildNatal(result, lines) {
      if (result.sun) add(lines, "\u592A\u9633", result.sun.name + " " + result.sun.degree + "\xB0");
      if (result.moon) add(lines, "\u6708\u4EAE", result.moon.name + " " + result.moon.degree + "\xB0");
      if (result.ascendant) add(lines, "\u4E0A\u5347", result.ascendant.name + " " + result.ascendant.degree + "\xB0");
      if (result.elements && result.elements.percents) {
        const labels = { fire: "\u706B", earth: "\u571F", air: "\u98CE", water: "\u6C34" };
        const parts = ["fire", "earth", "air", "water"].map(function(key) {
          return labels[key] + (result.elements.percents[key] || 0) + "%";
        });
        add(lines, "\u5143\u7D20\u5206\u5E03", parts.join(" "));
      }
      if (Array.isArray(result.houses) && result.houses.length) {
        add(lines, "\u5341\u4E8C\u5BAB", result.houses.slice(0, 12).map(function(h) {
          return h.name;
        }).join("\u3001"));
      }
      add(lines, "\u8BF4\u660E", result.note);
    }
    function buildZodiac(result, lines) {
      const sign = result.sign || result;
      add(lines, "\u661F\u5EA7", sign.name);
      if (Array.isArray(sign.traits)) add(lines, "\u7279\u8D28", sign.traits.join("\u3001"));
      if (sign.summary) add(lines, "\u8BF4\u660E", sign.summary);
    }
    function buildPlay(itemId, result, lines) {
      if (itemId === "dream") {
        add(lines, "\u68A6\u5883\u60C5\u7EEA", result.emotionText);
        if (Array.isArray(result.items)) {
          result.items.forEach(function(sec) {
            add(lines, sec.title || "\u68A6\u5883", sec.body + (sec.psyc ? "\uFF08\u5FC3\u7406\u53C2\u8003\uFF1A" + sec.psyc + "\uFF09" : "") + (sec.hint ? " \u63D0\u793A\uFF1A" + sec.hint : ""));
          });
        }
        return;
      }
      if (itemId === "glyph") {
        add(lines, "\u6D4B\u5B57", result.char);
        if (result.radicalName) add(lines, "\u90E8\u9996", result.radicalName + "\u90E8");
        if (result.elementName) add(lines, "\u4E94\u884C", result.elementName);
        if (Array.isArray(result.items)) {
          result.items.forEach(function(sec) {
            add(lines, sec.title || "\u5B57\u4E49", sec.body + (sec.evidence ? "\uFF08\u4F9D\u636E\uFF1A" + sec.evidence + "\uFF09" : ""));
          });
        }
        return;
      }
      if (itemId === "lot") {
        add(lines, "\u7B7E\u53F7", "\u7B2C " + result.no + " \u7B7E");
        add(lines, "\u7B7E\u4F4D", result.level);
        add(lines, "\u7B7E\u9898", result.title);
        add(lines, "\u7B7E\u8BD7", result.poem);
        add(lines, "\u7B7E\u89E3", result.read);
        return;
      }
      add(lines, "\u603B\u4F53", result.summary);
      if (Array.isArray(result.detail)) {
        result.detail.forEach(function(x) {
          add(lines, "\u7B2C " + x.index + " \u63B7", x.name + "\uFF1A" + x.read);
        });
      }
    }
    function buildTheme(result, lines) {
      if (result.compat) {
        add(lines, result.compat.title || "\u5408\u76D8", result.compat.body);
        if (result.compat.evidence) add(lines, "\u4F9D\u636E", result.compat.evidence);
        if (Array.isArray(result.compat.detail)) add(lines, "\u7EC6\u8282", result.compat.detail.slice(0, 4).join("\uFF1B"));
      }
      if (Array.isArray(result.items)) {
        result.items.forEach(function(sec) {
          add(lines, sec.title || "\u89E3\u8BFB", sec.body + (sec.evidence ? "\uFF08\u4F9D\u636E\uFF1A" + sec.evidence + "\uFF09" : ""));
          if (Array.isArray(sec.detail) && sec.detail.length) add(lines, "\u7EC6\u8282", sec.detail.slice(0, 4).join("\uFF1B"));
        });
      }
      add(lines, "\u5C0F\u7ED3", result.summary);
    }
    function buildFarm(itemId, result, lines) {
      add(lines, "\u8282\u6C14", result.termName);
      if (result.hou) add(lines, "\u7269\u5019", result.hou);
      if (result.seasonName) add(lines, "\u5B63\u8282\u5730\u533A", result.seasonName + " \xB7 " + (result.regionName || ""));
      if (result.crops) add(lines, "\u5F53\u5B63\u4F5C\u7269", result.crops);
      if (result.harvest) add(lines, "\u6536\u6210\u53C2\u8003", result.harvest);
      if (result.farm) add(lines, "\u519C\u4E8B\u5EFA\u8BAE", result.farm);
      if (result.note) add(lines, "\u8BF4\u660E", result.note);
      if (itemId === "harvest" && result.startDate) {
        add(lines, "\u8D77\u4E8E", result.startDate.month + " \u6708 " + result.startDate.day + " \u65E5");
      }
    }
    function buildXiaoliuren(result, lines) {
      add(lines, "\u843D\u5BAB", result.god);
      if (result.detail) {
        add(lines, "\u7279\u5F81", result.detail.trait);
        add(lines, "\u4E94\u884C\u65B9\u4F4D", (result.detail.element || "") + " \xB7 " + (result.detail.direction || "") + (result.detail.color ? " \xB7 \u8272" + result.detail.color : ""));
      }
      add(lines, "\u638C\u8BC0", result.read);
      if (result.input) {
        add(lines, "\u8D77\u8BFE", "\u519C\u5386" + result.input.lunarMonth + "\u6708" + result.input.lunarDay + "\u65E5 \xB7 \u7B2C" + result.input.hourBranch + "\u4F4D\u65F6\u8FB0");
      }
    }
    function buildComprehensive(result, lines) {
      add(lines, "\u6838\u5FC3\u7ED3\u8BBA", result.headline);
      add(lines, "\u603B\u8FF0", result.summary);
      if (result.identity) {
        add(lines, "\u672C\u547D\u4FE1\u606F", (result.identity.yinYang || "") + (result.identity.elementName || "") + " \xB7 \u65E5\u4E3B " + (result.identity.gan || "") + " \xB7 \u6700\u65FA " + (result.identity.strongestName || ""));
        add(lines, "\u8EAB\u4EFD\u6982\u62EC", result.identity.identity);
      }
      if (Array.isArray(result.facts)) {
        add(lines, "\u5173\u952E\u4E8B\u5B9E", result.facts.slice(0, 6).map(function(x) {
          return x.label + "\uFF1A" + x.value;
        }).join("\uFF1B"));
      }
      if (result.gap) {
        add(lines, "\u843D\u5DEE", (result.gap.label || "") + " " + (result.gap.type || "") + "\uFF1A" + (result.gap.description || ""));
        if (result.gap.advice) add(lines, "\u843D\u5DEE\u5EFA\u8BAE", result.gap.advice);
      }
      if (result.stage) {
        add(lines, "\u5F53\u524D\u9636\u6BB5", (result.stage.stageLabel || "") + "\uFF1A" + (result.stage.body || ""));
      }
      if (Array.isArray(result.actions)) add(lines, "\u53EF\u6267\u884C\u5EFA\u8BAE", result.actions.slice(0, 4).join("\uFF1B"));
      if (result.industry && Array.isArray(result.industry.hints)) {
        add(lines, "\u65B9\u5411\u53C2\u8003", result.industry.hints.slice(0, 3).map(function(x) {
          return (x.direction || "") + "\uFF08" + (x.reason || "") + "\uFF09";
        }).join("\uFF1B"));
      }
      if (result.wuxingReading && Array.isArray(result.wuxingReading.sections)) {
        add(lines, "\u4E94\u884C\u8BE6\u8FF0", result.wuxingReading.sections.slice(0, 2).map(function(s) {
          return s.body;
        }).join(" "));
      }
      if (result.shishenReading && Array.isArray(result.shishenReading.sections)) {
        add(lines, "\u5341\u795E\u7ED3\u6784", result.shishenReading.sections.slice(0, 2).map(function(s) {
          return s.body;
        }).join(" "));
      }
      if (result.boundary) add(lines, "\u8FB9\u754C\u8BF4\u660E", result.boundary);
    }
    function build(itemId, result) {
      if (!result) return "";
      const lines = [];
      if (itemId === "tarot") {
        buildTarot(result, lines);
      } else if (itemId === "bazi") {
        buildBazi(result, lines);
      } else if (itemId === "dayun") {
        buildDayun(result, lines);
      } else if (itemId === "name") {
        buildName(result, lines);
      } else if (itemId === "hexagram") {
        buildHexagramLike(result, lines);
      } else if (itemId === "meihua" || itemId === "matter") {
        if (result.items && !result.ben && result.subjectName) buildDatePick(result, lines);
        else buildHexagramLike(result, lines);
      } else if (itemId === "ziwei") {
        buildZiwei(result, lines);
      } else if (itemId === "natal") {
        buildNatal(result, lines);
      } else if (itemId === "zodiac" || itemId === "shengxiao") {
        buildZodiac(result, lines);
      } else if (itemId === "dream" || itemId === "glyph" || itemId === "lot" || itemId === "jiaobei") {
        buildPlay(itemId, result, lines);
      } else if (itemId === "solar" || itemId === "harvest") {
        buildFarm(itemId, result, lines);
      } else if (itemId === "xiaoliuren") {
        buildXiaoliuren(result, lines);
      } else if (itemId === "comprehensive") {
        buildComprehensive(result, lines);
      } else if (result.compat || Array.isArray(result.items)) {
        buildTheme(result, lines);
      } else {
        genericCollect(result, lines, 0);
      }
      if (!lines.length) genericCollect(result, lines, 0);
      let out = "";
      for (let i = 0; i < lines.length; i += 1) {
        const next = out ? out + "\n" + lines[i] : lines[i];
        if (next.length > BRIEF_MAX) {
          if (!out) out = next.slice(0, BRIEF_MAX - 1) + "\u2026";
          break;
        }
        out = next;
      }
      return out;
    }
    function infoOf(itemId) {
      const special = {
        comprehensive: { name: "\u516B\u5B57\u7EFC\u5408\u8BC4\u4F30", code: "COMPREHENSIVE" },
        shengxiao: { name: "\u751F\u8096\u6D4B\u8FD0", code: "SHENGXIAO" }
      };
      if (special[itemId]) return special[itemId];
      const item = meta.getItem(itemId) || {};
      return { name: item.name || "", code: item.code || "" };
    }
    module.exports = {
      build,
      infoOf
    };
  }
});

// ../san-shang-lab/packages/train/lib/train-core.js
var require_train_core = __commonJS({
  "../san-shang-lab/packages/train/lib/train-core.js"(exports, module) {
    var CORE = {
      iq: {
        think: "\u5148\u786E\u8BA4\u5BF9\u65B9\u8981\u7684\u662F\u7ED3\u8BBA\u8FD8\u662F\u8FC7\u7A0B\uFF0C\u518D\u628A\u95EE\u9898\u62C6\u6210\u4E24\u4E09\u4E2A\u80FD\u5206\u522B\u56DE\u7B54\u7684\u5C0F\u5757\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u80FD\u9A8C\u8BC1\u7684\u4E0B\u4E00\u6B65\u3002",
        cues: [
          { key: "clarify", label: "\u5148\u95EE\u6E05\u8981\u89E3\u51B3\u4EC0\u4E48", weight: 1, patterns: ["\u4F60\u7684\u610F\u601D", "\u662F\u60F3", "\u786E\u8BA4", "\u5177\u4F53\u6307", "\u8981\u89E3\u51B3", "\u76EE\u7684\u662F"], note: "\u5148\u5BF9\u9F50\u76EE\u6807\uFF0C\u514D\u5F97\u7B54\u5F97\u6F02\u4EAE\u5374\u7B54\u504F\u3002" },
          { key: "split", label: "\u62C6\u6210\u53EF\u52A8\u624B\u7684\u5C0F\u5757", weight: 1.5, patterns: ["\u7B2C\u4E00\u6B65", "\u5148\u505A", "\u5206\u6210", "\u62C6", "\u5206\u522B", "\u5217\u4E00\u4E0B", "\u4E24\u5757"], note: "\u62C6\u5F00\u4E4B\u540E\u5BF9\u65B9\u624D\u77E5\u9053\u4ECE\u54EA\u513F\u52A8\u624B\u3002" },
          { key: "verify", label: "\u7ED9\u51FA\u53EF\u9A8C\u8BC1\u7684\u4E0B\u4E00\u6B65", weight: 1, patterns: ["\u8BD5\u4E00\u4E0B", "\u9A8C\u8BC1", "\u770B\u6570\u636E", "\u4E24\u5929", "\u4E0B\u5468", "\u5148\u505A\u4E2A", "\u518D\u5BF9"], note: "\u80FD\u9A8C\u8BC1\u7684\u52A8\u4F5C\uFF0C\u624D\u8BA9\u8BA8\u8BBA\u4E0D\u505C\u5728\u60F3\u6CD5\u3002" }
        ],
        risks: [
          { key: "guess", label: "\u6CA1\u786E\u8BA4\u5C31\u4E0B\u7ED3\u8BBA", patterns: ["\u80AF\u5B9A\u662F", "\u5C31\u662F\u5427", "\u4E0D\u7528\u60F3", "\u5F88\u660E\u663E", "\u4E00\u5B9A\u662F"], note: "\u524D\u63D0\u6CA1\u6838\u5BF9\u7684\u7ED3\u8BBA\uFF0C\u4E00\u8FFD\u95EE\u5C31\u5D29\u3002" },
          { key: "dump", label: "\u4E00\u6B21\u629B\u592A\u591A\u4FE1\u606F", patterns: ["\u8FD8\u6709\u5F88\u591A", "\u53E6\u5916\u8FD8\u6709", "\u987A\u4FBF\u8BF4", "\u4E00\u5927\u5806", "\u53CD\u6B63\u90FD"], note: "\u4FE1\u606F\u5806\u592A\u591A\uFF0C\u5BF9\u65B9\u6293\u4E0D\u4F4F\u91CD\u70B9\u3002" }
        ]
      },
      eq: {
        think: "\u5148\u8BF4\u4E8B\u5B9E\uFF0C\u518D\u8BF4\u8FD9\u4EF6\u4E8B\u5BF9\u4F60\u7684\u5F71\u54CD\uFF0C\u7136\u540E\u7ED9\u4E00\u4E2A\u5177\u4F53\u8BF7\u6C42\u548C\u65F6\u95F4\u70B9\uFF0C\u6700\u540E\u7559\u4E00\u53E5\u8BA9\u5BF9\u65B9\u8BF4\u660E\u56F0\u96BE\u7684\u4F59\u5730\u3002",
        cues: [
          { key: "fact", label: "\u5148\u8BB2\u5BA2\u89C2\u4E8B\u5B9E", weight: 1, patterns: ["\u8FD9\u5468", "\u4E24\u6B21", "\u8FDB\u5EA6", "\u622A\u6B62", "\u8FD8\u5269", "\u521A\u624D", "\u76EE\u524D"], note: "\u7528\u53EF\u6838\u5BF9\u7684\u4E8B\u5B9E\u5F00\u573A\uFF0C\u5BF9\u65B9\u4E0D\u5BB9\u6613\u89C9\u5F97\u88AB\u9488\u5BF9\u3002" },
          { key: "impact", label: "\u7528\u300C\u6211\u300D\u8BB2\u5F71\u54CD", weight: 1, patterns: ["\u6211\u62C5\u5FC3", "\u6211\u89C9\u5F97", "\u6211\u6709\u70B9", "\u4F1A\u5F71\u54CD", "\u6211\u7684\u987E\u8651"], note: "\u628A\u5F71\u54CD\u8BF4\u6210\u81EA\u5DF1\u7684\u611F\u53D7\uFF0C\u800C\u4E0D\u662F\u7ED9\u5BF9\u65B9\u5B9A\u6027\u3002" },
          { key: "request", label: "\u63D0\u51FA\u5177\u4F53\u8BF7\u6C42\u548C\u65F6\u95F4\u70B9", weight: 1.5, patterns: ["\u80FD\u4E0D\u80FD", "\u53EF\u4E0D\u53EF\u4EE5", "\u9EBB\u70E6", "\u4ECA\u665A", "\u660E\u5929", "\u4E4B\u524D", "\u51E0\u70B9"], note: "\u8BF7\u6C42\u8D8A\u5177\u4F53\u8D8A\u5BB9\u6613\u88AB\u6267\u884C\u3002" },
          { key: "exit", label: "\u7ED9\u5BF9\u65B9\u7559\u51FA\u53E3", weight: 1, patterns: ["\u79C1\u4E0B", "\u5355\u72EC", "\u662F\u4E0D\u662F", "\u9047\u5230", "\u56F0\u96BE", "\u4E0D\u65B9\u4FBF"], note: "\u5148\u5047\u8BBE\u5BF9\u65B9\u6709\u96BE\u5904\uFF0C\u5173\u7CFB\u4FDD\u5F97\u4F4F\uFF0C\u4E8B\u4E5F\u63A8\u5F97\u52A8\u3002" }
        ],
        risks: [
          { key: "label", label: "\u8D34\u6807\u7B7E\u3001\u6982\u62EC\u5316\u6307\u8D23", patterns: ["\u4F60\u603B\u662F", "\u4F60\u6839\u672C", "\u4F60\u5C31\u662F", "\u6BCF\u6B21\u90FD", "\u6545\u610F", "\u6446\u70C2"], note: "\u300C\u603B\u662F\u300D\u300C\u6839\u672C\u300D\u4F1A\u628A\u4E00\u6B21\u5177\u4F53\u95EE\u9898\u5347\u7EA7\u6210\u5BF9\u4EBA\u7684\u8BC4\u4EF7\u3002" },
          { key: "threat", label: "\u7528\u5A01\u80C1\u5F53\u7B79\u7801", patterns: ["\u9000\u7EC4", "\u6563\u4F19", "\u7231\u505A\u4E0D\u505A", "\u6211\u81EA\u5DF1\u505A", "\u4E0D\u5E26\u4F60"], note: "\u5A01\u80C1\u80FD\u903C\u51FA\u77ED\u671F\u53CD\u5E94\uFF0C\u4EE3\u4EF7\u662F\u540E\u9762\u6CA1\u6CD5\u5408\u4F5C\u3002" }
        ]
      },
      fq: {
        think: "\u5148\u628A\u94B1\u7684\u6570\u76EE\u548C\u98CE\u9669\u6446\u51FA\u6765\uFF0C\u518D\u8BF4\u81EA\u5DF1\u7684\u5224\u65AD\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u53EF\u6267\u884C\u4E14\u80FD\u627F\u53D7\u7684\u9009\u62E9\uFF0C\u4E0D\u66FF\u522B\u4EBA\u505A\u51B3\u5B9A\u3002",
        cues: [
          { key: "number", label: "\u628A\u6570\u76EE\u7B97\u6E05\u695A", weight: 1.5, patterns: ["\u6BCF\u6708", "\u4E00\u5171", "\u603B\u5171", "\u7B97\u4E0B\u6765", "\u591A\u5C11", "\u6BD4\u4F8B", "\u5269"], note: "\u8C08\u94B1\u5148\u843D\u5230\u5177\u4F53\u6570\u5B57\uFF0C\u60C5\u7EEA\u624D\u9000\u573A\u3002" },
          { key: "risk", label: "\u8BB2\u6E05\u6700\u574F\u60C5\u51B5", weight: 1.5, patterns: ["\u6700\u574F", "\u4E8F", "\u98CE\u9669", "\u4E07\u4E00", "\u62FF\u4E0D\u56DE\u6765", "\u627F\u53D7"], note: "\u5148\u60F3\u6E05\u695A\u6700\u574F\u80FD\u627F\u53D7\u591A\u5C11\uFF0C\u518D\u51B3\u5B9A\u8981\u4E0D\u8981\u4E0A\u3002" },
          { key: "plan", label: "\u7ED9\u51FA\u53EF\u6267\u884C\u7684\u9009\u62E9", weight: 1, patterns: ["\u5148\u5B58", "\u5206\u6210", "\u7559\u51FA", "\u5B9A\u4E2A\u4E0A\u9650", "\u7F13\u4E00\u7F13", "\u8BD5\u7528"], note: "\u7ED9\u51FA\u80FD\u9A6C\u4E0A\u7167\u505A\u7684\u5206\u6CD5\uFF0C\u6BD4\u8BB2\u9053\u7406\u6709\u7528\u3002" }
        ],
        risks: [
          { key: "follow", label: "\u8DDF\u7740\u522B\u4EBA\u7684\u6536\u76CA\u8D70", patterns: ["\u4ED6\u8BF4", "\u5927\u5BB6\u90FD", "\u7A33\u8D5A", "\u80AF\u5B9A\u6DA8", "\u4E0D\u4F1A\u4E8F"], note: "\u522B\u4EBA\u7684\u6536\u76CA\u4E0D\u662F\u4F60\u7684\u4F9D\u636E\uFF0C\u522B\u4EBA\u7684\u98CE\u9669\u4E5F\u4E0D\u4F1A\u66FF\u4F60\u627F\u62C5\u3002" },
          { key: "allin", label: "\u628A\u5168\u90E8\u62BC\u4E0A\u53BB", patterns: ["\u5168\u6295", "\u90FD\u653E\u8FDB\u53BB", "\u501F\u6765", "\u5237\u4FE1\u7528\u5361", "\u8D4C"], note: "\u628A\u4E0D\u80FD\u627F\u53D7\u7684\u989D\u5EA6\u62BC\u4E0A\u53BB\uFF0C\u4E00\u6B21\u5931\u8BEF\u5C31\u7ED3\u675F\u3002" }
        ]
      },
      aq: {
        think: "\u5148\u627F\u8BA4\u8FD9\u4EF6\u4E8B\u786E\u5B9E\u96BE\u53D7\uFF0C\u518D\u628A\u53EF\u63A7\u548C\u4E0D\u53EF\u63A7\u5206\u5F00\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u4ECA\u5929\u5C31\u80FD\u505A\u7684\u5C0F\u52A8\u4F5C\u3002",
        cues: [
          { key: "accept", label: "\u627F\u8BA4\u60C5\u7EEA\u4E0D\u786C\u625B", weight: 1, patterns: ["\u786E\u5B9E\u96BE\u53D7", "\u6709\u70B9\u4F4E\u843D", "\u633A\u6253\u51FB", "\u6211\u63A5\u53D7", "\u4E0D\u7518\u5FC3"], note: "\u5148\u627F\u8BA4\uFF0C\u624D\u4E0D\u4F1A\u88AB\u60C5\u7EEA\u7275\u7740\u8D70\u3002" },
          { key: "split", label: "\u5206\u5F00\u53EF\u63A7\u4E0E\u4E0D\u53EF\u63A7", weight: 1.5, patterns: ["\u80FD\u6539\u7684", "\u63A7\u5236\u4E0D\u4E86", "\u5BA2\u89C2\u539F\u56E0", "\u6211\u8FD9\u90E8\u5206", "\u4E0B\u6B21", "\u4E0D\u662F\u6211\u80FD"], note: "\u628A\u6CE8\u610F\u529B\u653E\u5230\u53EF\u63A7\u90E8\u5206\uFF0C\u884C\u52A8\u624D\u51FA\u5F97\u6765\u3002" },
          { key: "action", label: "\u7ED9\u4ECA\u5929\u80FD\u505A\u7684\u4E00\u4EF6\u4E8B", weight: 1.5, patterns: ["\u4ECA\u5929", "\u4ECA\u665A", "\u660E\u5929\u5148", "\u5148\u505A", "\u8865", "\u95EE\u4E00\u4E0B"], note: "\u4E00\u4E2A\u5177\u4F53\u5C0F\u52A8\u4F5C\uFF0C\u6BD4\u300C\u6211\u8981\u632F\u4F5C\u300D\u6709\u7528\u5F97\u591A\u3002" }
        ],
        risks: [
          { key: "global", label: "\u628A\u4E00\u6B21\u5931\u8D25\u8BF4\u6210\u5168\u90E8", patterns: ["\u6211\u5C31\u662F\u4E0D\u884C", "\u4EC0\u4E48\u90FD\u4E0D\u884C", "\u6C38\u8FDC", "\u4E00\u76F4\u90FD\u662F", "\u6CA1\u6551\u4E86"], note: "\u628A\u5355\u6B21\u7ED3\u679C\u8BF4\u6210\u5BF9\u4EBA\u7684\u5224\u51B3\uFF0C\u4F1A\u76F4\u63A5\u7184\u706B\u3002" },
          { key: "avoid", label: "\u9760\u9003\u907F\u6B62\u75DB", patterns: ["\u4E0D\u60F3\u7BA1", "\u5148\u653E\u7740", "\u7761\u8FC7\u53BB", "\u7B97\u4E86\u4E0D\u7BA1", "\u9003"], note: "\u77ED\u671F\u8212\u670D\uFF0C\u4EE3\u4EF7\u662F\u95EE\u9898\u53D8\u5927\u3002" }
        ]
      },
      hq: {
        think: "\u5148\u770B\u73B0\u5728\u7684\u4F5C\u606F\u548C\u8EAB\u4F53\u4FE1\u53F7\uFF0C\u518D\u5B9A\u4E00\u4E2A\u4ECA\u665A\u5C31\u80FD\u6267\u884C\u7684\u5C0F\u8C03\u6574\uFF0C\u6700\u540E\u7EA6\u5B9A\u600E\u4E48\u89C2\u5BDF\u6548\u679C\u3002",
        cues: [
          { key: "signal", label: "\u8BF4\u6E05\u8EAB\u4F53\u4FE1\u53F7", weight: 1, patterns: ["\u56F0", "\u5934\u75BC", "\u80C3", "\u5FC3\u614C", "\u7761\u4E0D\u7740", "\u7D2F", "\u8D77\u4E0D\u6765"], note: "\u8EAB\u4F53\u4FE1\u53F7\u662F\u6700\u65E9\u7684\u63D0\u9192\uFF0C\u5148\u8BF4\u6E05\u624D\u597D\u8C03\u6574\u3002" },
          { key: "adjust", label: "\u7ED9\u51FA\u5177\u4F53\u7684\u5C0F\u8C03\u6574", weight: 1.5, patterns: ["\u5341\u4E8C\u70B9\u524D", "\u5C11\u559D", "\u8D70\u4E00\u8D70", "\u63D0\u524D", "\u5B9A\u65F6", "\u65E9\u70B9\u7761", "\u534A\u5C0F\u65F6"], note: "\u6539\u52A8\u8D8A\u5C0F\u8D8A\u80FD\u575A\u6301\uFF0C\u4E00\u6B21\u53EA\u6539\u4E00\u4E2A\u3002" },
          { key: "track", label: "\u7EA6\u5B9A\u600E\u4E48\u89C2\u5BDF\u6548\u679C", weight: 1, patterns: ["\u8BB0\u4E00\u4E0B", "\u770B\u4E00\u5468", "\u8BD5\u8BD5\u4E09\u5929", "\u6253\u5361", "\u89C2\u5BDF"], note: "\u6709\u89C2\u5BDF\u70B9\uFF0C\u624D\u77E5\u9053\u6539\u5F97\u5BF9\u4E0D\u5BF9\u3002" }
        ],
        risks: [
          { key: "overdraw", label: "\u9760\u71AC\u548C\u5496\u5561\u786C\u6491", patterns: ["\u518D\u71AC", "\u559D\u5496\u5561\u9876", "\u4E0D\u7761\u4E86", "\u6491\u8FC7\u53BB", "\u5468\u672B\u8865"], note: "\u900F\u652F\u7684\u8D26\u4F1A\u5728\u8003\u8BD5\u6216\u7B54\u8FA9\u90A3\u51E0\u5929\u4E00\u8D77\u8FD8\u3002" },
          { key: "allplan", label: "\u4E00\u6B21\u6539\u592A\u591A", patterns: ["\u6BCF\u5929\u8DD1\u6B65", "\u5168\u90E8\u6539", "\u4ECE\u660E\u5929\u5F00\u59CB\u5168\u90FD", "\u6212\u6389\u6240\u6709"], note: "\u8BA1\u5212\u592A\u6EE1\uFF0C\u7B2C\u4E09\u5929\u5C31\u4F1A\u5168\u90E8\u653E\u5F03\u3002" }
        ]
      },
      de: {
        think: "\u5148\u628A\u4E8B\u5B9E\u548C\u89C4\u5219\u8BF4\u6E05\u695A\uFF0C\u518D\u8BF4\u660E\u81EA\u5DF1\u7684\u7ACB\u573A\uFF0C\u7136\u540E\u7ED9\u4E00\u4E2A\u4E0D\u4F24\u5173\u7CFB\u7684\u5904\u7406\u529E\u6CD5\uFF0C\u5FC5\u8981\u65F6\u7559\u8BC1\u636E\u3002",
        cues: [
          { key: "fact", label: "\u5148\u628A\u4E8B\u5B9E\u6446\u6E05\u695A", weight: 1, patterns: ["\u89C4\u5B9A", "\u5F53\u65F6", "\u8BB0\u5F55", "\u8C01\u505A\u7684", "\u65F6\u95F4", "\u6309\u6D41\u7A0B"], note: "\u4E8B\u5B9E\u6E05\u695A\uFF0C\u7ACB\u573A\u624D\u7AD9\u5F97\u4F4F\u3002" },
          { key: "stand", label: "\u660E\u786E\u81EA\u5DF1\u7684\u7ACB\u573A", weight: 1.5, patterns: ["\u6211\u4E0D\u80FD", "\u8FD9\u4E0D\u5408", "\u6211\u5F97\u6309", "\u539F\u5219", "\u4E0D\u65B9\u4FBF"], note: "\u7ACB\u573A\u542B\u7CCA\uFF0C\u5BF9\u65B9\u5C31\u4F1A\u7EE7\u7EED\u8BD5\u63A2\u3002" },
          { key: "way", label: "\u7ED9\u4E0D\u4F24\u5173\u7CFB\u7684\u5904\u7406\u529E\u6CD5", weight: 1, patterns: ["\u53EF\u4EE5\u8FD9\u6837", "\u6362\u4E2A\u529E\u6CD5", "\u4E00\u8D77\u627E", "\u8D70\u6D41\u7A0B", "\u79C1\u4E0B\u8BF4"], note: "\u7ED9\u4E00\u6761\u66FF\u4EE3\u8DEF\u5F84\uFF0C\u6BD4\u786C\u9876\u66F4\u5BB9\u6613\u88AB\u63A5\u53D7\u3002" }
        ],
        risks: [
          { key: "cover", label: "\u66FF\u4EBA\u906E\u63A9\u6216\u9ED8\u8BB8", patterns: ["\u5C31\u7B97\u4E86\u5427", "\u5E2E\u4ED6\u7792", "\u522B\u8BF4\u51FA\u53BB", "\u5F53\u6CA1\u770B\u89C1"], note: "\u4E00\u6B21\u9ED8\u8BB8\uFF0C\u540E\u9762\u5C31\u53D8\u6210\u4F60\u7684\u8D23\u4EFB\u3002" },
          { key: "attack", label: "\u5F53\u4F17\u628A\u4EBA\u9489\u6B7B", patterns: ["\u5F53\u7740\u5927\u5BB6", "\u8BA9\u6240\u6709\u4EBA\u90FD\u77E5\u9053", "\u63ED\u7A7F", "\u4E3E\u62A5\u4ED6"], note: "\u628A\u4E8B\u5347\u7EA7\u6210\u5BF9\u4EBA\u7684\u5904\u7406\uFF0C\u4EE3\u4EF7\u5F80\u5F80\u8D85\u51FA\u9884\u671F\u3002" }
        ]
      },
      da: {
        think: "\u5148\u628A\u9009\u9879\u548C\u65F6\u95F4\u6210\u672C\u6446\u51FA\u6765\uFF0C\u518D\u8BF4\u81EA\u5DF1\u80FD\u627F\u53D7\u7684\u6700\u574F\u7ED3\u679C\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u660E\u786E\u7684\u51B3\u5B9A\u548C\u65F6\u9650\u3002",
        cues: [
          { key: "option", label: "\u628A\u9009\u9879\u644A\u5F00\u6BD4\u8F83", weight: 1, patterns: ["\u4E24\u4E2A\u9009\u62E9", "\u4E00\u4E2A\u662F", "\u53E6\u4E00\u4E2A", "\u5BF9\u6BD4", "\u54EA\u4E2A\u66F4"], note: "\u9009\u9879\u644A\u5F00\uFF0C\u72B9\u8C6B\u624D\u6709\u843D\u70B9\u3002" },
          { key: "cost", label: "\u8BF4\u6E05\u6700\u574F\u4EE3\u4EF7", weight: 1.5, patterns: ["\u6700\u574F", "\u4EE3\u4EF7", "\u4E07\u4E00\u4E0D\u6210", "\u635F\u5931", "\u80FD\u627F\u53D7"], note: "\u77E5\u9053\u6700\u574F\u80FD\u515C\u4F4F\uFF0C\u624B\u624D\u6562\u4F38\u51FA\u53BB\u3002" },
          { key: "decide", label: "\u7ED9\u51FA\u660E\u786E\u51B3\u5B9A\u4E0E\u65F6\u9650", weight: 1.5, patterns: ["\u6211\u51B3\u5B9A", "\u5C31\u9009", "\u4ECA\u665A\u7ED9\u7B54\u590D", "\u660E\u5929\u4E4B\u524D", "\u5148\u7B54\u5E94"], note: "\u51B3\u5B9A\u5E26\u65F6\u9650\uFF0C\u624D\u7B97\u771F\u7684\u505A\u4E86\u51B3\u5B9A\u3002" }
        ],
        risks: [
          { key: "delay", label: "\u7528\u62D6\u5EF6\u4EE3\u66FF\u51B3\u5B9A", patterns: ["\u518D\u60F3\u60F3", "\u518D\u770B\u770B", "\u8FC7\u51E0\u5929", "\u7B49\u4E00\u7B49", "\u4E0D\u7740\u6025"], note: "\u62D6\u7740\u4E0D\u505A\uFF0C\u672C\u8EAB\u5C31\u662F\u4E00\u79CD\u9009\u62E9\uFF0C\u901A\u5E38\u6700\u5DEE\u3002" },
          { key: "impulse", label: "\u4E0D\u770B\u4EE3\u4EF7\u5C31\u51B2", patterns: ["\u4E0D\u7BA1\u4E86", "\u5148\u7B54\u5E94\u518D\u8BF4", "\u8D4C\u4E00\u628A", "\u76F4\u63A5\u4E0A"], note: "\u6CA1\u7B97\u4EE3\u4EF7\u7684\u679C\u65AD\uFF0C\u662F\u628A\u98CE\u9669\u7559\u7ED9\u4EE5\u540E\u7684\u81EA\u5DF1\u3002" }
        ]
      },
      mq: {
        think: "\u5148\u7ED9\u60C5\u7EEA\u8D77\u4E2A\u540D\u5B57\uFF0C\u518D\u533A\u5206\u4E8B\u5B9E\u548C\u731C\u6D4B\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u80FD\u9A6C\u4E0A\u505A\u7684\u5C0F\u52A8\u4F5C\u6216\u4E00\u4E2A\u53EF\u4EE5\u627E\u7684\u4EBA\u3002",
        cues: [
          { key: "name", label: "\u8BF4\u51FA\u60C5\u7EEA\u7684\u540D\u5B57", weight: 1, patterns: ["\u6211\u6709\u70B9", "\u7126\u8651", "\u59D4\u5C48", "\u70E6\u8E81", "\u7A7A", "\u7D2F", "\u63D0\u4E0D\u8D77"], note: "\u80FD\u547D\u540D\uFF0C\u60C5\u7EEA\u7684\u5F3A\u5EA6\u901A\u5E38\u4F1A\u964D\u4E00\u6863\u3002" },
          { key: "fact", label: "\u533A\u5206\u4E8B\u5B9E\u4E0E\u731C\u6D4B", weight: 1.5, patterns: ["\u4E8B\u5B9E\u662F", "\u6211\u662F\u731C", "\u4E0D\u786E\u5B9A", "\u5176\u5B9E\u6CA1\u6709", "\u53EF\u80FD\u662F\u6211"], note: "\u628A\u731C\u6D4B\u5F53\u4E8B\u5B9E\uFF0C\u662F\u5185\u8017\u7684\u4E3B\u8981\u6765\u6E90\u3002" },
          { key: "move", label: "\u7ED9\u4E00\u4E2A\u53EF\u505A\u7684\u5C0F\u52A8\u4F5C", weight: 1.5, patterns: ["\u5148\u7761", "\u51FA\u53BB\u8D70", "\u5199\u4E0B\u6765", "\u627E\u4EBA\u804A", "\u6D17\u4E2A\u6FA1", "\u5341\u5206\u949F"], note: "\u8EAB\u4F53\u5148\u52A8\u8D77\u6765\uFF0C\u8111\u5B50\u624D\u6709\u7A7A\u95F4\u3002" }
        ],
        risks: [
          { key: "ruminate", label: "\u53CD\u590D\u56DE\u653E\u540C\u4E00\u4EF6\u4E8B", patterns: ["\u4E00\u76F4\u5728\u60F3", "\u53CD\u590D\u60F3", "\u60F3\u4E0D\u901A", "\u8D8A\u60F3\u8D8A", "\u8111\u5B50\u505C\u4E0D\u4E0B"], note: "\u540C\u4E00\u6BB5\u56DE\u653E\u4E0D\u4F1A\u5E26\u6765\u65B0\u4FE1\u606F\uFF0C\u53EA\u4F1A\u52A0\u6DF1\u6D88\u8017\u3002" },
          { key: "hide", label: "\u786C\u6491\u4E0D\u6C42\u52A9", patterns: ["\u4E0D\u60F3\u9EBB\u70E6", "\u81EA\u5DF1\u625B", "\u8BF4\u4E86\u4E5F\u6CA1\u7528", "\u6CA1\u4EBA\u4F1A\u61C2"], note: "\u4E00\u4E2A\u4EBA\u625B\uFF0C\u901A\u5E38\u625B\u4E0D\u5230\u6700\u540E\u3002" }
        ]
      },
      sq: {
        think: "\u5148\u63A5\u4F4F\u5BF9\u65B9\u7684\u8981\u6C42\uFF0C\u518D\u7ED9\u4E24\u4E09\u4E2A\u4E0D\u540C\u65B9\u5411\uFF0C\u7136\u540E\u6311\u4E00\u4E2A\u6700\u5C0F\u53EF\u9A8C\u8BC1\u7684\u505A\u51FA\u6765\u3002",
        cues: [
          { key: "accept", label: "\u5148\u63A5\u4F4F\u8981\u6C42", weight: 1, patterns: ["\u660E\u767D", "\u6211\u7406\u89E3", "\u4F60\u662F\u60F3\u8981", "\u65B9\u5411\u662F"], note: "\u5148\u786E\u8BA4\u7406\u89E3\uFF0C\u907F\u514D\u8D8A\u6539\u8D8A\u504F\u3002" },
          { key: "diverge", label: "\u7ED9\u4E24\u4E09\u4E2A\u4E0D\u540C\u65B9\u5411", weight: 1.5, patterns: ["\u4E00\u4E2A\u65B9\u5411", "\u53E6\u4E00\u79CD", "\u8FD8\u53EF\u4EE5", "\u6362\u4E2A\u89D2\u5EA6", "\u4E09\u4E2A\u601D\u8DEF"], note: "\u7ED9\u51FA\u771F\u6B63\u7684\u5DEE\u5F02\uFF0C\u800C\u4E0D\u662F\u540C\u4E00\u4E2A\u60F3\u6CD5\u7684\u6362\u76AE\u3002" },
          { key: "minimal", label: "\u7ED9\u6700\u5C0F\u53EF\u9A8C\u8BC1\u65B9\u6848", weight: 1, patterns: ["\u5148\u505A\u4E00\u7248", "\u5C0F\u6837", "\u8BD5\u4E00\u7248", "\u534A\u5929", "\u5148\u51FA\u4E2A"], note: "\u5C0F\u6837\u6700\u5FEB\u6362\u5230\u771F\u5B9E\u53CD\u9988\u3002" }
        ],
        risks: [
          { key: "empty", label: "\u53EA\u558A\u53E3\u53F7\u4E0D\u7ED9\u65B9\u6848", patterns: ["\u66F4\u6709\u521B\u610F", "\u518D\u60F3\u60F3", "\u8981\u521B\u65B0", "\u591A\u770B\u591A\u5B66"], note: "\u6CA1\u6709\u5177\u4F53\u65B9\u6848\uFF0C\u7B49\u4E8E\u628A\u95EE\u9898\u539F\u6837\u9000\u56DE\u53BB\u3002" },
          { key: "defend", label: "\u5148\u8FA9\u62A4\u4E0D\u63A5\u6536", patterns: ["\u6211\u89C9\u5F97\u633A\u597D", "\u54EA\u91CC\u571F\u4E86", "\u522B\u4EBA\u4E5F\u8FD9\u6837", "\u6CA1\u5FC5\u8981\u6539"], note: "\u5148\u8FA9\u62A4\u4F1A\u628A\u8BA8\u8BBA\u53D8\u6210\u5BA1\u7F8E\u4E4B\u4E89\u3002" }
        ]
      },
      wq: {
        think: "\u5148\u628A\u76EE\u6807\u7F29\u5230\u4ECA\u5929\u80FD\u5B8C\u6210\u7684\u4E00\u6B65\uFF0C\u518D\u5B9A\u65F6\u95F4\u548C\u9A8C\u6536\u65B9\u5F0F\uFF0C\u6700\u540E\u7559\u4E00\u4E2A\u5931\u8D25\u540E\u7684\u8865\u6551\u52A8\u4F5C\u3002",
        cues: [
          { key: "today", label: "\u76EE\u6807\u7F29\u5230\u4ECA\u5929", weight: 1.5, patterns: ["\u4ECA\u5929", "\u4ECA\u665A", "\u8FD9\u534A\u5C0F\u65F6", "\u5148\u505A", "\u7B2C\u4E00\u6B65"], note: "\u4ECA\u5929\u80FD\u505A\u7684\uFF0C\u624D\u53EB\u8BA1\u5212\u3002" },
          { key: "when", label: "\u5B9A\u5177\u4F53\u65F6\u95F4\u548C\u5730\u70B9", weight: 1, patterns: ["\u51E0\u70B9", "\u5728\u56FE\u4E66\u9986", "\u665A\u996D\u540E", "\u65E9\u4E0A", "\u56FA\u5B9A"], note: "\u65F6\u95F4\u548C\u5730\u70B9\u5B9A\u4E0B\u6765\uFF0C\u6267\u884C\u7387\u4F1A\u660E\u663E\u4E0A\u5347\u3002" },
          { key: "check", label: "\u7ED9\u9A8C\u6536\u548C\u8865\u6551", weight: 1, patterns: ["\u505A\u5B8C\u5C31", "\u68C0\u67E5", "\u5982\u679C\u6CA1\u5B8C\u6210", "\u7B2C\u4E8C\u5929\u8865", "\u8BB0\u5F55"], note: "\u6709\u8865\u6551\u89C4\u5219\uFF0C\u4E2D\u65AD\u4E00\u6B21\u4E0D\u4F1A\u5168\u7EBF\u653E\u5F03\u3002" }
        ],
        risks: [
          { key: "bigplan", label: "\u628A\u8BA1\u5212\u5B9A\u5F97\u592A\u5927", patterns: ["\u6BCF\u5929\u4E24\u5C0F\u65F6", "\u4E00\u5468\u5B66\u5B8C", "\u5168\u90E8\u5237\u5B8C", "\u4ECE\u65E9\u5230\u665A"], note: "\u8BA1\u5212\u4E00\u4E0A\u6765\u5C31\u8D85\u8F7D\uFF0C\u7B2C\u4E09\u5929\u5FC5\u7136\u65AD\u3002" },
          { key: "mood", label: "\u7B49\u72B6\u6001\u597D\u4E86\u518D\u505A", patterns: ["\u7B49\u6709\u72B6\u6001", "\u6709\u5FC3\u60C5\u518D", "\u611F\u89C9\u5BF9\u4E86", "\u660E\u5929\u5F00\u59CB"], note: "\u7B49\u72B6\u6001\u662F\u6700\u8D35\u7684\u62D6\u5EF6\u501F\u53E3\u3002" }
        ]
      },
      mbti: {
        think: "\u5148\u628A\u5DEE\u5F02\u8BF4\u6210\u5177\u4F53\u4E60\u60EF\u800C\u4E0D\u662F\u7C7B\u578B\u6807\u7B7E\uFF0C\u518D\u95EE\u5BF9\u65B9\u7684\u504F\u597D\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u53CC\u65B9\u90FD\u80FD\u63A5\u53D7\u7684\u8C03\u6574\u65B9\u5F0F\u3002",
        cues: [
          { key: "habit", label: "\u8BF4\u5177\u4F53\u4E60\u60EF\u4E0D\u8BF4\u7C7B\u578B", weight: 1.5, patterns: ["\u6211\u4E60\u60EF", "\u6211\u66F4\u559C\u6B22", "\u6211\u4E00\u822C\u4F1A", "\u6211\u9700\u8981", "\u6211\u5BB9\u6613"], note: "\u8BF4\u5177\u4F53\u884C\u4E3A\uFF0C\u5BF9\u65B9\u624D\u77E5\u9053\u600E\u4E48\u914D\u5408\u3002" },
          { key: "ask", label: "\u5148\u95EE\u5BF9\u65B9\u7684\u504F\u597D", weight: 1, patterns: ["\u4F60\u5462", "\u4F60\u4F1A\u4E0D\u4F1A", "\u4F60\u66F4\u559C\u6B22", "\u4F60\u600E\u4E48\u60F3", "\u5BF9\u4F60\u6765\u8BF4"], note: "\u5148\u95EE\u4E00\u53E5\uFF0C\u907F\u514D\u628A\u81EA\u5DF1\u7684\u65B9\u5F0F\u5F53\u6210\u6807\u51C6\u3002" },
          { key: "fit", label: "\u7ED9\u53EF\u8C03\u6574\u7684\u505A\u6CD5", weight: 1.5, patterns: ["\u6211\u4EEC\u53EF\u4EE5", "\u8F6E\u6D41", "\u5404\u9000\u4E00\u6B65", "\u6362\u4E2A\u65B9\u5F0F", "\u8BD5\u8BD5"], note: "\u5DEE\u5F02\u4E0D\u9700\u8981\u6D88\u9664\uFF0C\u53EA\u9700\u8981\u627E\u5230\u80FD\u5171\u5904\u7684\u65B9\u5F0F\u3002" }
        ],
        risks: [
          { key: "label", label: "\u62FF\u7C7B\u578B\u7ED9\u5BF9\u65B9\u5B9A\u6027", patterns: ["\u4F60\u5C31\u662F", "\u4F60\u4EEC\u8FD9\u79CD", "\u5185\u5411\u7684\u4EBA", "\u5916\u5411\u7684\u4EBA", "\u5178\u578B"], note: "\u7528\u7C7B\u578B\u89E3\u91CA\u4EBA\uFF0C\u4F1A\u628A\u5177\u4F53\u95EE\u9898\u53D8\u6210\u8EAB\u4EFD\u4E4B\u4E89\u3002" },
          { key: "force", label: "\u8981\u6C42\u5BF9\u65B9\u6539\u6210\u4F60\u7684\u65B9\u5F0F", patterns: ["\u4F60\u5E94\u8BE5", "\u5FC5\u987B\u6309\u6211", "\u6539\u6210", "\u522B\u8FD9\u6837"], note: "\u8981\u6C42\u5BF9\u65B9\u5168\u9762\u6539\u9020\uFF0C\u901A\u5E38\u53EA\u4F1A\u6362\u6765\u5BF9\u6297\u3002" }
        ]
      },
      bigfive: {
        think: "\u628A\u6027\u683C\u5DEE\u5F02\u843D\u5230\u5177\u4F53\u884C\u4E3A\uFF0C\u8BF4\u6E05\u5BF9\u4F60\u7684\u5F71\u54CD\uFF0C\u518D\u63D0\u4E00\u4E2A\u53CC\u65B9\u90FD\u80FD\u8BD5\u7684\u5C0F\u8C03\u6574\u3002",
        cues: [
          { key: "behavior", label: "\u63CF\u8FF0\u5177\u4F53\u884C\u4E3A", weight: 1.5, patterns: ["\u8FD9\u51E0\u6B21", "\u6BCF\u6B21", "\u4F60\u4F1A\u53D1\u73B0", "\u6211\u6CE8\u610F\u5230", "\u603B\u662F\u5148"], note: "\u884C\u4E3A\u5C42\u9762\u624D\u8C08\u5F97\u52A8\uFF0C\u4EBA\u683C\u5C42\u9762\u8C08\u4E0D\u52A8\u3002" },
          { key: "impact", label: "\u8BF4\u6E05\u5BF9\u4F60\u7684\u5F71\u54CD", weight: 1, patterns: ["\u6211\u4F1A", "\u5F71\u54CD", "\u6211\u9700\u8981", "\u5BF9\u6211\u6765\u8BF4", "\u5BB9\u6613"], note: "\u628A\u5F71\u54CD\u8BB2\u6E05\u695A\uFF0C\u914D\u5408\u624D\u6709\u65B9\u5411\u3002" },
          { key: "trial", label: "\u63D0\u4E00\u4E2A\u53EF\u8BD5\u7684\u8C03\u6574", weight: 1.5, patterns: ["\u8BD5\u4E00\u5468", "\u5148\u8FD9\u6837", "\u80FD\u4E0D\u80FD", "\u6211\u4EEC\u5B9A\u4E2A", "\u6298\u4E2D"], note: "\u5148\u8BD5\u4E0D\u5148\u6539\uFF0C\u6210\u672C\u6700\u4F4E\u3002" }
        ],
        risks: [
          { key: "judge", label: "\u628A\u7279\u8D28\u5F53\u7F3A\u70B9\u8BC4\u4EF7", patterns: ["\u4F60\u592A", "\u4F60\u5C31\u662F", "\u8FD9\u79CD\u6027\u683C", "\u6539\u6539\u5427", "\u4E0D\u6B63\u5E38"], note: "\u628A\u5DEE\u5F02\u8BF4\u6210\u7F3A\u9677\uFF0C\u5BF9\u65B9\u53EA\u4F1A\u5173\u95E8\u3002" },
          { key: "silent", label: "\u618B\u7740\u4E0D\u8BF4\u76F4\u5230\u7206\u53D1", patterns: ["\u7B97\u4E86\u4E0D\u8BF4", "\u5FCD\u7740", "\u968F\u4FBF\u4ED6", "\u4E0D\u60F3\u63D0"], note: "\u618B\u5230\u7206\u53D1\uFF0C\u4EE3\u4EF7\u6BD4\u65E9\u8BF4\u4E00\u53E5\u5927\u5F97\u591A\u3002" }
        ]
      },
      disc: {
        think: "\u5148\u5BF9\u9F50\u76EE\u6807\uFF0C\u518D\u6309\u5BF9\u65B9\u7684\u98CE\u683C\u51B3\u5B9A\u5148\u7ED9\u7ED3\u8BBA\u8FD8\u662F\u5148\u7ED9\u7EC6\u8282\uFF0C\u6700\u540E\u660E\u786E\u5206\u5DE5\u548C\u65F6\u95F4\u70B9\u3002",
        cues: [
          { key: "goal", label: "\u5148\u5BF9\u9F50\u5171\u540C\u76EE\u6807", weight: 1, patterns: ["\u6211\u4EEC\u8981\u7684\u662F", "\u76EE\u6807", "\u90FD\u662F\u4E3A\u4E86", "\u5148\u628A\u8FD9\u4EF6\u4E8B"], note: "\u76EE\u6807\u4E00\u81F4\uFF0C\u98CE\u683C\u5DEE\u5F02\u624D\u4E0D\u4F1A\u53D8\u6210\u5BF9\u7ACB\u3002" },
          { key: "style", label: "\u6309\u5BF9\u65B9\u8282\u594F\u7ED9\u4FE1\u606F", weight: 1.5, patterns: ["\u5148\u7ED9\u7ED3\u8BBA", "\u7EC6\u8282\u6211\u6574\u7406", "\u5217\u4E2A\u8868", "\u7B80\u5355\u8BF4", "\u6570\u636E"], note: "\u7ED9\u5BF9\u4FE1\u606F\u5BC6\u5EA6\uFF0C\u6C9F\u901A\u624D\u4E0D\u8D39\u529B\u3002" },
          { key: "split", label: "\u660E\u786E\u5206\u5DE5\u548C\u8282\u70B9", weight: 1.5, patterns: ["\u4F60\u8D1F\u8D23", "\u6211\u8D1F\u8D23", "\u5468\u4E09\u524D", "\u51E0\u70B9\u5BF9", "\u5206\u5DE5"], note: "\u5206\u5DE5\u548C\u8282\u70B9\u5199\u6E05\u695A\uFF0C\u6BD4\u53CD\u590D\u6C9F\u901A\u6709\u6548\u3002" }
        ],
        risks: [
          { key: "impose", label: "\u7528\u81EA\u5DF1\u7684\u98CE\u683C\u8981\u6C42\u522B\u4EBA", patterns: ["\u4F60\u600E\u4E48\u8FD9\u4E48", "\u5FEB\u70B9\u8BF4", "\u522B\u5570\u55E6", "\u76F4\u63A5\u70B9"], note: "\u628A\u81EA\u5DF1\u7684\u8282\u594F\u5F53\u6807\u51C6\uFF0C\u5BF9\u65B9\u4F1A\u89C9\u5F97\u88AB\u5426\u5B9A\u3002" },
          { key: "vague", label: "\u5206\u5DE5\u8BF4\u5F97\u542B\u7CCA", patterns: ["\u5927\u6982", "\u770B\u60C5\u51B5", "\u5230\u65F6\u5019\u518D\u8BF4", "\u4E00\u8D77\u5F04"], note: "\u542B\u7CCA\u7684\u5206\u5DE5\u6700\u540E\u90FD\u843D\u5230\u4E00\u4E2A\u4EBA\u8EAB\u4E0A\u3002" }
        ]
      },
      holland: {
        think: "\u5148\u8BF4\u81EA\u5DF1\u5728\u610F\u7684\u5DE5\u4F5C\u8981\u7D20\uFF0C\u518D\u62FF\u5177\u4F53\u5C97\u4F4D\u6216\u65B9\u5411\u505A\u5BF9\u6BD4\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u80FD\u9A8C\u8BC1\u7684\u4E0B\u4E00\u6B65\u3002",
        cues: [
          { key: "factor", label: "\u8BF4\u6E05\u5728\u610F\u7684\u8981\u7D20", weight: 1, patterns: ["\u6211\u5728\u610F", "\u6211\u66F4\u770B\u91CD", "\u559C\u6B22\u52A8\u624B", "\u559C\u6B22\u548C\u4EBA", "\u4E0D\u60F3"], note: "\u5174\u8DA3\u8981\u5148\u843D\u6210\u8981\u7D20\uFF0C\u624D\u597D\u548C\u5C97\u4F4D\u5BF9\u4E0A\u3002" },
          { key: "compare", label: "\u62FF\u5177\u4F53\u65B9\u5411\u5BF9\u6BD4", weight: 1.5, patterns: ["\u4E00\u4E2A\u662F", "\u53E6\u4E00\u4E2A", "\u8FD9\u4E2A\u5C97\u4F4D", "\u65B9\u5411", "\u5BF9\u6BD4"], note: "\u62BD\u8C61\u5174\u8DA3\u6BD4\u4E0D\u51FA\u7ED3\u679C\uFF0C\u5177\u4F53\u5C97\u4F4D\u624D\u6BD4\u5F97\u51FA\u3002" },
          { key: "probe", label: "\u7ED9\u53EF\u9A8C\u8BC1\u7684\u4E0B\u4E00\u6B65", weight: 1.5, patterns: ["\u53BB\u5B9E\u4E60", "\u95EE\u4E00\u4E0B\u5B66\u957F", "\u8BD5\u505A", "\u65C1\u542C", "\u8DDF\u4E00\u5929"], note: "\u8BD5\u4E00\u5929\u6BD4\u60F3\u4E00\u4E2A\u6708\u51C6\u3002" }
        ],
        risks: [
          { key: "tag", label: "\u7528\u5174\u8DA3\u7C7B\u578B\u7ED9\u81EA\u5DF1\u5B9A\u6B7B", patterns: ["\u6211\u5C31\u662F\u8FD9\u79CD", "\u6211\u4E0D\u9002\u5408", "\u53EA\u80FD\u505A", "\u6CE8\u5B9A"], note: "\u7C7B\u578B\u662F\u53C2\u8003\u4E0D\u662F\u5224\u51B3\uFF0C\u8BD5\u8FC7\u624D\u77E5\u9053\u3002" },
          { key: "follow", label: "\u8DDF\u7740\u522B\u4EBA\u7684\u671F\u5F85\u9009", patterns: ["\u5BB6\u91CC\u8BA9", "\u5927\u5BB6\u90FD\u8BF4", "\u542C\u8BF4\u7A33\u5B9A", "\u7238\u5988\u5E0C\u671B"], note: "\u522B\u4EBA\u7684\u671F\u5F85\u4E0D\u80FD\u66FF\u4F60\u4E0A\u73ED\u3002" }
        ]
      },
      learnstyle: {
        think: "\u5148\u8BF4\u81EA\u5DF1\u7528\u4EC0\u4E48\u65B9\u5F0F\u5B66\u5F97\u5FEB\uFF0C\u518D\u5411\u5BF9\u65B9\u63D0\u4E00\u4E2A\u5177\u4F53\u53EF\u884C\u7684\u8C03\u6574\uFF0C\u6700\u540E\u7EA6\u5B9A\u600E\u4E48\u786E\u8BA4\u6548\u679C\u3002",
        cues: [
          { key: "way", label: "\u8BF4\u6E05\u81EA\u5DF1\u5B66\u5F97\u5FEB\u7684\u65B9\u5F0F", weight: 1.5, patterns: ["\u6211\u753B\u56FE", "\u6211\u542C\u4E00\u904D", "\u6211\u5199\u4E0B\u6765", "\u6211\u52A8\u624B", "\u6211\u9700\u8981"], note: "\u8BF4\u6E05\u901A\u9053\uFF0C\u522B\u4EBA\u624D\u80FD\u914D\u5408\u3002" },
          { key: "ask", label: "\u63D0\u5177\u4F53\u7684\u8C03\u6574\u8BF7\u6C42", weight: 1.5, patterns: ["\u80FD\u4E0D\u80FD", "\u9EBB\u70E6\u60A8", "\u6211\u60F3\u8981", "\u7ED9\u4E2A", "\u5F55\u4E00\u4E0B"], note: "\u8BF7\u6C42\u8D8A\u5177\u4F53\uFF0C\u8D8A\u5BB9\u6613\u88AB\u7B54\u5E94\u3002" },
          { key: "check", label: "\u7EA6\u5B9A\u600E\u4E48\u786E\u8BA4\u6548\u679C", weight: 1, patterns: ["\u4E0B\u6B21", "\u4E00\u5468\u540E", "\u770B\u6548\u679C", "\u518D\u8C03", "\u5148\u8BD5"], note: "\u6709\u56DE\u770B\uFF0C\u8C03\u6574\u624D\u4E0D\u662F\u4E00\u6B21\u6027\u3002" }
        ],
        risks: [
          { key: "blame", label: "\u628A\u5B66\u4E0D\u597D\u5F52\u7ED9\u8001\u5E08", patterns: ["\u8BB2\u5F97\u592A\u5FEB", "\u542C\u4E0D\u61C2", "\u8001\u5E08\u4E0D\u884C", "\u6CA1\u8BB2\u6E05\u695A"], note: "\u5F52\u56E0\u7ED9\u522B\u4EBA\uFF0C\u81EA\u5DF1\u5C31\u5931\u53BB\u4E86\u8C03\u6574\u7A7A\u95F4\u3002" },
          { key: "copy", label: "\u7167\u6284\u522B\u4EBA\u7684\u65B9\u6CD5", patterns: ["\u522B\u4EBA\u90FD", "\u5B66\u4ED6", "\u8DDF\u7740\u505A\u5C31\u884C", "\u4E00\u6837\u7684"], note: "\u522B\u4EBA\u7684\u65B9\u6CD5\u672A\u5FC5\u5339\u914D\u4F60\u7684\u901A\u9053\u3002" }
        ]
      },
      timemanage: {
        think: "\u5148\u8BF4\u6E05\u73B0\u5728\u7684\u622A\u6B62\u548C\u5360\u7528\uFF0C\u518D\u7ED9\u4E00\u4E2A\u5177\u4F53\u7684\u65F6\u95F4\u5757\uFF0C\u6700\u540E\u8BF4\u660E\u51B2\u7A81\u65F6\u600E\u4E48\u5904\u7406\u3002",
        cues: [
          { key: "deadline", label: "\u8BF4\u6E05\u622A\u6B62\u4E0E\u73B0\u72B6", weight: 1.5, patterns: ["\u622A\u6B62", "\u8FD9\u5468", "\u8FD8\u5269", "\u5DF2\u7ECF", "\u8FDB\u5EA6"], note: "\u628A\u65F6\u95F4\u6446\u51FA\u6765\uFF0C\u8BF7\u6C42\u624D\u6709\u4F9D\u636E\u3002" },
          { key: "block", label: "\u7ED9\u51FA\u5177\u4F53\u65F6\u95F4\u5757", weight: 1.5, patterns: ["\u5468\u4E09\u4E0B\u5348", "\u4ECA\u665A\u516B\u70B9", "\u7559\u4E24\u5C0F\u65F6", "\u56FA\u5B9A", "\u6392\u5230"], note: "\u65F6\u95F4\u5757\u8D8A\u5177\u4F53\uFF0C\u8D8A\u53EF\u80FD\u771F\u7684\u53D1\u751F\u3002" },
          { key: "conflict", label: "\u8BF4\u660E\u51B2\u7A81\u600E\u4E48\u5904\u7406", weight: 1, patterns: ["\u5982\u679C\u6765\u4E0D\u53CA", "\u5148\u505A", "\u5F80\u540E\u632A", "\u627E\u4EBA\u66FF", "\u63D0\u524D\u8BF4"], note: "\u5148\u8BF4\u6E05\u51B2\u7A81\u9884\u6848\uFF0C\u5BF9\u65B9\u624D\u6562\u6258\u4ED8\u3002" }
        ],
        risks: [
          { key: "yes", label: "\u5148\u7B54\u5E94\u518D\u770B\u65F6\u95F4", patterns: ["\u6CA1\u95EE\u9898", "\u53EF\u4EE5\u53EF\u4EE5", "\u5305\u5728\u6211\u8EAB\u4E0A", "\u90FD\u884C"], note: "\u7B54\u5E94\u5F97\u8D8A\u5FEB\uFF0C\u540E\u9762\u5931\u7EA6\u7684\u6982\u7387\u8D8A\u9AD8\u3002" },
          { key: "vague", label: "\u53EA\u8BF4\u5C3D\u5FEB\u4E0D\u8BF4\u65F6\u95F4", patterns: ["\u5C3D\u5FEB", "\u9A6C\u4E0A", "\u4E00\u4F1A\u513F", "\u665A\u70B9\u5F04"], note: "\u300C\u5C3D\u5FEB\u300D\u5728\u522B\u4EBA\u90A3\u91CC\u7B49\u4E8E\u6CA1\u6709\u627F\u8BFA\u3002" }
        ]
      },
      focus: {
        think: "\u5148\u627E\u51FA\u771F\u6B63\u7684\u5E72\u6270\u6E90\uFF0C\u518D\u7ED9\u4E00\u4E2A\u5177\u4F53\u7684\u9694\u79BB\u52A8\u4F5C\uFF0C\u6700\u540E\u8BBE\u4E00\u4E2A\u77ED\u65F6\u6BB5\u548C\u6062\u590D\u65B9\u5F0F\u3002",
        cues: [
          { key: "source", label: "\u627E\u5230\u5E72\u6270\u6E90", weight: 1.5, patterns: ["\u624B\u673A", "\u6D88\u606F", "\u7FA4", "\u592A\u5435", "\u603B\u60F3\u770B", "\u6253\u65AD"], note: "\u5148\u8BA4\u6E05\u662F\u4EC0\u4E48\u5728\u62C9\u8D70\u6CE8\u610F\u529B\u3002" },
          { key: "block", label: "\u7ED9\u5177\u4F53\u9694\u79BB\u52A8\u4F5C", weight: 1.5, patterns: ["\u9759\u97F3", "\u653E\u8FDC", "\u5173\u6389", "\u53BB\u56FE\u4E66\u9986", "\u6234\u8033\u673A", "\u5F00\u52FF\u6270"], note: "\u52A8\u4F5C\u8981\u5177\u4F53\u5230\u80FD\u9A6C\u4E0A\u505A\u3002" },
          { key: "slot", label: "\u8BBE\u77ED\u65F6\u6BB5\u548C\u6062\u590D", weight: 1, patterns: ["25 \u5206\u949F", "\u534A\u5C0F\u65F6", "\u4F11\u606F\u4E94\u5206\u949F", "\u4E00\u8F6E", "\u8BA1\u65F6"], note: "\u77ED\u65F6\u6BB5\u52A0\u6062\u590D\uFF0C\u6BD4\u786C\u6491\u66F4\u53EF\u6301\u7EED\u3002" }
        ],
        risks: [
          { key: "will", label: "\u53EA\u9760\u610F\u5FD7\u529B\u786C\u625B", patterns: ["\u5FCD\u4F4F\u4E0D\u770B", "\u9760\u81EA\u5F8B", "\u6211\u610F\u5FD7\u529B", "\u5FC5\u987B\u4E13\u5FC3"], note: "\u53EA\u9760\u610F\u5FD7\u529B\uFF0C\u6491\u4E0D\u8FC7\u4E24\u8F6E\u3002" },
          { key: "multi", label: "\u540C\u65F6\u5F00\u597D\u51E0\u4EF6\u4E8B", patterns: ["\u4E00\u8FB9\u542C", "\u4E00\u8FB9\u5237", "\u540C\u65F6\u505A", "\u591A\u7EBF\u7A0B"], note: "\u5207\u6362\u6210\u672C\u6BD4\u60F3\u8C61\u4E2D\u9AD8\uFF0C\u7B49\u4E8E\u4EC0\u4E48\u90FD\u6CA1\u505A\u5B8C\u3002" }
        ]
      },
      creativity: {
        think: "\u5148\u63A5\u4F4F\u5BF9\u65B9\u7684\u8981\u6C42\uFF0C\u518D\u7ED9\u4E24\u4E09\u4E2A\u771F\u6B63\u4E0D\u540C\u7684\u65B9\u5411\uFF0C\u6700\u540E\u6311\u4E00\u4E2A\u6700\u5C0F\u53EF\u9A8C\u8BC1\u7684\u505A\u51FA\u6765\u3002",
        cues: [
          { key: "accept", label: "\u5148\u63A5\u4F4F\u8981\u6C42", weight: 1, patterns: ["\u660E\u767D", "\u6211\u7406\u89E3", "\u60F3\u8981\u7684\u662F", "\u65B9\u5411\u662F"], note: "\u5148\u786E\u8BA4\u7406\u89E3\uFF0C\u907F\u514D\u8D8A\u6539\u8D8A\u504F\u3002" },
          { key: "diverge", label: "\u7ED9\u4E24\u4E09\u4E2A\u4E0D\u540C\u65B9\u5411", weight: 1.5, patterns: ["\u7B2C\u4E00\u79CD", "\u53E6\u4E00\u79CD", "\u8FD8\u53EF\u4EE5", "\u6362\u4E2A\u89D2\u5EA6", "\u4E09\u4E2A"], note: "\u5DEE\u5F02\u8981\u771F\u5DEE\u5F02\uFF0C\u4E0D\u662F\u6362\u76AE\u3002" },
          { key: "minimal", label: "\u7ED9\u6700\u5C0F\u53EF\u9A8C\u8BC1\u65B9\u6848", weight: 1.5, patterns: ["\u5148\u505A\u4E00\u7248", "\u5C0F\u6837", "\u534A\u5929", "\u8BD5\u4E00\u7248", "\u5148\u51FA"], note: "\u5C0F\u6837\u6700\u5FEB\u6362\u5230\u771F\u5B9E\u53CD\u9988\u3002" }
        ],
        risks: [
          { key: "empty", label: "\u53EA\u558A\u53E3\u53F7\u4E0D\u7ED9\u65B9\u6848", patterns: ["\u66F4\u6709\u521B\u610F", "\u8981\u521B\u65B0", "\u518D\u60F3\u60F3", "\u591A\u770B\u591A\u5B66"], note: "\u6CA1\u6709\u5177\u4F53\u65B9\u6848\uFF0C\u7B49\u4E8E\u628A\u95EE\u9898\u9000\u56DE\u53BB\u3002" },
          { key: "defend", label: "\u5148\u8FA9\u62A4\u4E0D\u63A5\u6536", patterns: ["\u6211\u89C9\u5F97\u633A\u597D", "\u54EA\u91CC\u571F\u4E86", "\u522B\u4EBA\u4E5F\u8FD9\u6837", "\u6CA1\u5FC5\u8981\u6539"], note: "\u5148\u8FA9\u62A4\u4F1A\u628A\u8BA8\u8BBA\u53D8\u6210\u5BA1\u7F8E\u4E4B\u4E89\u3002" }
        ]
      },
      communicate: {
        think: "\u5148\u786E\u8BA4\u5BF9\u65B9\u7684\u610F\u601D\uFF0C\u518D\u8BF4\u81EA\u5DF1\u7684\u9700\u6C42\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u5177\u4F53\u7684\u8BF7\u6C42\u548C\u65F6\u95F4\u70B9\u3002",
        cues: [
          { key: "confirm", label: "\u5148\u786E\u8BA4\u5BF9\u65B9\u610F\u601D", weight: 1, patterns: ["\u4F60\u7684\u610F\u601D", "\u6211\u7406\u89E3\u662F", "\u662F\u4E0D\u662F", "\u786E\u8BA4\u4E00\u4E0B"], note: "\u5148\u786E\u8BA4\uFF0C\u80FD\u6321\u6389\u4E00\u534A\u8BEF\u4F1A\u3002" },
          { key: "need", label: "\u8BF4\u6E05\u81EA\u5DF1\u7684\u9700\u6C42", weight: 1.5, patterns: ["\u6211\u9700\u8981", "\u6211\u5E0C\u671B", "\u6211\u7684\u60F3\u6CD5", "\u5BF9\u6211\u6765\u8BF4"], note: "\u628A\u9700\u6C42\u8BF4\u51FA\u6765\uFF0C\u522B\u8BA9\u5BF9\u65B9\u731C\u3002" },
          { key: "request", label: "\u7ED9\u5177\u4F53\u8BF7\u6C42\u548C\u65F6\u95F4", weight: 1.5, patterns: ["\u80FD\u4E0D\u80FD", "\u9EBB\u70E6", "\u4ECA\u665A", "\u660E\u5929", "\u4E4B\u524D"], note: "\u5177\u4F53\u8BF7\u6C42\u624D\u80FD\u88AB\u6267\u884C\u3002" }
        ],
        risks: [
          { key: "hint", label: "\u53EA\u8BF4\u6697\u793A\u8BA9\u5BF9\u65B9\u731C", patterns: ["\u4F60\u81EA\u5DF1\u60F3", "\u4F60\u5E94\u8BE5\u61C2", "\u8FD8\u7528\u6211\u8BF4", "\u7B97\u4E86"], note: "\u6697\u793A\u7684\u6210\u672C\u6700\u540E\u90FD\u843D\u5728\u5173\u7CFB\u4E0A\u3002" },
          { key: "flood", label: "\u4E00\u6B21\u7FFB\u65E7\u8D26", patterns: ["\u4E0A\u6B21\u4F60\u4E5F", "\u4E00\u76F4\u90FD\u662F", "\u4ECE\u6765", "\u6BCF\u6B21\u90FD"], note: "\u628A\u65E7\u8D26\u7FFB\u51FA\u6765\uFF0C\u5F53\u4E0B\u7684\u4E8B\u5C31\u8C08\u4E0D\u5B8C\u4E86\u3002" }
        ]
      },
      boundary: {
        think: "\u5148\u8BF4\u4E8B\u5B9E\uFF0C\u518D\u76F4\u63A5\u8BF4\u4E0D\uFF0C\u7136\u540E\u7ED9\u4E00\u4E2A\u66FF\u4EE3\u65B9\u6848\u6216\u65F6\u95F4\uFF0C\u6700\u540E\u4E0D\u89E3\u91CA\u592A\u591A\u3002",
        cues: [
          { key: "fact", label: "\u8BF4\u6E05\u5177\u4F53\u4E8B\u5B9E", weight: 1, patterns: ["\u8FD9\u6B21", "\u8FD9\u5468", "\u5DF2\u7ECF", "\u76EE\u524D", "\u65F6\u95F4"], note: "\u5177\u4F53\u4E8B\u5B9E\u8BA9\u4F60\u7684\u62D2\u7EDD\u6709\u4F9D\u636E\u3002" },
          { key: "refuse", label: "\u76F4\u63A5\u8BF4\u4E0D", weight: 1.5, patterns: ["\u4E0D\u884C", "\u8FD9\u6B21\u5E2E\u4E0D\u4E86", "\u6211\u4E0D\u80FD", "\u6CA1\u529E\u6CD5", "\u505A\u4E0D\u4E86"], note: "\u660E\u786E\u8BF4\u4E0D\uFF0C\u6BD4\u7ED5\u5708\u5B50\u66F4\u5C0A\u91CD\u5BF9\u65B9\u3002" },
          { key: "alt", label: "\u7ED9\u66FF\u4EE3\u6216\u65F6\u95F4", weight: 1.5, patterns: ["\u53EF\u4EE5\u5E2E\u4F60", "\u4E0B\u5468", "\u6362\u4E2A\u65B9\u5F0F", "\u627E\u522B\u4EBA", "\u6211\u80FD\u505A\u7684\u662F"], note: "\u7ED9\u66FF\u4EE3\uFF0C\u5173\u7CFB\u4E0D\u81F3\u4E8E\u65AD\u3002" }
        ],
        risks: [
          { key: "sorry", label: "\u8FC7\u5EA6\u9053\u6B49\u4E0E\u89E3\u91CA", patterns: ["\u5BF9\u4E0D\u8D77\u5BF9\u4E0D\u8D77", "\u771F\u7684\u5F88\u62B1\u6B49", "\u6211\u592A\u4E0D\u597D\u610F\u601D", "\u90FD\u602A\u6211"], note: "\u9053\u6B49\u592A\u591A\uFF0C\u53CD\u800C\u50CF\u6B20\u4E86\u5BF9\u65B9\u3002" },
          { key: "yes", label: "\u5148\u7B54\u5E94\u518D\u540E\u6094", patterns: ["\u597D\u5427", "\u884C\u5427", "\u90A3\u5C31", "\u52C9\u5F3A"], note: "\u52C9\u5F3A\u7B54\u5E94\uFF0C\u540E\u9762\u591A\u534A\u662F\u62D6\u5EF6\u6216\u5931\u7EA6\u3002" }
        ]
      },
      conflict: {
        think: "\u5148\u8BF4\u5171\u540C\u76EE\u6807\uFF0C\u518D\u628A\u5177\u4F53\u5206\u6B67\u70B9\u6446\u51FA\u6765\uFF0C\u7136\u540E\u63D0\u4E00\u4E2A\u53CC\u65B9\u90FD\u80FD\u6267\u884C\u7684\u89E3\u6CD5\u3002",
        cues: [
          { key: "goal", label: "\u5148\u8BF4\u5171\u540C\u76EE\u6807", weight: 1, patterns: ["\u6211\u4EEC\u90FD\u60F3", "\u76EE\u6807", "\u90FD\u662F\u4E3A\u4E86", "\u5148\u628A\u8FD9\u4EF6\u4E8B"], note: "\u76EE\u6807\u4E00\u81F4\uFF0C\u5206\u6B67\u624D\u4E0D\u4F1A\u53D8\u6210\u5BF9\u7ACB\u3002" },
          { key: "point", label: "\u628A\u5206\u6B67\u70B9\u8BF4\u5177\u4F53", weight: 1.5, patterns: ["\u5206\u6B67\u5728", "\u6211\u4E0D\u540C\u610F\u7684\u662F", "\u5177\u4F53\u662F", "\u5DEE\u522B\u5728"], note: "\u5177\u4F53\u5230\u54EA\u4E00\u6761\uFF0C\u624D\u8C08\u5F97\u52A8\u3002" },
          { key: "solve", label: "\u63D0\u53EF\u6267\u884C\u7684\u89E3\u6CD5", weight: 1.5, patterns: ["\u8981\u4E0D\u8FD9\u6837", "\u5404\u8BA9\u4E00\u6B65", "\u5148\u6309", "\u8BD5\u4E00\u5468", "\u6298\u4E2D"], note: "\u89E3\u6CD5\u8981\u80FD\u843D\u5730\uFF0C\u5426\u5219\u53EA\u662F\u7F13\u4E00\u53E3\u6C14\u3002" }
        ],
        risks: [
          { key: "person", label: "\u628A\u5206\u6B67\u53D8\u6210\u5BF9\u4EBA\u7684\u8BC4\u4EF7", patterns: ["\u4F60\u5C31\u662F", "\u4F60\u6839\u672C", "\u4F60\u8FD9\u4E2A\u4EBA", "\u6001\u5EA6\u6709\u95EE\u9898"], note: "\u4E00\u65E6\u6307\u5411\u4EBA\uFF0C\u8BA8\u8BBA\u5C31\u7ED3\u675F\u4E86\u3002" },
          { key: "win", label: "\u53EA\u60F3\u8D62\u8FD9\u4E00\u573A", patterns: ["\u5FC5\u987B\u542C\u6211\u7684", "\u6211\u8BF4\u4E86\u7B97", "\u4E0D\u670D", "\u8C01\u6015\u8C01"], note: "\u8D62\u4E0B\u8FD9\u4E00\u573A\uFF0C\u5F80\u5F80\u8F93\u6389\u540E\u9762\u7684\u5408\u4F5C\u3002" }
        ]
      },
      burnout: {
        think: "\u5148\u7ED9\u60C5\u7EEA\u8D77\u540D\uFF0C\u518D\u628A\u731C\u6D4B\u6362\u6210\u786E\u8BA4\uFF0C\u6700\u540E\u7ED9\u4E00\u4E2A\u80FD\u9A6C\u4E0A\u505A\u7684\u5C0F\u52A8\u4F5C\u6216\u4E00\u4E2A\u53EF\u4EE5\u627E\u7684\u4EBA\u3002",
        cues: [
          { key: "name", label: "\u8BF4\u51FA\u60C5\u7EEA\u7684\u540D\u5B57", weight: 1, patterns: ["\u6211\u6709\u70B9", "\u7126\u8651", "\u59D4\u5C48", "\u70E6", "\u7A7A", "\u63D0\u4E0D\u8D77", "\u7D2F"], note: "\u80FD\u547D\u540D\uFF0C\u5F3A\u5EA6\u4F1A\u964D\u4E00\u6863\u3002" },
          { key: "confirm", label: "\u628A\u731C\u6D4B\u6362\u6210\u786E\u8BA4", weight: 1.5, patterns: ["\u6211\u53BB\u95EE", "\u786E\u8BA4\u4E00\u4E0B", "\u5176\u5B9E\u6CA1\u6709", "\u6211\u662F\u731C", "\u76F4\u63A5\u95EE"], note: "\u5185\u8017\u591A\u534A\u6765\u81EA\u66FF\u522B\u4EBA\u60F3\u3002" },
          { key: "move", label: "\u7ED9\u4E00\u4E2A\u53EF\u505A\u7684\u5C0F\u52A8\u4F5C", weight: 1.5, patterns: ["\u5148\u7761", "\u51FA\u53BB\u8D70", "\u5199\u4E0B\u6765", "\u627E\u4EBA\u804A", "\u5341\u5206\u949F", "\u6D17\u4E2A\u6FA1"], note: "\u8EAB\u4F53\u5148\u52A8\uFF0C\u8111\u5B50\u624D\u6709\u7A7A\u95F4\u3002" }
        ],
        risks: [
          { key: "guess", label: "\u66FF\u522B\u4EBA\u8111\u8865\u60F3\u6CD5", patterns: ["\u4ED6\u80AF\u5B9A\u89C9\u5F97", "\u4ED6\u4EEC\u4E00\u5B9A", "\u662F\u4E0D\u662F\u5ACC\u6211", "\u5927\u6982\u4E0D\u559C\u6B22\u6211"], note: "\u8111\u8865\u51FA\u6765\u7684\u7ED3\u8BBA\uFF0C\u901A\u5E38\u6BD4\u4E8B\u5B9E\u66F4\u4F24\u4EBA\u3002" },
          { key: "hide", label: "\u786C\u6491\u4E0D\u6C42\u52A9", patterns: ["\u4E0D\u60F3\u9EBB\u70E6", "\u81EA\u5DF1\u625B", "\u8BF4\u4E86\u4E5F\u6CA1\u7528", "\u6CA1\u4EBA\u61C2"], note: "\u4E00\u4E2A\u4EBA\u625B\uFF0C\u901A\u5E38\u625B\u4E0D\u5230\u6700\u540E\u3002" }
        ]
      }
    };
    function coreOf(dim) {
      return CORE[dim] || null;
    }
    module.exports = { CORE, coreOf };
  }
});

// scripts/fortune-bridge.cjs
var require_fortune_bridge = __commonJS({
  "scripts/fortune-bridge.cjs"(exports, module) {
    module.exports = {
      meta: require_meta(),
      zodiacEngine: require_engine(),
      xiaoliuren: require_xiaoliuren(),
      meihuaCast: require_cast2(),
      meihuaReading: require_reading(),
      hexagramCast: require_cast(),
      hexagramData: require_data(),
      nameWuge: require_wuge(),
      tarotDraw: require_draw(),
      natal: require_natal(),
      baziPillars: require_pillars(),
      baziWuxing: require_wuxing(),
      baziRelations: require_relations(),
      ziwei: require_chart(),
      play: require_play(),
      matters: require_matters(),
      readings: require_readings(),
      readingsExtra: require_extra(),
      farm: require_farm(),
      dayun: require_dayun(),
      localExtras: require_local_extras(),
      face: require_face(),
      aiBrief: require_ai_brief(),
      trainCore: require_train_core()
    };
  }
});
export default require_fortune_bridge();

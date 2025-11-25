/*! licenses: /vendor.LICENSE.txt */
import{l as u}from"./main-C9OEBb5C.js";import{a as e}from"./vendor-BNufumh3.js";const m=10;function f(){const[o,l]=e.useState(0),[s,c]=e.useState(0),[n,r]=e.useState(!1);return e.useEffect(()=>{const t=u.throttle(()=>{document.documentElement&&(l(document.documentElement.scrollLeft),c(document.documentElement.scrollTop),r(!0))},m);return document.addEventListener("scroll",t),()=>{document.removeEventListener("scroll",t)}},[]),{left:o,top:s,scrolledOnce:n}}export{f as u};
//# sourceMappingURL=useFollowScroll-Bw1hoRLK.js.map

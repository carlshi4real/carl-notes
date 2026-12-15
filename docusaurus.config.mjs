import math from 'remark-math';
import katex from 'rehype-katex';
export default {
 title:"Carl’s Notes",url:'https://ai-carl.com',baseUrl:'/notes/',trailingSlash:true,
 i18n:{defaultLocale:'zh-Hans',locales:['zh-Hans']},
 presets:[['classic',{blog:false,docs:{routeBasePath:'/',sidebarPath:'./sidebars.js',remarkPlugins:[math],rehypePlugins:[katex]},theme:{customCss:'./notes.css'}}]],
 themeConfig:{colorMode:{defaultMode:'dark'},navbar:{title:'Carl’s Notes',items:[{href:'https://ai-carl.com/',label:'返回博客',position:'right',target:'_self'}]}}
};

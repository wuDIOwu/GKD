import { defineGkdGlobalGroups } from '@gkd-kit/define';

export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '全局弹窗广告',
    desc: '跳过常见弹窗广告',
    matchTime: 8000,
    actionMaximum: 1,
    resetMatch: 'app',
    rules: [
      {
        key: 0,
        matches: '[text*="跳过"][text.length<10][visibleToUser=true]',
      },
      {
        key: 1,
        matches: '[desc*="跳过"][desc.length<10][visibleToUser=true]',
      },
      {
        key: 2,
        matches: '[text="关闭"][visibleToUser=true]',
      },
      {
        key: 3,
        matches: '[desc="关闭"][visibleToUser=true]',
      },
      {
        key: 4,
        matches: '[text="暂不"][visibleToUser=true]',
      },
      {
        key: 5,
        matches: '[text="以后再说"][visibleToUser=true]',
      },
      {
        key: 6,
        matches: '[text="我知道了"][visibleToUser=true]',
      },
    ],
  },
]);

export const islands = [
  { name: '麦穗岛', areas: ['麦田', '风车', '面包房'], color: '#d99b37', tint: '#fff1d2' },
  { name: '樱见岛', areas: ['锦鲤池', '五重塔', '茶屋'], color: '#cc5980', tint: '#ffe4ed' },
  { name: '椰风湾', areas: ['沙滩', '灯塔', '果汁摊'], color: '#168d8a', tint: '#d0f4e8' },
  { name: '雪松岭', areas: ['冰湖', '雪峰', '木屋'], color: '#387abe', tint: '#d9efff' },
  { name: '流金沙洲', areas: ['绿洲', '尖塔', '集市'], color: '#b55d32', tint: '#ffe4c5' },
  { name: '星月屿', areas: ['水晶花园', '观星台', '魔法小屋'], color: '#8258b7', tint: '#ece2ff' },
  { name: '赛博都市', areas: ['磁轨站', '霓虹塔', '云端街'], color: '#535092', tint: '#53509228' },
  { name: '江南水乡', areas: ['荷塘', '拱桥', '茶楼'], color: '#388379', tint: '#38837928' },
  { name: '蒸汽小镇', areas: ['锅炉房', '钟塔', '工坊'], color: '#ab5831', tint: '#ab583128' },
  { name: '浮空群岛', areas: ['云瀑', '天空殿', '浮台'], color: '#477bd0', tint: '#477bd028' },
  { name: '森林秘境', areas: ['菌菇园', '生命树', '树屋'], color: '#318547', tint: '#31854728' },
  { name: '太空基地', areas: ['发射坪', '空间站', '月面舱'], color: '#4c5993', tint: '#4c599328' },
  { name: '海底世界', areas: ['珊瑚礁', '海底塔', '潜艇港'], color: '#087eaa', tint: '#087eaa28' },
]
export function lastIsland(enabled: number[]) {
  try {
    const id = Number(localStorage.getItem('islet.island'))
    if (enabled.includes(id)) return id
  } catch {}
  return 0
}
// Coastline offsets, width and taper of the individual islands.
export const contours = [
  [0, 1, 0],
  [0.5, 1.01, 0.07],
  [-0.7, 0.96, -0.12],
  [0.2, 0.98, 0.12],
  [-0.28, 1.02, -0.04],
  [0.7, 0.94, 0.13],
  [-0.3, 1.03, 0.1],
  [0.24, 1, -0.12],
  [0.4, 0.97, 0.05],
  [-0.42, 0.94, 0.1],
  [0.36, 1.02, -0.08],
  [-0.1, 0.96, 0.04],
  [0.51, 1, -0.1],
]

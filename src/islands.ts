export const islands = [
  { name: '麦穗岛', areas: ['麦田', '风车', '面包房'], color: '#d99b37', tint: '#fff1d2' },
  { name: '樱见岛', areas: ['锦鲤池', '五重塔', '茶屋'], color: '#cc5980', tint: '#ffe4ed' },
  { name: '椰风湾', areas: ['沙滩', '灯塔', '果汁摊'], color: '#168d8a', tint: '#d0f4e8' },
  { name: '雪松岭', areas: ['冰湖', '雪峰', '木屋'], color: '#387abe', tint: '#d9efff' },
  { name: '流金沙洲', areas: ['绿洲', '尖塔', '集市'], color: '#b55d32', tint: '#ffe4c5' },
  { name: '星月屿', areas: ['水晶花园', '观星台', '魔法小屋'], color: '#8258b7', tint: '#ece2ff' },
]
export function lastIsland() {
  try {
    const id = Number(localStorage.getItem('islet.island'))
    if (Number.isInteger(id) && islands[id]) return id
  } catch {}
  return 0
}
export const wrap = (i: number) => (i + islands.length) % islands.length
// Coastline offsets, width and taper of the individual islands.
export const contours = [
  [0, 1, 0],
  [0.5, 1.01, 0.07],
  [-0.7, 0.96, -0.12],
  [0.2, 0.98, 0.12],
  [-0.28, 1.02, -0.04],
  [0.7, 0.94, 0.13],
]

function job(island: number, name: string, hat: string, coat: string) {
  return { island, name, hat, coat }
}

export const jobs = {
  farmer: job(0, '农夫', '#ffbd32', '#325da5'),
  baker: job(0, '面包师', '#fff1d2', '#ef7353'),
  sailor: job(0, '水手', '#fff7ed', '#376a9b'),
  postman: job(0, '邮差', '#db4335', '#e6553b'),
  gardener: job(0, '园丁', '#ed8d92', '#75ad66'),

  florist: job(1, '花艺师', '#ff87ab', '#cb436c'),
  keeper: job(1, '锦鲤饲育员', '#f5ae50', '#247687'),
  tea: job(1, '茶师', '#96c75d', '#548b52'),
  dancer: job(1, '扇舞伎', '#ea4560', '#774690'),
  lantern: job(1, '提灯匠', '#354979', '#e5523c'),

  lifeguard: job(2, '救生员', '#ef433a', '#ffba22'),
  diver: job(2, '潜水员', '#19babb', '#1d5478'),
  juicer: job(2, '果饮师', '#ffc437', '#f26941'),
  surfer: job(2, '冲浪手', '#17b695', '#fd7058'),
  beacon: job(2, '守塔人', '#ffb822', '#e89923'),

  skier: job(3, '滑雪教练', '#ed454c', '#2663b3'),
  logger: job(3, '伐木工', '#995433', '#c23833'),
  angler: job(3, '冰钓师', '#449cd2', '#20789b'),
  ranger: job(3, '护林员', '#428060', '#39775a'),
  sculptor: job(3, '冰雕师', '#a885ed', '#5953a9'),

  caravan: job(4, '驼队向导', '#fff0c7', '#248e96'),
  spice: job(4, '香料商', '#d03e44', '#e58a26'),
  potter: job(4, '陶艺师', '#38aca1', '#a84a33'),
  explorer: job(4, '考古学家', '#e6b869', '#9c693b'),
  jeweler: job(4, '珠宝匠', '#7548a5', '#374c85'),

  wizard: job(5, '星术师', '#744ac8', '#493498'),
  astronomer: job(5, '观星师', '#324485', '#536aba'),
  alchemist: job(5, '炼金师', '#d45891', '#853982'),
  miner: job(5, '水晶矿工', '#ffae32', '#257780'),
  bard: job(5, '吟游诗人', '#32b5a2', '#256c89'),
}
export type Role = keyof typeof jobs
export function islandRoles(id: number) {
  if (id >= 6) id = [5, 1, 4, 3, 1, 5, 2][id - 6]
  return (Object.keys(jobs) as Role[]).filter(role => jobs[role].island === id)
}

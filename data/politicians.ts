// 柏市議員の実データ（2025年1月時点）
// 出典: https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/
export interface Politician {
  id: string;
  name: string;
  groupOrParty: string;
  links: {
    label: string;
    url: string;
  }[];
}

export const politicians: Politician[] = [
  // 公明党（7人）
  {
    id: 'ogawa_yuriko',
    name: '小川 百合子',
    groupOrParty: '公明党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'komatsu_sachiko',
    name: '小松 幸子',
    groupOrParty: '公明党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'tanaka_susumu',
    name: '田中 晋',
    groupOrParty: '公明党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'tsukamoto_ryutaro',
    name: '塚本 竜太郎',
    groupOrParty: '公明党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'nakajima_takashi',
    name: '中島 俊',
    groupOrParty: '公明党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'hashiguchi_yukio',
    name: '橋口 幸生',
    groupOrParty: '公明党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'hayashi_shinji',
    name: '林 伸司',
    groupOrParty: '公明党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },

  // 柏清風（7人）
  {
    id: 'abiru_yoshiaki',
    name: '阿比留 義顯',
    groupOrParty: '柏清風',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'goto_koichiro',
    name: '後藤 浩一郎',
    groupOrParty: '柏清風',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'sakurada_shintaro',
    name: '桜田 慎太郎',
    groupOrParty: '柏清風',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'sukegawa_tadahiro',
    name: '助川 忠弘',
    groupOrParty: '柏清風',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'tsumuraya_norihito',
    name: '円谷 憲人',
    groupOrParty: '柏清風',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'furukawa_takafumi',
    name: '古川 隆史',
    groupOrParty: '柏清風',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'watanabe_kunihiro',
    name: '渡邉 晋宏',
    groupOrParty: '柏清風',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },

  // みらい構想かしわ（6人）
  {
    id: 'ito_makoto',
    name: '伊藤 誠',
    groupOrParty: 'みらい構想かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'uchida_hiroki',
    name: '内田 博紀',
    groupOrParty: 'みらい構想かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'okada_chika',
    name: '岡田 智佳',
    groupOrParty: 'みらい構想かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'suzuki_seijo',
    name: '鈴木 清丞',
    groupOrParty: 'みらい構想かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'nagayama_tomohito',
    name: '永山 智仁',
    groupOrParty: 'みらい構想かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'watanabe_yuji',
    name: '渡辺 裕二',
    groupOrParty: 'みらい構想かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },

  // 日本共産党（5人）
  {
    id: 'taguchi_yasuhiro',
    name: '田口 康博',
    groupOrParty: '日本共産党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'hirano_koichi',
    name: '平野 光一',
    groupOrParty: '日本共産党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'muto_mitsue',
    name: '武藤 美津江',
    groupOrParty: '日本共産党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'yazawa_hideo',
    name: '矢澤 英雄',
    groupOrParty: '日本共産党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'watabe_kazuko',
    name: '渡部 和子',
    groupOrParty: '日本共産党',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },

  // 市民サイド（3人）
  {
    id: 'hayashi_saeko',
    name: '林 紗絵子',
    groupOrParty: '市民サイド',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'matsumoto_hiromichi',
    name: '松本 寛道',
    groupOrParty: '市民サイド',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'wakasa_tomohiro',
    name: '若狭 朋広',
    groupOrParty: '市民サイド',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },

  // 共創かしわ（3人）
  {
    id: 'sato_hiroshi',
    name: '佐藤 浩',
    groupOrParty: '共創かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'fukumoto_ai',
    name: '福元 愛',
    groupOrParty: '共創かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'yamada_kazuhito',
    name: '山田 一一',
    groupOrParty: '共創かしわ',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },

  // 無所属の会（3人）
  {
    id: 'sakamaki_shigeo',
    name: '坂巻 重男',
    groupOrParty: '無所属の会',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'suenaga_yasubumi',
    name: '末永 康文',
    groupOrParty: '無所属の会',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'murakoshi_makoto',
    name: '村越 誠',
    groupOrParty: '無所属の会',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },

  // 柏エナジー（2人）
  {
    id: 'kamihashi_shihoto',
    name: '上橋 しほと',
    groupOrParty: '柏エナジー',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
  {
    id: 'kitamura_kazuyuki',
    name: '北村 和之',
    groupOrParty: '柏エナジー',
    links: [
      {
        label: '議員名簿',
        url: 'https://www.city.kashiwa.lg.jp/gikaishomu/assembly/gicho/meibo/50.html',
      },
      {
        label: '柏市議会',
        url: 'https://www.city.kashiwa.lg.jp/assembly/index.html',
      },
    ],
  },
];

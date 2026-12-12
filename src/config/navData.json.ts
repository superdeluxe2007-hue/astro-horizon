export interface navLinkItem {
	text: string;
	link: string;
	newTab?: boolean; // adds target="_blank" rel="noopener noreferrer" to link
}

export interface navDropdownItem {
	text: string;
	dropdown: navLinkItem[];
}

export type navItem = navLinkItem | navDropdownItem;

// note: 1 level of dropdown is supported
const navConfig: navItem[] = [
	{
		text: "Enleeについて",
		link: "/about",
	},
	{
		text: "メニュー",
		link: "/menu",
	},
	{
		text: "ランチ",
		link: "/lunch",
	},
	{
		text: "夜カフェ",
		link: "/evening-cafe",
	},
	{
		text: "採用情報",
		link: "/recruit",
	},
	{
		text: "パーティー・お弁当",
		dropdown: [
			{
				text: "貸切・パーティー",
				link: "/portfolio",
			},
			{
				text: "お弁当・オードブル",
				link: "/takeout",
			},
			{
				// ウェディングは MAIA wedding（SALLY）が受ける。外のサイトなので別タブで開く（2026-12-08）
				text: "ウェディング",
				link: "https://www.maia-wedding.jp/",
				newTab: true,
			},
			{
				// 会場だけ借りたい会・80名様までの立食は姉妹店の KOKON。外のサイトなので別タブ（2026-12-13 本人「その案で進めて」）
				text: "レンタルスペース（KOKON）",
				link: "https://kokon-fukuyama.com/",
				newTab: true,
			},
		],
	},
	{
		// 月ごとの会（12月の会・1月の会…）。2026-12-13 本人「今後コンテンツとして継続していきたい」
		text: "イベント",
		link: "/events",
	},
	{
		// 横幅が苦しいので短く。ページ側の見出しは「営業カレンダー」
		text: "カレンダー",
		link: "/calendar",
	},
];

export default navConfig;

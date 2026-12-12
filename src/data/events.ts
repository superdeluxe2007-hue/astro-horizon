/**
 * イベントのページ /events/ の値（2026-12-13 新設）。
 * 本人「今後コンテンツとして継続していきたい」「今から見たい人が見られないのは不親切」。
 * 月ごとの会を1件ずつ足していく。`until` を過ぎた会はページから自動で外れる（ブラウザ側で判定）。
 * 1つのページで済む会は、ここに中身を書く（12月の会）。専用ページがある会は `link` だけ持つ（1月の会 → /january/）。
 * 公開リポジトリなので、お客様・先生のお名前は書かない。
 */
import obanzai66 from "@assets/images/events-2026-12/obanzai-66.jpg";
import flowerImage from "@assets/images/events-2027-01/flower-tulip-091.jpg";
import { JANUARY, JANUARY_EVENTS } from "@/data/events-2027-01";

export interface EventItem {
	id: string;
	/** 小見出し（英字） */
	en: string;
	/** 「12月の会」など */
	label: string;
	title: string[];
	image: ImageMetadata;
	alt: string;
	lead: string[];
	/** 日時・会場・参加費などの表 */
	facts: { k: string; v: string[] }[];
	/** 参加費に含まれるもの 等 */
	includes?: { title: string; items: string[] };
	/** ご予約・当日の案内（1行ずつ） */
	note?: string[];
	/** 専用ページがあればそこへ */
	link?: { href: string; text: string };
	/** この時刻を過ぎたらページから外す */
	until: string;
}

export const EVENTS: EventItem[] = [
	{
		// 正本: LLM Wiki businesses/enlee/event-2026-12-temaki・公式LINE の応答「12月の会」
		// 予約は 12/12 で終了・当日のみ ¥4,000（2026-12-12 本人）。12/19 の夜はパーティーのみの営業（2026-12-13 本人「A」）
		id: "december",
		en: "December 2026",
		label: "12月の会",
		title: ["おばんざい渚の", "手巻き寿司パーティー"],
		image: obanzai66,
		alt: "おばんざいの大皿が並ぶテーブル",
		lead: ["KOKONで好評だった", "「おばんざい渚」が、", "Enleeで手巻き寿司パーティーとして", "復活します。", "お気軽にお越しください。"],
		facts: [
			{ k: "日時", v: ["12月19日（土）", "18:00〜21:00"] },
			{ k: "会場", v: ["Enlee（福山市中央公園内）"] },
			{ k: "参加費", v: ["¥4,000（おひとり様・税込）"] },
		],
		includes: {
			title: "参加費に含まれるもの",
			items: ["手巻き寿司とおでん（なくなり次第終了）", "焼き牡蠣（おひとり様2個まで）", "お好きなドリンク1杯"],
		},
		note: ["ご予約の受付は終了しました。", "当日は18:00〜21:00のお好きな時間に、", "そのままお越しください。", "この夜は、パーティーのみの営業です。"],
		until: "2026-12-19T21:00:00+09:00",
	},
	{
		id: "january",
		en: `January ${JANUARY.year}`,
		label: "1月の会",
		title: ["大人を休む日", "1月の会"],
		image: flowerImage,
		alt: "淡いピンクのチューリップ",
		lead: ["花を束ねる昼、", "キンパを巻く夜、", "ワインを温める夜。", "姉妹店のKOKONで", "3つの会をひらきます。"],
		facts: JANUARY_EVENTS.map((ev) => ({ k: ev.name, v: [ev.short] })),
		note: ["ご予約は、Enleeの公式LINEから。"],
		link: { href: "/january/", text: "1月の会をくわしく見る" },
		until: JANUARY.until,
	},
];

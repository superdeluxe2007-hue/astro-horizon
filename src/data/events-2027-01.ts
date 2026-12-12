/**
 * 1月の会（2027年1月・大人を休む日）。季節限定のページ /january/ の値。
 * 主催は「大人を休む日」、Enlee と KOKON が協力。ご予約は Enlee の公式LINE。
 * 正本は LLM Wiki の businesses/konkatsu/sns-roadmap-2027-01（値を変える時は Wiki と公式LINE の応答メッセージも揃える）。
 * 公開リポジトリなので、お客様のお名前・先生のお名前（ご本人の了承前）は書かない。
 */
import flowerImage from "@assets/images/events-2027-01/flower-tulip-091.jpg";
import kimbapImage from "@assets/images/events-2027-01/kimbap-image.jpg";
import wineImage from "@assets/images/events-2027-01/wine-bottles-282.jpg";

export const JANUARY = {
	year: 2027,
	lineUrl: "https://lin.ee/ngJUcCC",
	venue: "KOKON（福山市明治町2-5）",
	// 最後の会の翌日に「受付終了」の表示へ切り替える
	until: "2027-01-30T23:59:59+09:00",
	heroImage: flowerImage,
};

export const JANUARY_EVENTS = [
	{
		id: "flower",
		en: "FLOWER TABLE",
		vol: "vol.1 — Tulip",
		name: "花の会",
		catch: "ちいさな春を、手のひらに。",
		description:
			"お花の先生と一緒にチューリップをアレンジして、ひと足早い春をおうちへ持ち帰る会です。おひとりでも、お花がはじめての方も、どうぞお気軽に。",
		dates: ["1月15日（金）10:30〜", "1月16日（土）10:30〜"],
		price: "¥6,000（税込）",
		capacity: "各日16名様まで（6名様から開催）",
		who: "",
		keyword: "花の会",
		image: flowerImage,
		alt: "淡いピンクのチューリップ",
		imageNote: "",
	},
	{
		id: "kimbap",
		en: "KIMBAP",
		vol: "",
		name: "キンパの会",
		catch: "キンパを巻いて、乾杯しよう。",
		description:
			"キンパ（韓国の海苔巻き）を自分で巻いて、スパークリングワインで乾杯する少人数の会です。手を動かしながらなので、はじめての人とも自然に話せます。",
		dates: ["1月22日（金）19:00〜", "1月23日（土）15:00〜"],
		price: "男性 ¥6,500／女性 ¥4,500（税込）",
		capacity: "各回 男女8名様ずつ（6名様から開催）",
		who: "30代・40代のシングルの方",
		keyword: "キンパ",
		image: kimbapImage,
		alt: "テーブルでキンパを巻く人たち",
		imageNote: "画像はイメージです",
	},
	{
		id: "wine",
		en: "WINE TABLE",
		vol: "vol.1 — Hot Wine",
		name: "ワインの会",
		catch: "あったかい一杯で、ゆるっと乾杯。",
		description:
			"ソムリエと一緒に、ホットワインをつくる夜です。卓ごとに温めて、乾杯。軽食とドリンクが付いています。ワインのこと、知らなくて大丈夫です。",
		dates: ["1月30日（土）18:00〜"],
		price: "男性 ¥6,500／女性 ¥4,500（税込）",
		capacity: "16名様まで（6名様から開催）",
		who: "30代以上のシングルの方",
		keyword: "ワイン",
		image: wineImage,
		alt: "木のテーブルに並んだ赤ワインのボトル",
		imageNote: "",
	},
];

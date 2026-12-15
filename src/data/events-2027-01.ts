/**
 * 1月の会（2027年1月・大人を休む日）。季節限定のページ /january/ の値。
 * 主催は「大人を休む日」、Enlee と KOKON が協力。ご予約はフォーム、ご質問・変更・キャンセルは Enlee の公式LINE。
 * 正本は LLM Wiki の businesses/konkatsu/sns-roadmap-2027-01（値を変える時は Wiki と公式LINE の応答メッセージも揃える）。
 * 公開リポジトリなので、お客様のお名前・先生のお名前（ご本人の了承前）は書かない。
 * ワインの会の宮岡 瞳さんは了承済み（2026-12-14 本人「宮岡さんには許可を取っています」）。
 * formUntil を過ぎた会は、その会のボタンだけ「受付終了」に変わる（ブラウザ側で判定）。
 */
import flowerImage from "@assets/images/events-2027-01/flower-tulip-091.jpg";
import kimbapImage from "@assets/images/events-2027-01/kimbap-image.jpg";
import wineImage from "@assets/images/events-2027-01/wine-bottles-282.jpg";

export const JANUARY = {
	year: 2027,
	lineUrl: "https://lin.ee/ngJUcCC",
	// ご予約フォーム（2026-12-14 本人「1月会の予約フォームを整えて」→「はい、進めて」）。会ごとに設問が分かれる1本
	formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdK1PZs4SRMKX1wJKCNp-OxUT_vU0k-os05YBx3LsHFta94g/viewform",
	// 主催「大人を休む日」の Instagram（会の様子・次の会のお知らせ）
	instagramUrl: "https://www.instagram.com/otona.off.hiroshima/",
	instagramHandle: "@otona.off.hiroshima",
	venue: "KOKON（福山市明治町2-5）",
	venueName: "KOKON",
	venueAddress: "福山市明治町2-5",
	mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E5%B1%B1%E5%B8%82%E6%98%8E%E6%B2%BB%E7%94%BA2-5",
	// 2026-12-15 本人「駅から徒歩12分」。駐車場は KOKON の記録（2026-08-09 本人確認: 建物1階が有料のコインパーキング・KOKON専用ではない）
	access: ["福山駅から徒歩12分", "建物の1階に、コインパーキング（有料）があります"],
	// 2026-12-15 本人「支払いは現金、PayPay のみ」
	payment: ["当日、会場でお支払いください", "現金・PayPay のみ"],
	// トップのお知らせ枠を出し始める日（2026-12-13 本人「もう載せてもいい」で 12/18 から前倒し）
	noticeFrom: "2026-12-13T00:00:00+09:00",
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
		catch: ["ちいさな春を、", "手のひらに。"],
		// 2026-12-15 マームさんの返事（カゴに生けるアレンジ・手ぶら）と本人「時間は一応1時間半」
		description: ["チューリップをカゴに生ける、", "フラワーアレンジメントの会です。", "お花の先生と一緒に生けて、", "ひと足早い春を", "そのままおうちへ持ち帰れます。", "持ち物はいりません。", "手ぶらでどうぞ。", "おひとりでも、", "お花がはじめての方も、", "どうぞお気軽に。"],
		dates: ["1月15日（金）10:30〜", "1月16日（土）10:30〜", "（各日 約1時間半）"],
		short: "1/15（金）・16（土）",
		price: ["¥6,000（税込）"],
		capacity: ["各日16名様まで", "6名様から開催します"],
		who: [] as string[],
		lottery: [] as string[],
		// 2026-12-15 HP の点検で追加。先着順で、締切の日は決めていない
		order: ["先着順です", "定員になり次第、受付を終えます"],
		formLabel: "フォームで予約する",
		// 最後の回（1/16 10:30）が始まったら受付終了
		formUntil: "2027-01-16T10:30:00+09:00",
		keyword: "花の会",
		formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdK1PZs4SRMKX1wJKCNp-OxUT_vU0k-os05YBx3LsHFta94g/viewform",
		image: flowerImage,
		alt: "淡いピンクのチューリップ",
		imageNote: "",
	},
	{
		id: "kimbap",
		en: "KIMBAP",
		vol: "",
		name: "キンパの会",
		catch: ["キンパを巻いて、", "乾杯しよう。"],
		description: ["キンパ（韓国の海苔巻き）を", "自分で巻いて、", "スパークリングワインで", "乾杯する少人数の会です。", "スンドゥブもお出しします。", "スパークリング以外の飲み物も", "ご準備しています。", "飲み放題となっております。", "手を動かしながらなので、", "はじめての人とも", "自然に話せます。", "おひとりでも、", "どうぞお気軽に。"],
		dates: ["1月22日（金）19:00〜", "1月23日（土）15:00〜", "（各回 約2時間）"],
		short: "1/22（金）・23（土）",
		price: ["男性 ¥6,500（税込）", "女性 ¥4,500（税込）"],
		capacity: ["各回 男女8名様ずつ", "6名様から開催します"],
		who: ["30代・40代の", "シングルの方"],
		// 2026-12-15 抽選制に（締切は各回の3日前の 23:59・結果は翌日にメール）
		lottery: ["抽選制です", "男女の人数をそろえて選びます", "1月22日の回　1月19日（火）23:59まで", "1月23日の回　1月20日（水）23:59まで", "結果は締切の翌日に、メールでお知らせします"],
		order: [] as string[],
		formLabel: "フォームで申し込む",
		// 2つ目の回（1/23）の締切を過ぎたら受付終了
		formUntil: "2027-01-20T23:59:59+09:00",
		keyword: "キンパ",
		formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdK1PZs4SRMKX1wJKCNp-OxUT_vU0k-os05YBx3LsHFta94g/viewform",
		image: kimbapImage,
		alt: "テーブルでキンパを巻く人たち",
		imageNote: "画像はイメージです",
	},
	{
		id: "wine",
		en: "WINE TABLE",
		vol: "vol.1 — Hot Wine",
		name: "ワインの会",
		catch: ["ホットワインをつくって、", "乾杯しよう。"],
		// 2026-12-15 本告知（12/18 案A）に合わせた。「卓ごと」→「テーブルのみんなで」・飲み物の書き方
		description: ["ワインにスパイスや果物を入れて、", "温めて、", "テーブルのみんなで乾杯する夜です。", "教えてくれるのは、", "ソムリエの宮岡 瞳さん。", "ワインのこと、", "知らなくて大丈夫です。", "軽食付きで、", "ホットワイン以外の飲み物も", "ご準備しています。", "おひとりでも、", "どうぞお気軽に。"],
		dates: ["1月30日（土）18:00〜", "（約2時間）"],
		short: "1/30（土）",
		price: ["男性 ¥6,500（税込）", "女性 ¥4,500（税込）"],
		capacity: ["16名様まで", "6名様から開催します"],
		who: ["20代・30代の", "シングルの方"],
		lottery: ["抽選制です", "男女の人数をそろえて選びます", "締切　1月27日（水）23:59まで", "結果は1月28日（木）に、メールでお知らせします"],
		order: [] as string[],
		formLabel: "フォームで申し込む",
		formUntil: "2027-01-27T23:59:59+09:00",
		keyword: "ワイン",
		// ワインの会が選ばれた状態で開く
		formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdK1PZs4SRMKX1wJKCNp-OxUT_vU0k-os05YBx3LsHFta94g/viewform?usp=pp_url&entry.1134427670=%E3%83%AF%E3%82%A4%E3%83%B3%E3%81%AE%E4%BC%9A%E3%80%801%E6%9C%8830%E6%97%A5%EF%BC%88%E5%9C%9F%EF%BC%8918%3A00%E3%80%9C",
		image: wineImage,
		alt: "木のテーブルに並んだ赤ワインのボトル",
		imageNote: "",
	},
];

/**
 * イベントのページ /events/ の値（2026-12-13 新設・同日 会ごとに作り直し）。
 * 本人「今後コンテンツとして継続していきたい」「インスタで使ったトップの画像をメインにして、何枚かスクロールできるように」
 *   「紹介文が短すぎて、結局どんな会かわからない」。
 * 1つの会＝1件。`until` を過ぎた会はページから自動で外れる（ブラウザ側で判定）。次の会は EVENTS に1件足すだけ。
 * 画像は Instagram の告知と同じもの（1枚目＝トップ）。元は LLM Wiki の raw/ 配下（各件のコメントに出どころ）。
 * 文は告知の本文と、本人・先生との打ち合わせで決まったことだけで書く（決まっていないことは書かない）。
 * 「協力 Enlee・KOKON」は出さない（2026-12-13 本人「Enlee と KOKON が協力しています、の文章はなしに」）。
 * キンパ・ワインは「恋活」と書く（2026-12-14 本人「ワインの恋活としてみて」。12/5 の「恋活の表記をやめる」を変えた）。
 * 公開リポジトリなので、お客様・先生のお名前は書かない。
 */
import temaki1 from "@assets/images/events/temaki/1-top.jpg";
import temaki2 from "@assets/images/events/temaki/2-noren.jpg";
import temaki3 from "@assets/images/events/temaki/3-obanzai.jpg";
import temaki4 from "@assets/images/events/temaki/4-ohachi.jpg";
import temaki5 from "@assets/images/events/temaki/5-nigiwai.jpg";
import temaki6 from "@assets/images/events/temaki/6-kanban.jpg";
import flower1 from "@assets/images/events/flower/1-top.jpg";
import flower2 from "@assets/images/events/flower/2-photo.jpg";
import flower3 from "@assets/images/events/flower/3-photo.jpg";
import flower4 from "@assets/images/events/flower/4-annai.jpg";
import kimbap1 from "@assets/images/events/kimbap/1-top.jpg";
import kimbap2 from "@assets/images/events/kimbap/2-konnakai.jpg";
import wine1 from "@assets/images/events/wine/1-top.jpg";
import wine2 from "@assets/images/events/wine/2-annai.jpg";
import wine3 from "@assets/images/events/wine/3-photo.jpg";

export const EVENTS_LINE_URL = "https://lin.ee/ngJUcCC";

export interface EventItem {
	id: string;
	/** 「12月の会」「1月の会」 */
	month: string;
	/** 小見出し（英字） */
	en: string;
	title: string[];
	catch?: string[];
	/** 1枚目が Instagram のトップ。横にめくれる */
	images: { src: ImageMetadata; alt: string }[];
	/** 画像の右下に出す注記（生成画像・昔の写真など） */
	imageNote?: string;
	/** 紹介文。1段落＝1要素、段落の中は句ごとの塊 */
	body: string[][];
	/** 「こんな会です」 */
	points?: string[];
	facts: { k: string; v: string[] }[];
	includes?: { title: string; items: string[] };
	/** ご予約・当日の案内 */
	howto: string[];
	/** 公式LINEで送る言葉（予約を受けている会だけ） */
	keyword?: string;
	/** 予約フォーム（フォームで受けている会だけ）。formUntil を過ぎるとボタンを隠す */
	formUrl?: string;
	/** フォームのボタンの文（無ければ「フォームで予約する」）。抽選の会は「フォームで申し込む」 */
	formLabel?: string;
	formUntil?: string;
	host?: string;
	until: string;
}

export const EVENTS: EventItem[] = [
	{
		// 正本: LLM Wiki businesses/enlee/event-2026-12-temaki・公式LINE の応答「12月の会」
		// 画像・文: raw/businesses/enlee/self-events-2026-27/投稿セット/よっしー版・キャプション_よっしー版.txt（Instagram に投稿済み）
		// 予約は 12/12 で終了・当日のみ ¥4,000（2026-12-12 本人）→ 2026-12-14 本人「再開する（¥3,500・12/18まで）」でフォームの受付を再開。
		// 12/19 の夜はパーティーのみの営業（2026-12-13 本人「A」）
		id: "temaki",
		month: "12月の会",
		en: "December 2026",
		title: ["おばんざい渚の", "手巻き寿司パーティー"],
		images: [
			{ src: temaki1, alt: "おばんざい渚の手巻き寿司パーティーの告知。12月19日（土）18時〜21時、会場Enlee" },
			{ src: temaki2, alt: "「渚」ののれんの前に立つスタッフ" },
			{ src: temaki3, alt: "大皿に盛ったおばんざい" },
			{ src: temaki4, alt: "鉢に盛ったおばんざいが並ぶカウンター" },
			{ src: temaki5, alt: "おばんざいを囲んでにぎわう店内" },
			{ src: temaki6, alt: "「福おばんざい 渚」の立て看板" },
		],
		imageNote: "写真は、KOKONで開いていた頃の「おばんざい渚」です",
		body: [
			["KOKONで好評だった", "「おばんざい渚」が、", "Enleeで手巻き寿司パーティーとして", "復活します。"],
			["海苔を首から下げて、", "好きなところで巻く。", "焼き牡蠣とおでん、", "日本酒の熱燗もご用意して、", "半スタンディングで楽しむ、", "小さな忘年会です。"],
		],
		facts: [
			{ k: "日時", v: ["12月19日（土）", "18:00〜21:00"] },
			{ k: "会場", v: ["Enlee（福山市中央公園内）"] },
			{ k: "参加費", v: ["ご予約 ¥3,500（12月18日（金）まで）", "当日 ¥4,000（おひとり様・税込）"] },
		],
		includes: {
			title: "参加費に含まれるもの",
			items: ["手巻き寿司とおでん（なくなり次第終了）", "焼き牡蠣（おひとり様2個まで）", "お好きなドリンク1杯"],
		},
		howto: ["ご予約は12月18日（金）まで、", "フォームで承ります。", "当日は、ご予約なしでも", "18:00〜21:00のお好きな時間に", "お越しください。", "この夜は、パーティーのみの営業です。"],
		formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfMISgyodE5OVWmQtVcuBcDAELvPF6_IageLFP6cAt07bXDng/viewform",
		formUntil: "2026-12-18T23:59:59+09:00",
		until: "2026-12-19T21:00:00+09:00",
	},
	{
		// 正本: LLM Wiki businesses/enlee/flower-workshop-2027・businesses/konkatsu/sns-roadmap-2027-01
		// 画像・文: raw/businesses/enlee/flower-workshop-2027/out/joint_*（12/14 の本告知のカルーセル4枚）・本文_本告知_2026-12-14.md
		// 終わりの時刻 12:00 は本人がスタッフへ送った文「終わりは12:00の予定」（2026-12-13）から
		id: "flower",
		month: "1月の会",
		en: "Flower Table vol.1 — Tulip",
		title: ["花の会"],
		catch: ["ちいさな春を、", "手のひらに。"],
		images: [
			{ src: flower1, alt: "FLOWER TABLE 花の会の告知。2027年1月15日・16日、チューリップをカゴに生けるアレンジ" },
			{ src: flower2, alt: "テーブルに飾られたチューリップと春の花" },
			{ src: flower3, alt: "淡いピンクのチューリップ" },
			{ src: flower4, alt: "花の会のご案内。日にち、時間（約1時間半）、会場、内容、持ち物なし、参加費、人数" },
		],
		body: [
			["1月に、花の会をひらきます。", "今回のお花は、チューリップ。"],
			["チューリップをカゴに生ける、", "フラワーアレンジメントの会です。"],
			["お花の先生と一緒に生けて、", "ひと足早い春を", "そのままおうちへ持ち帰れます。"],
			["持ち物はいりません。", "手ぶらでどうぞ。"],
			["おひとりでも、", "お花がはじめての方も、", "どうぞお気軽に。"],
		],
		// 終わりの時刻は告知に書かない（2026-12-12 本人）
		// 2026-12-15 マームさんの返事: カゴに生けるアレンジ・持ち物なし・1時間（告知は本人「約1時間半」）
		points: ["先生と一緒に、チューリップをカゴに生けます", "生けたお花は、そのまま持ち帰れます", "持ち物はいりません（手ぶらでどうぞ）", "おひとりでも、はじめての方も大丈夫です"],
		facts: [
			{ k: "日時", v: ["1月15日（金）10:30〜", "1月16日（土）10:30〜", "（各日 約1時間半）"] },
			{ k: "会場", v: ["KOKON（福山市明治町2-5）", "福山駅から徒歩12分", "建物の1階に、コインパーキング（有料）があります"] },
			{ k: "持ち物", v: ["なし（手ぶらでどうぞ）"] },
			{ k: "参加費", v: ["¥6,000（税込）"] },
			{ k: "お支払い", v: ["当日、会場で", "現金・PayPay のみ"] },
			{ k: "人数", v: ["各日16名様まで", "（6名様から開催）"] },
			{ k: "受付", v: ["先着順です", "定員になり次第、受付を終えます"] },
		],
		howto: ["ご予約は、下のフォームから。"],
		keyword: "花の会",
		formUntil: "2027-01-16T10:30:00+09:00",
		formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdK1PZs4SRMKX1wJKCNp-OxUT_vU0k-os05YBx3LsHFta94g/viewform",
		host: "主催 大人を休む日",
		until: "2027-01-16T12:00:00+09:00",
	},
	{
		// 正本: LLM Wiki businesses/konkatsu/event-2027-01-fukuyama・sns-roadmap-2027-01
		// 画像・文: raw/businesses/konkatsu/otona-off-hiroshima-2027-01/kimbap-top/v2/out/本告知/（12/16 の本告知・生成画像）
		id: "kimbap",
		month: "1月の会",
		en: "Kimbap",
		title: ["キンパの会"],
		catch: ["キンパを巻いて、", "乾杯しよう。"],
		images: [
			{ src: kimbap1, alt: "キンパの会の告知。1月22日（金）19時〜、1月23日（土）15時〜" },
			{ src: kimbap2, alt: "キンパの会のご案内。好きな具を選んでキンパを自分で巻き、スパークリングワインで乾杯。スンドゥブ付き、ほかの飲み物も飲み放題" },
		],
		imageNote: "画像はイメージです",
		body: [
			["福山のお店で、", "キンパ（韓国の海苔巻き）を", "自分で巻いて、", "スパークリングワインで乾杯する、", "少人数の恋活です。", "スンドゥブもお出しします。", "スパークリング以外の飲み物も", "ご準備しています。", "飲み放題となっております。"],
			["手を動かしながらなので、", "はじめての人とも", "自然に話せます。"],
		],
		points: ["好きな具を選んで、キンパを自分で巻きます", "巻けたら、スパークリングワインで乾杯", "スンドゥブもお出しします", "スパークリング以外の飲み物もご準備しています（飲み放題）", "男女8名様ずつの少人数です"],
		facts: [
			{ k: "日時", v: ["1月22日（金）19:00〜", "1月23日（土）15:00〜", "（各回 約2時間）"] },
			{ k: "会場", v: ["KOKON（福山市明治町2-5）", "福山駅から徒歩12分", "建物の1階に、コインパーキング（有料）があります"] },
			{ k: "参加費", v: ["男性 ¥6,500（税込）", "女性 ¥4,500（税込）"] },
			{ k: "お支払い", v: ["当日、会場で", "現金・PayPay のみ"] },
			{ k: "人数", v: ["各回 男女8名様ずつ", "（6名様から開催）"] },
			{ k: "対象", v: ["30代・40代のシングルの方"] },
			// 2026-12-15 抽選制に（コウメイさんの助言・本人決定）。締切は各回の3日前の 23:59
			{ k: "抽選", v: ["抽選制です", "男女の人数をそろえて選びます", "1月22日の回　1月19日（火）23:59まで", "1月23日の回　1月20日（水）23:59まで", "結果は締切の翌日にメールでお知らせします"] },
		],
		howto: ["お申し込みは、下のフォームから。"],
		formLabel: "フォームで申し込む",
		keyword: "キンパ",
		formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdK1PZs4SRMKX1wJKCNp-OxUT_vU0k-os05YBx3LsHFta94g/viewform",
		host: "主催 大人を休む日",
		formUntil: "2027-01-20T23:59:59+09:00",
		until: "2027-01-23T17:00:00+09:00",
	},
	{
		// 正本: LLM Wiki businesses/konkatsu/wine-night-2027-02-miyaoka（その13・12/12 の打ち合わせで決まった中身）
		// 画像・文: raw/businesses/konkatsu/hotwine-cookie-2027/sns-2027-01-30/out/vol01_top_282・vol01_2_ご案内・img/356（12/18 の本告知）
		id: "wine",
		month: "1月の会",
		en: "Wine Table vol.1 — Hot Wine",
		title: ["ワインの会"],
		catch: ["ホットワインをつくって、", "乾杯しよう。"],
		images: [
			{ src: wine1, alt: "WINE TABLE ワインの会の告知。2027年1月30日（土）18時〜" },
			{ src: wine2, alt: "ワインの会のご案内。日にち、時間、会場、内容、対象、参加費" },
			{ src: wine3, alt: "灯りのともる夜のKOKONの店内" },
		],
		body: [
			["ソムリエの宮岡 瞳さんと一緒に、", "ホットワインをつくる夜をひらきます。"],
			["スパイスや果物を混ぜて、", "温めて、テーブルのみんなで乾杯。"],
			["手を動かしながらなので、", "はじめての人とも自然に話せる、", "少人数のワインの恋活です。"],
			["ワインのこと、", "知らなくて大丈夫です。"],
		],
		// 告知では「おつまみ付き」ではなく「軽食付き」（2026-12-12 本人）
		points: ["6名様ほどのテーブルに分かれて、みんなでつくります", "レシピをお渡しするので、おうちでもつくれます", "軽食付きで、ホットワイン以外の飲み物もご準備しています"],
		facts: [
			{ k: "日時", v: ["1月30日（土）18:00〜", "（約2時間）"] },
			{ k: "会場", v: ["KOKON（福山市明治町2-5）", "福山駅から徒歩12分", "建物の1階に、コインパーキング（有料）があります"] },
			{ k: "参加費", v: ["男性 ¥6,500（税込）", "女性 ¥4,500（税込）"] },
			{ k: "お支払い", v: ["当日、会場で", "現金・PayPay のみ"] },
			{ k: "人数", v: ["16名様まで", "（6名様から開催）"] },
			{ k: "対象", v: ["20代・30代のシングルの方"] },
			// 2026-12-15 抽選制に（コウメイさんの助言・本人決定）
			{ k: "抽選", v: ["抽選制です", "男女の人数をそろえて選びます", "締切　1月27日（水）23:59まで", "結果は1月28日（木）にメールでお知らせします"] },
		],
		howto: ["お申し込みは、下のフォームから。"],
		formLabel: "フォームで申し込む",
		keyword: "ワイン",
		formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdK1PZs4SRMKX1wJKCNp-OxUT_vU0k-os05YBx3LsHFta94g/viewform?usp=pp_url&entry.1134427670=%E3%83%AF%E3%82%A4%E3%83%B3%E3%81%AE%E4%BC%9A%E3%80%801%E6%9C%8830%E6%97%A5%EF%BC%88%E5%9C%9F%EF%BC%8918%3A00%E3%80%9C",
		host: "主催 大人を休む日",
		formUntil: "2027-01-27T23:59:59+09:00",
		until: "2027-01-30T23:59:59+09:00",
	},
];

/**
 * 店内メニューの一覧（/menu）。
 * 🔴 メニューのページの表示と、Menu 構造化データの両方をこのファイルから作る。値段はここだけを直す。
 *
 * 値段の正本: レジ（USEN）。2026-10-21 の改定後。
 *   照合元: LLM-wiki raw/businesses/enlee/menu-price-2026-10-21/regi-current-00004.csv（10/21 17:28 取得）
 *           ＋ 同フォルダ usen-regi-worklist.md（サラダランチ ¥1,640・ポテト ¥715 据え置き・アイス ダブル追加・
 *             ホットチョコレートへ改称・クラブハウスサンドとかぼちゃのチーズケーキは無し）
 * 載せていないもの（理由）:
 *   - ホールケーキ（2026-11-09 受付停止）／苺のフレンチトースト（春の季節商品）／ストロベリーカスタードパイ（掲載未決）
 *   - ボトルワインの値段（紙のメニューと未照合）
 * 🔺 値段・提供の確認待ちで外している: 季節のパフェ（いちごパフェは値段が決まり次第）
 *    2026-12-02 USEN 管理画面の現行メニューブックで照合のうえ戻した: シュークリーム ¥400（本人「¥400で」）／
 *    フライドポテト ¥715・グラスワイン（赤・白）¥770（本人「HP は全部載せる」案に OK）。
 *    シュークリームは 2026-12-02 本人「¥400で」＋レジ（USEN 店内 ¥400）を確認して戻した
 */
export interface MenuItem {
	name: string;
	price: number; // 税込の円
	description?: string;
	note?: string; // 値段の横に添える短い補足
}

export interface MenuSection {
	id: string;
	title: string; // 日本語の見出し
	titleEn: string;
	hours?: string; // 提供時間
	lead?: string;
	items: MenuItem[];
	footnote?: string;
	/** 詰めた並べ方（説明なしの短い行・PCは2列）。ドリンク・アルコールに使う */
	compact?: boolean;
}

export const MENU: MenuSection[] = [
	{
		id: "lunch",
		title: "ランチ",
		titleEn: "Lunch",
		hours: "11:00〜14:00（L.O.14:00）",
		items: [
			{
				name: "Enlee食堂のおばんざい定食",
				price: 1550,
				description:
					"瀬戸内の旬を使った日替わりのおばんざいと、温かいお味噌汁。ごはんは雑穀米・白ごはんからお選びいただけます。",
			},
			{
				name: "自家製鶏ハムとアボカドの農園サラダランチ",
				price: 1640,
				description: "はっとりオーガニックの野菜に、塩麹に漬けた自家製の鶏ハムを合わせました。",
			},
			{
				name: "オムライスランチ 〜半熟卵のデミグラスソース〜",
				price: 1550,
				description: "世羅高原産のコスモス卵と、自家製のデミグラスソース。",
			},
			{
				name: "ピザランチ（ピザ・マルゲリータ）",
				price: 1600,
				description: "ご注文を受けてから焼き上げます。",
			},
		],
		footnote: "ドリンクセットは＋¥385（コーヒー・紅茶・カフェラテ・アップルジュース・オレンジジュース）。",
	},
	{
		id: "sweets",
		title: "スイーツ",
		titleEn: "Sweets",
		hours: "11:00〜21:00（L.O.20:00）",
		items: [
			{
				name: "シュークリーム",
				price: 400,
				description:
					"毎朝焼き上げるサクサクのクッキーシュー。バニラビーンズ入りのカスタードは、ご注文をいただいてからお詰めします。",
			},
			{ name: "季節のフルーツタルト", price: 720 },
			{ name: "ガトーショコラ", price: 650 },
			{
				name: "アイスクリーム ダブル",
				price: 580,
				description: "バニラ・ショコラ・ピスタチオから2つお選びください。",
			},
			// 🔺 季節のパフェ（モンブラン）¥1,580 は、提供中かの確認待ちで外している
			{
				name: "フォンティーヌブロー（フロマージュブラン）",
				price: 1680,
				description: "季節のフルーツを添えて。",
			},
		],
	},
	{
		id: "french-toast",
		title: "フレンチトースト",
		titleEn: "Brioche French Toast",
		hours: "11:00〜21:00（L.O.20:00）",
		lead: "福山市のパン屋「タートル」さんに特注で仕込んでいただいているブリオッシュを使っています。",
		items: [
			{ name: "クラシックフレンチトースト", price: 850 },
			{ name: "林檎とシナモンのフレンチトースト", price: 1380 },
			{ name: "ショコラバナナナッツのフレンチトースト", price: 1360 },
			{
				name: "ミックスベリーのフレンチトースト",
				price: 1490,
				description: "数種のベリーと冷たいバニラアイスを、ふんわりブリオッシュに。",
			},
		],
	},
	{
		id: "food",
		title: "お食事",
		titleEn: "Food",
		hours: "14:00〜21:00（L.O.20:00）",
		items: [
			{
				name: "夜ご飯プレート",
				price: 1780,
				note: "17:00から",
				description: "旬の野菜と日替わりのおばんざいを盛り合わせた、夜のプレートです。",
			},
			{ name: "半熟卵のデミグラスソースのオムライス", price: 1300 },
			{ name: "ピザ・マルゲリータ", price: 1600 },
			{ name: "自家製鶏ハムのシーザーサラダ", price: 1210 },
			{ name: "フライドポテト", price: 715 },
		],
	},
	{
		id: "kids",
		title: "キッズメニュー",
		titleEn: "Kids",
		lead: "小学生以下のお子様向けです。",
		items: [
			{ name: "キッズオムライス", price: 770 },
			{ name: "キッズカレーライス", price: 715 },
			{ name: "フライドポテト", price: 715 },
			{ name: "ライス", price: 220 },
			{ name: "キッズジュース（アップル・オレンジ）", price: 330 },
		],
	},
	// 🍹 ドリンク・アルコールは代表的な品だけ載せる（2026-12-13 本人「少し絞って。ただただ長いページになるのは嫌」）。
	//    全品はレジ（USEN）と店内のメニュー。季節で入れ替えるときは、この2つの items だけを直す。
	//    外した品: オレンジアイスティー¥680・林檎のシードル¥650・ジンジャーエール¥550・コーラ¥550・
	//             ジントニック・カシスオレンジ（各¥700）。値段は 2026-12-02 の照合のまま
	{
		id: "drink",
		title: "ドリンク",
		titleEn: "Drink",
		compact: true,
		items: [
			{ name: "コーヒー", price: 520 },
			{ name: "紅茶", price: 520 },
			{ name: "カフェラテ", price: 600 },
			{ name: "ホットチョコレート", price: 680 },
			{ name: "レモネード", price: 680 },
			{ name: "クリームソーダ", price: 680 },
			{ name: "スムージー（ベリー・マンゴー）", price: 700 },
			{ name: "ジュース（アップル・オレンジ）", price: 550 },
		],
		footnote: "このほかのドリンクは、店内のメニューでご覧ください。",
	},
	{
		id: "alcohol",
		title: "アルコール",
		titleEn: "Alcohol",
		compact: true,
		items: [
			{ name: "ビール（HEARTLAND）", price: 720 },
			{ name: "グラスワイン（赤・白）", price: 770 },
			{ name: "サングリア", price: 800 },
			{ name: "ハイボール・サワー", price: 700 },
		],
		footnote: "ボトルワインもご用意しています。",
	},
];

/** ¥1,550 の形にする（表記ルール: 半角¥・3桁区切り） */
export const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

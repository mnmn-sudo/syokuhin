const STORAGE_KEY = `applied_food_science_ox_state_v1`;

const ROUNDS_META = [
  { round: 1, title: `食の歴史・栄養素`, note: `問12・13の計算問題は多肢選択のため除外` },
  { round: 2, title: `肉・魚・乳・穀類のタンパク質`, note: `全10問` },
  { round: 3, title: `食品加工・乳化・乾燥・褐変`, note: `全10問` },
  { round: 4, title: `製品開発・品質管理・殺菌`, note: `全15問` },
  { round: 5, title: `おいしさ・味覚・うま味`, note: `全10問` },
  { round: 6, title: `物性・コロイド・酵素・香気`, note: `全15問` },
  { round: 7, title: `食料問題・フードロス・先端技術`, note: `全15問` }
];

const QUESTIONS = [
  // 第1回 課題 (13問)
  {
    id: `R1-Q1`, round: 1, num: 1, topic: `食の歴史・調理`,
    text: `50万年前の「火」の利用と人類が利用できる食材の拡大には明確な関係はなかった。`,
    answer: false,
    explanation: `火の利用（加熱調理）により、デンプンやタンパク質の消化性向上、有害物質の無毒化・殺菌が可能となり、人類が利用できる食材の範囲は大きく拡大しました。`
  },
  {
    id: `R1-Q2`, round: 1, num: 2, topic: `食の歴史・保存`,
    text: `食料の保存の必要性は、農耕や牧畜等の食料確保手段の進展に伴い増加した。`,
    answer: true,
    explanation: `農耕や牧畜により定住や季節的な収穫が可能になると、収穫期以外の食料確保や余剰食料の保管のために保存技術の必要性が大きく高まりました。`
  },
  {
    id: `R1-Q3`, round: 1, num: 3, topic: `日本の食生活`,
    text: `1960年代の日本では、いわゆる中食はほとんどなかった。`,
    answer: true,
    explanation: `1960年代の日本では家庭内での調理（内食）が中心であり、現在のような惣菜や弁当を購入して家庭で食べる「中食」はまだほとんど普及していませんでした。`
  },
  {
    id: `R1-Q4`, round: 1, num: 4, topic: `食の歴史・調理`,
    text: `調理は、「道具の活用」に次いで人類が発見した第二の偉大な革命である。`,
    answer: false,
    explanation: `人類史における食の転換点として火の利用や農耕などが挙げられますが、「道具の活用に次ぐ第二の偉大な革命が調理である」という位置づけは誤りです。`
  },
  {
    id: `R1-Q5`, round: 1, num: 5, topic: `基礎栄養学`,
    text: `食物繊維は、5大栄養素の一つである。`,
    answer: false,
    explanation: `5大栄養素は「炭水化物（糖質）・脂質・タンパク質・ビタミン・ミネラル」です。食物繊維は「第6の栄養素」と呼ばれることはありますが、5大栄養素には含まれません。`
  },
  {
    id: `R1-Q6`, round: 1, num: 6, topic: `タンパク質・発酵`,
    text: `ヨーグルトはタンパク質の等電点沈殿を利用している。`,
    answer: true,
    explanation: `乳酸菌が産生する乳酸によって牛乳のpHが下がり、カゼインの等電点（約pH 4.6）に近づくことで電荷を失い、等電点沈殿（酸凝固）してゲル化します。`
  },
  {
    id: `R1-Q7`, round: 1, num: 7, topic: `アミノ酸`,
    text: `タンパク質を構成するアミノ酸のうち、分岐鎖アミノ酸は、4種類ある。`,
    answer: false,
    explanation: `分岐鎖アミノ酸（BCAA）は、バリン（Val）、ロイシン（Leu）、イソロイシン（Ile）の3種類です。`
  },
  {
    id: `R1-Q8`, round: 1, num: 8, topic: `アミノ酸スコア`,
    text: `白米のアミノ酸スコアは、ジャガイモより低い。`,
    answer: true,
    explanation: `白米は第一制限アミノ酸がリシンであり、アミノ酸スコアはジャガイモよりも低い値となります。`
  },
  {
    id: `R1-Q9`, round: 1, num: 9, topic: `脂質の構造`,
    text: `トリグリセリドは、3分子の脂肪酸が1分子のグリセリンとエステル結合をしている。`,
    answer: true,
    explanation: `中性脂肪（トリグリセリド／トリアシルグリセロール）は、1分子のグリセリンの3つのヒドロキシ基（–OH）に3分子の脂肪酸がエステル結合した構造です。`
  },
  {
    id: `R1-Q10`, round: 1, num: 10, topic: `脂肪酸`,
    text: `魚の油はω6系である。`,
    answer: false,
    explanation: `魚油に豊富に含まれるEPAやDHAなどの多価不飽和脂肪酸は、ω3系（n-3系）に分類されます。`
  },
  {
    id: `R1-Q11`, round: 1, num: 11, topic: `糖質・デンプン`,
    text: `もち米はアミロペクチンが100％である。`,
    answer: true,
    explanation: `うるち米のデンプンがアミロース約20%・アミロペクチン約80%であるのに対し、もち米のデンプンはほぼ100%が枝分かれ構造をもつアミロペクチンです。`
  },
  {
    id: `R1-Q14`, round: 1, num: 14, topic: `アミノ酸`,
    text: `イソロイシンはBCAAの一つである。`,
    answer: true,
    explanation: `イソロイシンは、バリン・ロイシンとともに分岐鎖アミノ酸（BCAA：Branched-Chain Amino Acids）を構成する必須アミノ酸の一つです。`
  },
  {
    id: `R1-Q15`, round: 1, num: 15, topic: `食品の機能`,
    text: `食品の1次機能と3次機能を両方併せ持つ食品はない。`,
    answer: false,
    explanation: `食品の1次機能（栄養機能）、2次機能（嗜好・感覚機能）、3次機能（生体調節機能）は同一の食品内に併存し、栄養と生体調節の両面を持つ食品は数多く存在します。`
  },

  // 第2回 課題 (10問)
  {
    id: `R2-Q1`, round: 2, num: 1, topic: `筋肉の構造`,
    text: `心臓の筋肉は、横紋筋であり、不随意筋である。`,
    answer: true,
    explanation: `心筋は骨格筋と同じく筋原線維による横紋構造を持つ「横紋筋」ですが、意識的に動かすことができない「不随意筋」です。`
  },
  {
    id: `R2-Q2`, round: 2, num: 2, topic: `食肉加工`,
    text: `ハム製造における肉の結着は、ミオシンが塩溶性であるという性質により起こる現象である。`,
    answer: true,
    explanation: `塩漬工程で食塩を加えることで塩溶性タンパク質のミオシン（アクトミオシン）が溶出し、加熱によって立体的な網目構造（ゲル）を作って肉片同士を結着させます。`
  },
  {
    id: `R2-Q3`, round: 2, num: 3, topic: `魚肉練り製品`,
    text: `魚肉練り製品製造工程における「坐り」では、肉糊のゲル化が観察されるが、この反応にはプロテアーゼが関与している。`,
    answer: false,
    explanation: `「坐り」（15〜30℃程度での放置）では、魚肉中に存在するタンパク質架橋酵素（トランスグルタミナーゼ）がミオシン同士を結合させ、立体ネットワーク構造のゲルを形成します。プロテアーゼ（分解酵素）ではありません。`
  },
  {
    id: `R2-Q4`, round: 2, num: 4, topic: `魚肉練り製品`,
    text: `魚肉の「水晒し」によって、低分子成分や色素など製品に悪影響を与える成分が除去される。`,
    answer: true,
    explanation: `細切した魚肉を水で洗浄する「水晒し」を行うことで、水溶性成分・低分子成分・色素・油など品質やゲル形成能を下げる成分が取り除かれます。`
  },
  {
    id: `R2-Q5`, round: 2, num: 5, topic: `乳タンパク質`,
    text: `カゼインは、乳中でホエーに次いで2番目に多いタンパク質である。`,
    answer: false,
    explanation: `牛乳のタンパク質の約80%はカゼインであり、最も多いタンパク質です。ホエー（乳清タンパク質）は約20%で2番目です。`
  },
  {
    id: `R2-Q6`, round: 2, num: 6, topic: `チーズ・凝乳酵素`,
    text: `キモシンは、レンネットと呼ばれ、κカゼインの1か所のみを切断する非常に特異性の低いプロテアーゼである。`,
    answer: false,
    explanation: `キモシン（レンネット）はκ-カゼインの特定の1か所のみを選択的に切断する「非常に特異性の高い」プロテアーゼです。`
  },
  {
    id: `R2-Q7`, round: 2, num: 7, topic: `チーズ・凝乳機構`,
    text: `キモシンが反応するとκカゼインの親水性部分がカゼインミセル表面に露出する。`,
    answer: false,
    explanation: `キモシンはκ-カゼインを切断して親水性領域を遊離させるため、ミセルの外側にはマイナスの電荷を帯びた「疎水性」領域が露出します。そこへCa²⁺が働いて電荷を打ち消し、疎水性相互作用で凝集・凝固します。`
  },
  {
    id: `R2-Q8`, round: 2, num: 8, topic: `小麦・製粉`,
    text: `いわゆる小麦粉は、小麦の胚芽部分を粉砕したものである。`,
    answer: false,
    explanation: `通常の小麦粉は、小麦粒の大部分を占める「胚乳」部分を粉砕したものです。胚芽や表皮（ふすま）は製粉時に分離されます。`
  },
  {
    id: `R2-Q9`, round: 2, num: 9, topic: `小麦タンパク質`,
    text: `小麦生地のミキシング中、2つのSH基が結合し、ジスルフィド結合を形成する反応は酸化反応である。`,
    answer: true,
    explanation: `2つのチオール基（–SH）から水素が脱離してジスルフィド結合（–S–S–）が形成される反応は酸化反応であり、グルテンの網目構造形成に重要です。`
  },
  {
    id: `R2-Q10`, round: 2, num: 10, topic: `大豆・植物構造`,
    text: `大豆中の油脂は、オレオシンによるプロテインボディと呼ばれる構造に封入され、安定化されている。`,
    answer: false,
    explanation: `大豆中でオレオシンによって安定化され油脂を封入している構造は「オイルボディ（オレオソーム）」です。プロテインボディは貯蔵タンパク質を蓄える小体です。`
  },

  // 第3回 課題 (10問)
  {
    id: `R3-Q1`, round: 3, num: 1, topic: `食品加工の目的`,
    text: `保存性や安全性の向上は、食品の加工の重要な目的であるが、消費者に益のない経済的価値の向上は、加工の目的にはならない。`,
    answer: false,
    explanation: `食品加工の目的には保存性・安全性の向上だけでなく、流通効率化や付加価値の創出といった経済的価値の向上も含まれます。`
  },
  {
    id: `R3-Q2`, round: 3, num: 2, topic: `製品開発プロセス`,
    text: `食品の開発プロセスにおいて、開発ステージが上がるごとに確認や検証を行う必要があり、この作業を「マネージメント」という。`,
    answer: false,
    explanation: `開発ステージが上がるごとに設けられる確認・検証・進行判定の作業は「ステージゲート（ゲートレビュー）」などと呼ばれ、単なる「マネージメント」ではありません。`
  },
  {
    id: `R3-Q3`, round: 3, num: 3, topic: `期限表示`,
    text: `賞味期限とは、一般に品質が急速に劣化しやすい食品に必要な表示であり、この期限を過ぎたものの飲食は避けるべきである。`,
    answer: false,
    explanation: `品質が急速に劣化しやすく期限を過ぎた飲食を避けるべきなのは「消費期限」です。「賞味期限」はおいしく食べられる期限の目安を示します。`
  },
  {
    id: `R3-Q4`, round: 3, num: 4, topic: `粉体工学`,
    text: `ふりかけ製品の袋の中で、素材が不均一に偏在してしまうのは、偏析の一例である。`,
    answer: true,
    explanation: `粒径や比重の異なる複数素材を混合した粉体・粒体が、振動や流動によって分離・偏在する現象は「偏析」の典型例です。`
  },
  {
    id: `R3-Q5`, round: 3, num: 5, topic: `乾燥技術`,
    text: `フリーズドライは、スプレードライよりも低コストで、香気成分などの品質保持も高い。`,
    answer: false,
    explanation: `フリーズドライ（真空凍結乾燥）は香気や栄養成分の品質保持に優れますが、凍結・減圧・長時間昇華の工程を要するため、スプレードライ（噴霧乾燥）よりも高コストです。`
  },
  {
    id: `R3-Q6`, round: 3, num: 6, topic: `乳化・エマルジョン`,
    text: `W/O型の乳化では、親水基は水滴内部に配置する構造をとる。`,
    answer: true,
    explanation: `W/O型（油中水滴型）では水が分散相、油が連続相となるため、乳化剤（界面活性剤）の親水基が水滴の内側（水相側）に、疎水基が外側の油相側に配向します。`
  },
  {
    id: `R3-Q7`, round: 3, num: 7, topic: `ダブルエマルジョン`,
    text: `O/W/O型の乳化では、カロリーを増加させることが可能である。`,
    answer: true,
    explanation: `ダブルエマルジョン（W/O/W型やO/W/O型）では相の割合や内包成分を制御でき、外相が油であるO/W/O型等の構造設計によってカロリーの増加・調整が可能です。`
  },
  {
    id: `R3-Q8`, round: 3, num: 8, topic: `乾燥技術`,
    text: `一般的にフリーズドライは、スプレードライよりも早く乾燥物が得られる。`,
    answer: false,
    explanation: `スプレードライは熱風中に霧状に噴霧して瞬時（数秒）で乾燥できますが、フリーズドライは凍結後に減圧下で氷を昇華させるため長時間を要します。`
  },
  {
    id: `R3-Q9`, round: 3, num: 9, topic: `冷凍・解凍`,
    text: `冷凍した食品を解凍した際に生じる離水液を「ドリップ」という。`,
    answer: true,
    explanation: `凍結時の氷結晶成長による組織損傷などに伴い、解凍時に水分や可溶性成分が流出する現象・液汁を「ドリップ」と呼びます。`
  },
  {
    id: `R3-Q10`, round: 3, num: 10, topic: `褐変反応`,
    text: `アミノカルボニル反応は、食品中のアミノ化合物とカルボニル化合物による酵素的な褐変反応で、反応によってメラノイジンという褐変物質が生成する。`,
    answer: false,
    explanation: `アミノカルボニル反応（メイラード反応）はメラノイジンを生成しますが、酵素を必要としない「非酵素的」褐変反応です。`
  },

  // 第4回 課題 (15問)
  {
    id: `R4-Q1`, round: 4, num: 1, topic: `事業・収益構造`,
    text: `利益率は、売り上げに対する利益の割合であり、この数値が低い場合は、利益を確保するためにいわゆる薄利多売が必要である。`,
    answer: true,
    explanation: `利益率が低い商品で総利益を確保するには、1個あたりの利益の少なさを販売数量で補う「薄利多売」が必要となります。`
  },
  {
    id: `R4-Q2`, round: 4, num: 2, topic: `製品開発プロセス`,
    text: `食品の開発プロセスにおいて、開発ステージが上がるごとに確認や検証を行う必要があり、この作業を「マネージメント」という。`,
    answer: false,
    explanation: `ステージごとの確認・検証関門は「ステージゲート」等にあたり、「マネージメント」という設問の表現は誤りです。`
  },
  {
    id: `R4-Q3`, round: 4, num: 3, topic: `期限表示`,
    text: `賞味期限とは、一般に品質が急速に劣化しやすい食品に必要な表示であり、この期限を過ぎたものの飲食は避けるべきである。`,
    answer: false,
    explanation: `品質が急速に劣化しやすく期限経過後の飲食を避けるべき表示は「消費期限」であり、「賞味期限」ではありません。`
  },
  {
    id: `R4-Q4`, round: 4, num: 4, topic: `企業倫理`,
    text: `企業活動は、社会に対して責任を負うべきであり、その考え方をCSVという。`,
    answer: false,
    explanation: `企業が社会に対して負う責任の考え方は CSR（Corporate Social Responsibility：企業の社会的責任）です。CSVは共有価値の創造を指します。`
  },
  {
    id: `R4-Q5`, round: 4, num: 5, topic: `製品開発体制`,
    text: `一般に製品開発の流れでは、知的財産や品質保証などの間接部門は流れのすべてにかかわっている。`,
    answer: true,
    explanation: `企画・研究開発・試作・製造・発売までのすべてのフェーズにおいて、知財調査・特許戦略や品質保証・法規チェックなどの間接部門が関与します。`
  },
  {
    id: `R4-Q6`, round: 4, num: 6, topic: `開発戦略`,
    text: `マーケットインとは、顧客ニーズは関係なく、その会社の技術を使った製品を作りあげ、市場に導入していくことをいう。`,
    answer: false,
    explanation: `自社技術を起点に製品化して市場投入する手法は「プロダクトアウト」です。顧客や市場のニーズから逆算して開発するのが「マーケットイン」です。`
  },
  {
    id: `R4-Q7`, round: 4, num: 7, topic: `研究開発設計`,
    text: `一般的に食品の開発では、目標品質を具現化する技術的要素を分解整理して、研究開発テーマに落とし込んでいく作業がなされる。`,
    answer: true,
    explanation: `目標品質を達成するために必要な技術要素を分解・整理し、具体的な研究開発テーマとして課題を解決していくプロセスがとられます。`
  },
  {
    id: `R4-Q8`, round: 4, num: 8, topic: `品質評価・保存試験`,
    text: `食品製品や原料の保存試験は、時間がかかるため、製品劣化を早めるために温度を上げて保存試験をすることがあり、この手法を加速保存試験などという。`,
    answer: true,
    explanation: `通常保存よりも高温条件等で保存して劣化反応を促進させ、短期間で品質保持期限などを評価する手法を「加速保存試験」といいます。`
  },
  {
    id: `R4-Q9`, round: 4, num: 9, topic: `生産管理`,
    text: `食品工場における原料の加工においては、歩留まりを下げないことは重要なことの一つであるが、ここでいう歩留まりとは、一定量の原料からどのくらいの最終製品が生産できるかの割合をいう。`,
    answer: true,
    explanation: `歩留まりは投入原料に対する最終製品の産出割合を示し、生産効率・原価低減・廃棄物削減において極めて重要な管理指標です。`
  },
  {
    id: `R4-Q10`, round: 4, num: 10, topic: `包装技術`,
    text: `酸素の透過を防ぐため等に、特性の異なる素材を層状に組み合わせて使用することは法律で禁止されている。`,
    answer: false,
    explanation: `酸素バリア性・防湿性・強度・密封性などを両立するため、特性の異なるフィルム等を多層化したラミネート包材は広く合法的に使用されています。`
  },
  {
    id: `R4-Q11`, round: 4, num: 11, topic: `スマート工場`,
    text: `食品製造工場での要員シフトは、作業員の事情がそれぞれ異なるために、「インダストリー 4.0」の範囲には入らない。`,
    answer: false,
    explanation: `インダストリー4.0（工場のデジタル化・自動化）においては、設備や工程データだけでなく、作業員のスキルや事情を考慮した要員シフト・人員配置の最適化も範囲に含まれます。`
  },
  {
    id: `R4-Q12`, round: 4, num: 12, topic: `スケールアップ`,
    text: `ラボスケールの試作品の品質と、実生産スケールの製品品質には、基本的には差がないことが普通である。`,
    answer: false,
    explanation: `実験室（ラボ）と工場（実生産）では攪拌効率・伝熱速度・せん断力などが大きく異なるため、品質差が生じるのが普通であり、スケールアップ検証が重要です。`
  },
  {
    id: `R4-Q13`, round: 4, num: 13, topic: `殺菌技術`,
    text: `レトルト殺菌の条件（中心品温120℃以上、4分以上）は、ボツリヌス菌の殺菌条件として設定している。`,
    answer: true,
    explanation: `耐熱性芽胞を形成し致死性の高い毒素を産生するボツリヌス菌を確実に死滅させるための基準（120℃・4分間または同等以上）として定められています。`
  },
  {
    id: `R4-Q14`, round: 4, num: 14, topic: `衛生管理・ゾーニング`,
    text: `食品の充填などの包装作業は、準清潔区域で行うべきである。`,
    answer: false,
    explanation: `殺菌後の食品が露出する充填・包装作業は二次汚染を防ぐため、準清潔区域ではなく最も清浄度の高い「清潔区域」で行う必要があります。`
  },
  {
    id: `R4-Q15`, round: 4, num: 15, topic: `官能評価`,
    text: `食品の品質を判定する官能評価は、人の五感を利用した評価方法であるが、五感のうち「触覚」は、食品評価の場合は、口腔内における食品の物理的感覚のことをいう。`,
    answer: true,
    explanation: `食品の官能評価において「触覚」は、指触だけでなく口腔内で感じる硬さ・粘り・滑らかさといった物理的感覚（テクスチャー）を指します。`
  },

  // 第5回 課題 (10問)
  {
    id: `R5-Q1`, round: 5, num: 1, topic: `おいしさの定義`,
    text: `おいしさとは、味と香りによる複合的感覚である。`,
    answer: false,
    explanation: `おいしさとは「食品を摂取したときに、快い感覚を引き起こす性質」です。味と香りの複合感覚は風味（フレーバー）であり、おいしさには食感や視覚・文化的要因なども関わります。`
  },
  {
    id: `R5-Q2`, round: 5, num: 2, topic: `おいしさの要因`,
    text: `いわゆる「ふるさとの味」とは、おいしさの要因のうち、情報要因である。`,
    answer: false,
    explanation: `「ふるさとの味」は食習慣や地域の食文化に根ざしたものであり、情報要因ではなく「文化的要因（講義資料：分化的要因）」に分類されます。`
  },
  {
    id: `R5-Q3`, round: 5, num: 3, topic: `官能評価用語`,
    text: `「官能検査用語」によると「嗜好」とは、「試料を好ましいと感じること」とされている。`,
    answer: true,
    explanation: `官能検査（官能評価）用語の定義において、「嗜好」とは試料を好ましいと感じる性質・度合いを意味します。`
  },
  {
    id: `R5-Q4`, round: 5, num: 4, topic: `味覚の形成`,
    text: `母体内の羊水中の電解質やアミノ酸、糖質は、常に一定に保たれている。`,
    answer: false,
    explanation: `羊水中で常に一定に保たれているのは電解質であり、糖質やアミノ酸の濃度は変動します。`
  },
  {
    id: `R5-Q5`, round: 5, num: 5, topic: `基本味とうま味`,
    text: `グルタミン酸ナトリウムはうま味物質であり、タンパク質の摂取を意味する。`,
    answer: true,
    explanation: `基本味（五味）の生理的意味として、うま味（グルタミン酸）はタンパク質（アミノ酸）の存在を示すシグナルであり、甘味はカロリー、塩味は電解質、酸味は未熟・腐敗、苦味は危険な異物を意味します。`
  },
  {
    id: `R5-Q6`, round: 5, num: 6, topic: `甘味と温度`,
    text: `果糖の甘味度が温度によって異なるのは、温度によって構造が変化し、受容体との親和性が変化するためである。`,
    answer: true,
    explanation: `果糖（フルクトース）は温度により溶液中の異性体（ピラノース型・フラノース型など）の平衡割合が変化し、低温ほど甘味の強い構造が増えるため受容体との親和性が高まります。`
  },
  {
    id: `R5-Q7`, round: 5, num: 7, topic: `うま味の相乗効果`,
    text: `うま味の強さが５のグルタミン酸ナトリウムと、3のイノシン酸を混合すると、８の強さになる。`,
    answer: false,
    explanation: `アミノ酸系（グルタミン酸）と核酸系（イノシン酸など）を混合すると「うま味の相乗効果」が起こるため、単純な和（8）ではなく相乗的（講義例：15）に強く感じられます。`
  },
  {
    id: `R5-Q8`, round: 5, num: 8, topic: `うま味物質`,
    text: `干しシイタケのうま味は、コハク酸である。`,
    answer: false,
    explanation: `干しシイタケのうま味成分は「グアニル酸」です。コハク酸は主にアサリやシジミなどの貝類に含まれるうま味成分です。`
  },
  {
    id: `R5-Q9`, round: 5, num: 9, topic: `コクと嗜好性`,
    text: `コクのある食べ物を求めることは、豊富な栄養素を確保するための本能といえる。`,
    answer: true,
    explanation: `コクは多様な呈味成分・香気・油脂感などが調和して生じる感覚であり、栄養素が豊富な食べ物を選択するための生理的・本能的な働きと結びついています。`
  },
  {
    id: `R5-Q10`, round: 5, num: 10, topic: `味覚受容体`,
    text: `口腔内には、現在では脂肪の受容体が確認されている。`,
    answer: false,
    explanation: `出典課題の基準では、口腔内に基本味と同様の脂肪受容体は見つかっていない（確認されていない）とされています。`
  },

  // 第6回 課題 (15問)
  {
    id: `R6-Q1`, round: 6, num: 1, topic: `食感・テクスチャー`,
    text: `食感には、食品の色調などの外観の感知も含まれる。`,
    answer: false,
    explanation: `食感（テクスチャー）は口腔内や接触によって感じる力学的・物理的特性を指し、色調などの視覚情報（外観）は含まれません。`
  },
  {
    id: `R6-Q2`, round: 6, num: 2, topic: `食感・嗜好性`,
    text: `米飯、パン、麺類、豆腐など 呈味の弱い食品嗜好性へのテクスチャーの支配が高い。`,
    answer: true,
    explanation: `米飯・パン・麺・豆腐のように味そのものが穏やかな食品ほど、歯ごたえ・弾力・粘り・のどごしなどのテクスチャーが「おいしさ」の決定に大きく寄与します。`
  },
  {
    id: `R6-Q3`, round: 6, num: 3, topic: `食品コロイド`,
    text: `牛乳中のカゼインは、コロイドを形成しており、分散媒は固体のタンパク質である。`,
    answer: false,
    explanation: `牛乳中のカゼインミセルはコロイド粒子（分散質）であり、それを分散させている分散媒は液体（水）です。`
  },
  {
    id: `R6-Q4`, round: 6, num: 4, topic: `コロイドの分類`,
    text: `気体の分散媒と分散質のコロイドは存在しない。`,
    answer: true,
    explanation: `気体同士は分子レベルで均一に混ざり合うため、気体を分散媒かつ気体を分散質とするコロイドは存在しません。`
  },
  {
    id: `R6-Q5`, round: 6, num: 5, topic: `ゾルとゲル`,
    text: `ゲル化とは、ゲルからゾルに変化することをいう。`,
    answer: false,
    explanation: `ゲル化とは、流動性のある「ゾル」から、三次元網目構造を形成して半固体状の「ゲル」へ変化することをいいます。`
  },
  {
    id: `R6-Q6`, round: 6, num: 6, topic: `エマルジョン`,
    text: `マーガリンは、O/W型のエマルジョンである。`,
    answer: false,
    explanation: `マーガリンやバターは油が連続相、水が分散相となる「W/O型（油中水滴型）」のエマルジョンです。O/W型はマヨネーズや生クリームなどです。`
  },
  {
    id: `R6-Q7`, round: 6, num: 7, topic: `分散系`,
    text: `サスペンジョンを遠心分離にかけると、分散質が沈殿するのは、分散質が溶解していないためである。`,
    answer: true,
    explanation: `サスペンジョン（懸濁液）は不溶性の固体粒子が液体中に浮遊・分散している状態であり、溶解していないため遠心分離によって沈殿します。`
  },
  {
    id: `R6-Q8`, round: 6, num: 8, topic: `食品構造分析`,
    text: `食品の構造観察において、X線CTは、非破壊分析といえる`,
    answer: true,
    explanation: `X線CTは食品試料を切断・破壊することなく内部の立体構造や空隙を可視化できるため、非破壊分析に分類されます。`
  },
  {
    id: `R6-Q9`, round: 6, num: 9, topic: `物性測定`,
    text: `レオメータでは、食品の付着性は、プランジャーの貫入応力で評価を行う。`,
    answer: false,
    explanation: `レオメータによる付着性の評価は、プランジャーを押し込む（貫入）ときではなく、引き上げる際の「引っ張りによる抵抗」で評価します。`
  },
  {
    id: `R6-Q10`, round: 6, num: 10, topic: `食品酵素`,
    text: `微生物のトランスグルタミナーゼは、活性発現にカルシウムを必要とする酵素である。`,
    answer: false,
    explanation: `微生物由来のトランスグルタミナーゼは「カルシウム非依存性」であり、Ca²⁺がなくても活性を発現するため食品加工で非常に扱いやすい特徴があります。`
  },
  {
    id: `R6-Q11`, round: 6, num: 11, topic: `食品酵素`,
    text: `グルタミンをグルタミン酸に変換することを脱アミド化といい、プロテイングルタミナーゼはタンパク質中のグルタミンを脱アミド化することができるが、遊離のグルタミンは脱アミドできない。`,
    answer: true,
    explanation: `プロテイングルタミナーゼはタンパク質やペプチド鎖中のグルタミン残基のみを基質とし、遊離のグルタミンには作用しないという基質特異性を持ちます。`
  },
  {
    id: `R6-Q12`, round: 6, num: 12, topic: `食肉軟化・酵素`,
    text: `プロテアーゼによる食肉の分解では、過分解による過軟化が起こることが課題であるが、特異性が高く、限定分解する酵素であれば、その課題を解決できる可能性が高い。`,
    answer: true,
    explanation: `無差別に分解すると食肉が崩れて過軟化しますが、特定の結合部位のみを限定的に分解する高特異性プロテアーゼを用いることで、食感を保ちながら軟化できます。`
  },
  {
    id: `R6-Q13`, round: 6, num: 13, topic: `香気・嗅覚`,
    text: `食品を口に入れたのちの呼気から感じられる香気をオルソネーザル香という。`,
    answer: false,
    explanation: `口に入れた後の呼気から喉を通って鼻腔へ抜けて感じられる香気（戻り香）は「レトロネーザル香」といいます。鼻から直接嗅ぐ立ち香がオルソネーザル香です。`
  },
  {
    id: `R6-Q14`, round: 6, num: 14, topic: `感覚生理`,
    text: `ヒトでは嗅覚受容体の数は、味覚受容体の数よりも多い。`,
    answer: true,
    explanation: `ヒトの嗅覚受容体は約400種類存在するのに対し、味覚受容体は数十種類程度であり、嗅覚受容体の方がはるかに多数存在します。`
  },
  {
    id: `R6-Q15`, round: 6, num: 15, topic: `分析機器`,
    text: `ガスクロマトグラフィーは、食感の分析に有効な装置である。`,
    answer: false,
    explanation: `ガスクロマトグラフィー（GC）は揮発性成分である「香気（におい成分）」の分離・分析に有効な装置です。`
  },

  // 第7回 課題 (15問)
  {
    id: `R7-Q1`, round: 7, num: 1, topic: `食の安全・安全保障`,
    text: `いわゆる「食の安全」とは、食中毒や化学物質などによる食による健康被害に対する安全のことをいい、食料の安定的な確保に関することは含まれない。`,
    answer: false,
    explanation: `食中毒や有害物質からの安全性だけでなく、必要な食料が安定的に確保・供給されること（食料安全保障）も含めて広義の「食の安全」として扱われます。`
  },
  {
    id: `R7-Q2`, round: 7, num: 2, topic: `人口と食料`,
    text: `マルサスの「人口論」（1798年）では、人口の増加速度は、食料生産速度を上回ることが述べられているが、実際には技術の進歩などにより、これまでは食料供給は需要範囲内になっていた。`,
    answer: true,
    explanation: `マルサスは人口増加に食料生産が追いつかないと予測しましたが、農業技術・化学肥料・品種改良などの進展により、これまで食料供給は世界の需要を賄えてきました。`
  },
  {
    id: `R7-Q3`, round: 7, num: 3, topic: `将来予測`,
    text: `2050年には、世界に人口は100億人に達し、現状の食生活を維持することは困難であると予測されている。`,
    answer: true,
    explanation: `2050年に世界人口が約100億人規模に達すると予測されており、資源制約やタンパク質需給逼迫から、現在の食生活・供給体制のままでは維持が困難とされています。`
  },
  {
    id: `R7-Q4`, round: 7, num: 4, topic: `フード・マイレージ`,
    text: `フード・マイレージが小さいほど、その食糧が遠隔地からの輸送に頼っていることを意味している。`,
    answer: false,
    explanation: `フード・マイレージは「輸送重量 × 輸送距離」で計算されるため、値が「大きい」ほど遠隔地からの輸送に依存し環境負荷が高いことを意味します。`
  },
  {
    id: `R7-Q5`, round: 7, num: 5, topic: `フード・マイレージ`,
    text: `国内の食糧で最もフード・マイレージが大きいものは、牛肉や豚肉などの畜肉類である。`,
    answer: false,
    explanation: `日本の輸入食料でフード・マイレージが最も大きいのは、遠隔地から大量に輸入されるトウモロコシ・小麦・大豆などの「穀類・油糧種子」です。`
  },
  {
    id: `R7-Q6`, round: 7, num: 6, topic: `地産地消・6次産業化`,
    text: `地産地消の推進増加は、食糧自給率の向上に加え、直売所や加工の取り組みを通じて、６次産業化にもつながる有効な取り組みである。`,
    answer: true,
    explanation: `地域産品の消費は食料自給率の向上だけでなく、生産（1次）×加工（2次）×直売・販売（3次）を統合する6次産業化の推進にも有効です。`
  },
  {
    id: `R7-Q7`, round: 7, num: 7, topic: `食品ロス削減目標`,
    text: `「食品リサイクル法」は、食品ロスの減量や資源循環による再生利用を促進することを意図して設定され、事業系の食品ロスを2050年では、2000年に比べて半減させることを目標にしている。`,
    answer: false,
    explanation: `事業系食品ロスを2000年度比で半減させる目標年は2050年ではなく「2030年（2030年度）」です。`
  },
  {
    id: `R7-Q8`, round: 7, num: 8, topic: `商習慣・1/3ルール`,
    text: `納品期限の1/3ルールとは、製造日から賞味期限の時間の1/3の時間内に納品するという意味である。`,
    answer: true,
    explanation: `製造日から賞味期限までの期間の最初の1/3以内に小売へ納品する商習慣を「1/3ルール」と呼び、食品ロス削減のため見直し（1/2ルール等）が進められています。`
  },
  {
    id: `R7-Q9`, round: 7, num: 9, topic: `期限表示の工夫`,
    text: `賞味期限を年月日表示から年月表示にすると、期限が切れるのは月末となる。`,
    answer: true,
    explanation: `年月表示に切り替えると表示月の末日が期限日となるため、日単位での細かな見切り廃棄が減り、流通上の食品ロス削減に寄与します。`
  },
  {
    id: `R7-Q10`, round: 7, num: 10, topic: `水産養殖とエネルギー`,
    text: `養殖魚の生産には、多くのエネルギーが必要であり、必ずしも養殖業の生産増が、エネルギーの消費低減になるとは限らない。`,
    answer: true,
    explanation: `養殖では飼料製造や給餌、水質・循環管理などに多くのエネルギーを投入するため、生産増がそのまま省エネルギーにつながるわけではありません。`
  },
  {
    id: `R7-Q11`, round: 7, num: 11, topic: `食料自給率`,
    text: `国内の食糧自給率は年々減少しており、カロリーベースでは、40%を下回っている。`,
    answer: true,
    explanation: `日本のカロリーベース食料自給率は減少傾向にあり、近年は40%を下回る（38%前後）水準となっています。`
  },
  {
    id: `R7-Q12`, round: 7, num: 12, topic: `食文化・和食`,
    text: `日本人の伝統的な食文化である「和食」は、2013年12月に、ユネスコの世界自然遺産として登録された。`,
    answer: false,
    explanation: `2013年12月に「和食」が登録されたのは世界自然遺産ではなく、「ユネスコ無形文化遺産」です。`
  },
  {
    id: `R7-Q13`, round: 7, num: 13, topic: `フードテック`,
    text: `「フードテック」とは、FoodとTechnologyを併せた造語であり、最先端テクノロジーを利用した「食の安全」の確保を意図しているものである。`,
    answer: true,
    explanation: `フードテックは先端技術（バイオ、AI、ロボティクス等）を用いて食料生産の持続性や安全・安定供給を確保する取り組みです。`
  },
  {
    id: `R7-Q14`, round: 7, num: 14, topic: `バイオテクノロジー`,
    text: `「肉厚マダイ」は、筋肉の負の制御因子を除いて可食部を増量させた遺伝子組み換え食品である。`,
    answer: false,
    explanation: `肉厚マダイは外来遺伝子を組み込む「遺伝子組み換え食品」ではなく、筋肉成長を抑える遺伝子（ミオスタチン）を改変した「ゲノム編集食品」です。`
  },
  {
    id: `R7-Q15`, round: 7, num: 15, topic: `食の多様性・宗教規定`,
    text: `ユダヤ教徒が食べてもよいとする食品を「コーシャ」という`,
    answer: true,
    explanation: `ユダヤ教の戒律（カシュルート）に適合した清浄な食品を「コーシャ（Kosher）」と呼びます（イスラム教では「ハラール」）。`
  }
];

let appState = {
  selectedCount: 10,
  selectedScope: `all`,
  statsById: {},
  totalAttempts: 0,
  totalCorrect: 0
};

let session = {
  active: false,
  queue: [],
  index: 0,
  answeredCurrent: false,
  results: [],
  startedAt: 0,
  endedAt: 0,
  modeLabel: ``
};

let currentReviewFilter = `all`;

function getPoolByScope(scope) {
  if (scope === `all`) return QUESTIONS.slice();
  if (scope === `missed`) {
    return QUESTIONS.filter(function(q) {
      const s = appState.statsById[q.id];
      return s && s.lastCorrect === false;
    });
  }
  const r = Number(scope);
  return QUESTIONS.filter(function(q) { return q.round === r; });
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function formatDuration(ms) {
  const sec = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + `分` + (s < 10 ? `0` + s : String(s)) + `秒`;
}

function switchView(viewName) {
  const ids = [`view-setup`, `view-quiz`, `view-result`];
  for (let i = 0; i < ids.length; i++) {
    const el = document.getElementById(ids[i]);
    if (!el) continue;
    if (ids[i] === `view-` + viewName) {
      el.classList.add(`is-active`);
    } else {
      el.classList.remove(`is-active`);
    }
  }
  window.scrollTo({ top: 0, behavior: `smooth` });
}

function getSerializableState() {
  return {
    selectedCount: appState.selectedCount,
    selectedScope: appState.selectedScope,
    statsById: appState.statsById,
    totalAttempts: appState.totalAttempts,
    totalCorrect: appState.totalCorrect
  };
}

function applySavedState(saved) {
  if (!saved || typeof saved !== `object`) return;
  if (saved.selectedCount === 10 || saved.selectedCount === 30 || saved.selectedCount === 88) {
    appState.selectedCount = saved.selectedCount;
  }
  if (typeof saved.selectedScope === `string`) {
    appState.selectedScope = saved.selectedScope;
  }
  if (saved.statsById && typeof saved.statsById === `object`) {
    appState.statsById = saved.statsById;
  }
  if (typeof saved.totalAttempts === `number`) {
    appState.totalAttempts = saved.totalAttempts;
  }
  if (typeof saved.totalCorrect === `number`) {
    appState.totalCorrect = saved.totalCorrect;
  }
}

async function persistState() {
  const payload = getSerializableState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    // Ignore storage quota or private mode errors
  }

  if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
    try {
      await window.notebookAppApi.setAppState(payload);
    } catch (e) {
      // Ignore transient host storage errors
    }
  }
}

function renderSetup() {
  const countButtons = [
    { id: `btn-count-10`, val: 10 },
    { id: `btn-count-30`, val: 30 },
    { id: `btn-count-all`, val: 88 }
  ];
  for (let i = 0; i < countButtons.length; i++) {
    const btn = document.getElementById(countButtons[i].id);
    if (!btn) continue;
    if (appState.selectedCount === countButtons[i].val) {
      btn.classList.add(`is-selected`);
    } else {
      btn.classList.remove(`is-selected`);
    }
  }

  const scopeEl = document.getElementById(`scope-select`);
  if (scopeEl) scopeEl.value = appState.selectedScope;

  const overallRateEl = document.getElementById(`stat-overall-rate`);
  const overallDetailEl = document.getElementById(`stat-overall-detail`);
  if (overallRateEl && overallDetailEl) {
    if (appState.totalAttempts > 0) {
      const pct = Math.round((appState.totalCorrect / appState.totalAttempts) * 100);
      overallRateEl.textContent = pct + `%`;
      overallDetailEl.textContent = `累計 ` + appState.totalAttempts + ` 問解答（正解 ` + appState.totalCorrect + ` 問）`;
    } else {
      overallRateEl.textContent = `—`;
      overallDetailEl.textContent = `まだ演習履歴はありません`;
    }
  }

  const missedPool = getPoolByScope(`missed`);
  const missedEl = document.getElementById(`stat-missed-count`);
  const missedNoteEl = document.getElementById(`stat-missed-note`);
  if (missedEl && missedNoteEl) {
    missedEl.textContent = missedPool.length + ` 問`;
    missedNoteEl.textContent = missedPool.length > 0
      ? `範囲で「要復習のみ」を選んで集中対策できます`
      : `現在、直近で不正解の問題はありません`;
  }

  // Round summary table
  const tbody = document.getElementById(`round-summary-tbody`);
  if (tbody) {
    let html = ``;
    for (let i = 0; i < ROUNDS_META.length; i++) {
      const meta = ROUNDS_META[i];
      const roundQs = QUESTIONS.filter(function(q) { return q.round === meta.round; });
      let answered = 0;
      let latestCorrect = 0;
      for (let j = 0; j < roundQs.length; j++) {
        const st = appState.statsById[roundQs[j].id];
        if (st && st.attempts > 0) {
          answered++;
          if (st.lastCorrect) latestCorrect++;
        }
      }
      const rateStr = answered > 0 ? Math.round((latestCorrect / answered) * 100) + `%` : `—`;
      html += `<tr>`
        + `<td><span class="tag">第` + meta.round + `回</span></td>`
        + `<td>` + meta.title + `</td>`
        + `<td class="num">` + roundQs.length + ` 問</td>`
        + `<td class="num">` + answered + ` / ` + roundQs.length + `</td>`
        + `<td class="num">` + rateStr + `</td>`
        + `</tr>`;
    }
    tbody.innerHTML = html;
  }

  updateSetupNotice();
}

function updateSetupNotice() {
  const noticeEl = document.getElementById(`setup-notice`);
  const startBtn = document.getElementById(`btn-start-quiz`);
  const pool = getPoolByScope(appState.selectedScope);
  if (!noticeEl || !startBtn) return;

  if (pool.length === 0) {
    startBtn.disabled = true;
    noticeEl.textContent = `「要復習のみ」の対象問題がまだありません。全範囲や各回から演習を始めてください。`;
    return;
  }

  startBtn.disabled = false;
  const actualCount = Math.min(appState.selectedCount, pool.length);
  if (pool.length < appState.selectedCount) {
    noticeEl.textContent = `選択中の範囲は全 ` + pool.length + ` 問のため、最大 ` + actualCount + ` 問をランダムに出題します。`;
  } else {
    noticeEl.textContent = `対象 ` + pool.length + ` 問の中からランダムに ` + actualCount + ` 問を出題します。`;
  }
}

function selectCount(num) {
  appState.selectedCount = num;
  renderSetup();
  persistState();
}

function onScopeChange(val) {
  appState.selectedScope = val;
  updateSetupNotice();
  persistState();
}

function startQuizWithQueue(queue, modeLabel) {
  if (!queue || queue.length === 0) return;
  session.active = true;
  session.queue = queue;
  session.index = 0;
  session.answeredCurrent = false;
  session.results = [];
  session.startedAt = Date.now();
  session.endedAt = 0;
  session.modeLabel = modeLabel;

  const quitBtn = document.getElementById(`btn-quit-quiz`);
  if (quitBtn) {
    quitBtn.dataset.armed = `false`;
    quitBtn.textContent = `終了して結果を見る`;
    quitBtn.classList.remove(`btn-danger-armed`);
  }

  switchView(`quiz`);
  renderQuestion();
}

function startQuiz() {
  const pool = getPoolByScope(appState.selectedScope);
  if (pool.length === 0) {
    updateSetupNotice();
    return;
  }
  const shuffled = shuffleArray(pool);
  const count = Math.min(appState.selectedCount, shuffled.length);
  const selected = shuffled.slice(0, count);

  let scopeName = `全範囲`;
  if (appState.selectedScope === `missed`) {
    scopeName = `要復習`;
  } else if (appState.selectedScope !== `all`) {
    scopeName = `第` + appState.selectedScope + `回`;
  }
  startQuizWithQueue(selected, scopeName + ` · ` + count + `問`);
}

function renderQuestion() {
  const q = session.queue[session.index];
  if (!q) return;

  const total = session.queue.length;
  const numDisplay = session.index + 1;
  const progressLabel = document.getElementById(`quiz-progress-label`);
  const progressBar = document.getElementById(`quiz-progress-bar`);
  const liveScore = document.getElementById(`quiz-live-score`);

  if (progressLabel) progressLabel.textContent = `問題 ` + numDisplay + ` / ` + total;
  if (progressBar) {
    const pct = Math.round(((session.answeredCurrent ? numDisplay : session.index) / total) * 100);
    progressBar.style.width = pct + `%`;
  }
  if (liveScore) {
    let correctCount = 0;
    for (let i = 0; i < session.results.length; i++) {
      if (session.results[i].isCorrect) correctCount++;
    }
    liveScore.textContent = `正解 ` + correctCount + ` / ` + session.results.length;
  }

  const metaEl = document.getElementById(`question-meta`);
  const topicEl = document.getElementById(`question-topic`);
  const textEl = document.getElementById(`question-text`);
  if (metaEl) metaEl.textContent = `第` + q.round + `回 課題 · 問` + q.num;
  if (topicEl) topicEl.textContent = q.topic;
  if (textEl) textEl.textContent = q.text;

  const btnO = document.getElementById(`btn-answer-o`);
  const btnX = document.getElementById(`btn-answer-x`);
  const feedbackEl = document.getElementById(`feedback-panel`);
  if (btnO) {
    btnO.disabled = false;
    btnO.classList.remove(`is-correct-choice`, `is-wrong-choice`, `is-dimmed`);
  }
  if (btnX) {
    btnX.disabled = false;
    btnX.classList.remove(`is-correct-choice`, `is-wrong-choice`, `is-dimmed`);
  }
  if (feedbackEl) {
    feedbackEl.classList.remove(`is-visible`, `is-correct`, `is-wrong`);
  }
}

function submitAnswer(userChoice) {
  if (!session.active || session.answeredCurrent) return;
  const q = session.queue[session.index];
  if (!q) return;

  session.answeredCurrent = true;
  const isCorrect = (userChoice === q.answer);

  session.results.push({
    question: q,
    userChoice: userChoice,
    isCorrect: isCorrect
  });

  // Update cumulative persistent stats
  const prev = appState.statsById[q.id] || { attempts: 0, correct: 0, lastCorrect: null };
  appState.statsById[q.id] = {
    attempts: prev.attempts + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    lastCorrect: isCorrect
  };
  appState.totalAttempts += 1;
  if (isCorrect) appState.totalCorrect += 1;
  persistState();

  const btnO = document.getElementById(`btn-answer-o`);
  const btnX = document.getElementById(`btn-answer-x`);
  const chosenBtn = userChoice ? btnO : btnX;
  const otherBtn = userChoice ? btnX : btnO;

  if (btnO) btnO.disabled = true;
  if (btnX) btnX.disabled = true;
  if (chosenBtn) {
    chosenBtn.classList.add(isCorrect ? `is-correct-choice` : `is-wrong-choice`);
  }
  if (otherBtn) {
    if (!isCorrect) {
      otherBtn.classList.add(`is-correct-choice`);
    } else {
      otherBtn.classList.add(`is-dimmed`);
    }
  }

  const progressBar = document.getElementById(`quiz-progress-bar`);
  if (progressBar) {
    const pct = Math.round(((session.index + 1) / session.queue.length) * 100);
    progressBar.style.width = pct + `%`;
  }
  const liveScore = document.getElementById(`quiz-live-score`);
  if (liveScore) {
    let correctCount = 0;
    for (let i = 0; i < session.results.length; i++) {
      if (session.results[i].isCorrect) correctCount++;
    }
    liveScore.textContent = `正解 ` + correctCount + ` / ` + session.results.length;
  }

  const feedbackEl = document.getElementById(`feedback-panel`);
  const verdictEl = document.getElementById(`feedback-verdict`);
  const chipEl = document.getElementById(`feedback-answer-chip`);
  const expEl = document.getElementById(`feedback-explanation`);
  const nextBtn = document.getElementById(`btn-next-question`);

  if (verdictEl) {
    verdictEl.textContent = isCorrect ? `正解！` : `不正解`;
  }
  if (chipEl) {
    const ansMark = q.answer ? `◯（正しい）` : `✕（誤り）`;
    const userMark = userChoice ? `◯` : `✕`;
    chipEl.textContent = `あなたの解答: ` + userMark + ` ／ 正解: ` + ansMark;
  }
  if (expEl) {
    expEl.textContent = q.explanation;
  }
  if (nextBtn) {
    const isLast = (session.index + 1 >= session.queue.length);
    nextBtn.textContent = isLast ? `結果と解説一覧を見る` : `次の問題へ`;
  }
  if (feedbackEl) {
    feedbackEl.classList.remove(`is-correct`, `is-wrong`);
    feedbackEl.classList.add(`is-visible`, isCorrect ? `is-correct` : `is-wrong`);
  }
}

function nextQuestion() {
  if (!session.active || !session.answeredCurrent) return;
  if (session.index + 1 >= session.queue.length) {
    finishSession();
    return;
  }
  session.index += 1;
  session.answeredCurrent = false;
  renderQuestion();
}

function handleQuitQuiz(btn) {
  if (session.results.length === 0) {
    session.active = false;
    renderSetup();
    switchView(`setup`);
    return;
  }
  if (btn.dataset.armed !== `true`) {
    btn.dataset.armed = `true`;
    btn.textContent = `もう一度押して結果へ`;
    btn.classList.add(`btn-danger-armed`);
    return;
  }
  btn.dataset.armed = `false`;
  btn.textContent = `終了して結果を見る`;
  btn.classList.remove(`btn-danger-armed`);
  finishSession();
}

function finishSession() {
  session.active = false;
  session.endedAt = Date.now();
  currentReviewFilter = `all`;
  renderResults();
  switchView(`result`);
}

function renderResults() {
  const total = session.results.length;
  let correctCount = 0;
  for (let i = 0; i < total; i++) {
    if (session.results[i].isCorrect) correctCount++;
  }
  const wrongCount = total - correctCount;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

	const metaEl = document.getElementById(`result-mode-meta`);
	const scoreValEl = document.getElementById(`result-score-value`);
	const scoreNoteEl = document.getElementById(`result-score-note`);
	const scoreCardEl = document.getElementById(`result-score-card`);
	const rateValEl = document.getElementById(`result-rate-value`);
	const durationNoteEl = document.getElementById(`result-duration-note`);
	const wrongValEl = document.getElementById(`result-wrong-value`);
	const retryMissedBtn = document.getElementById(`btn-retry-missed`);
	
	if (metaEl) metaEl.textContent = session.modeLabel + `（解答 ` + total + ` 問）`;
	if (scoreValEl) scoreValEl.textContent = correctCount + ` / ` + total + ` 問`;
	if (rateValEl) rateValEl.textContent = pct + `%`;
	if (durationNoteEl) durationNoteEl.textContent = `所要時間 ` + formatDuration(session.endedAt - session.startedAt);
  if (wrongValEl) wrongValEl.textContent = wrongCount + ` 問`;

  if (scoreNoteEl && scoreCardEl) {
    scoreCardEl.classList.remove(`washi-card--accent-moss`, `washi-card--accent-cinnabar`);
    if (pct >= 80) {
      scoreCardEl.classList.add(`washi-card--accent-moss`);
      scoreNoteEl.textContent = `高い定着度です。誤答のみ復習して盤石にしましょう`;
    } else if (pct >= 60) {
      scoreCardEl.classList.add(`washi-card--accent-moss`);
      scoreNoteEl.textContent = `合格ライン圏内です。曖昧だった論点を確認しましょう`;
    } else {
      scoreCardEl.classList.add(`washi-card--accent-cinnabar`);
      scoreNoteEl.textContent = `解説を確認し、間違えた問題の再演習がおすすめです`;
    }
  }

  if (retryMissedBtn) {
    retryMissedBtn.disabled = (wrongCount === 0);
    retryMissedBtn.textContent = wrongCount > 0
      ? `今回間違えた ` + wrongCount + ` 問だけ再演習`
      : `全問正解（再演習不要）`;
  }

  // Round breakdown bars
  const barsEl = document.getElementById(`result-round-bars`);
  if (barsEl) {
    let barsHtml = ``;
    for (let r = 1; r <= 7; r++) {
      let rTotal = 0;
      let rCorrect = 0;
      for (let i = 0; i < session.results.length; i++) {
        if (session.results[i].question.round === r) {
          rTotal++;
          if (session.results[i].isCorrect) rCorrect++;
        }
      }
      if (rTotal === 0) continue;
      const rPct = Math.round((rCorrect / rTotal) * 100);
      const lowClass = rPct < 60 ? ` is-low` : ``;
      barsHtml += `<div class="round-bar-row">`
        + `<span class="round-bar-label">第` + r + `回 課題</span>`
        + `<div class="round-bar-track"><div class="round-bar-fill` + lowClass + `" style="width: ` + rPct + `%;"></div></div>`
        + `<span class="round-bar-stat">` + rCorrect + `/` + rTotal + ` (` + rPct + `%)</span>`
        + `</div>`;
    }
    barsEl.innerHTML = barsHtml || `<p class="metric-note">表示できる解答データがありません。</p>`;
  }

  updateReviewTabs(total, wrongCount, correctCount);
  renderReviewList();
}

function updateReviewTabs(total, wrongCount, correctCount) {
  const allTab = document.getElementById(`tab-filter-all`);
  const wrongTab = document.getElementById(`tab-filter-wrong`);
  const correctTab = document.getElementById(`tab-filter-correct`);
  if (allTab) allTab.textContent = `すべて (` + total + `)`;
  if (wrongTab) wrongTab.textContent = `不正解のみ (` + wrongCount + `)`;
  if (correctTab) correctTab.textContent = `正解のみ (` + correctCount + `)`;
}

function setReviewFilter(filter) {
  currentReviewFilter = filter;
  const tabs = [
    { id: `tab-filter-all`, key: `all` },
    { id: `tab-filter-wrong`, key: `wrong` },
    { id: `tab-filter-correct`, key: `correct` }
  ];
  for (let i = 0; i < tabs.length; i++) {
    const el = document.getElementById(tabs[i].id);
    if (!el) continue;
    if (tabs[i].key === filter) {
      el.classList.add(`is-active`);
    } else {
      el.classList.remove(`is-active`);
    }
  }
  renderReviewList();
}

function renderReviewList() {
  const listEl = document.getElementById(`review-list`);
  if (!listEl) return;

  const filtered = session.results.filter(function(item) {
    if (currentReviewFilter === `wrong`) return !item.isCorrect;
    if (currentReviewFilter === `correct`) return item.isCorrect;
    return true;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">該当する問題はありません。上のタブを切り替えてご確認ください。</div>`;
    return;
  }

  let html = ``;
  for (let i = 0; i < filtered.length; i++) {
    const item = filtered[i];
    const q = item.question;
    const itemClass = item.isCorrect ? `review-item` : `review-item is-wrong`;
    const badgeClass = item.isCorrect ? `tag tag--correct` : `tag tag--wrong`;
    const badgeLabel = item.isCorrect ? `正解` : `不正解`;
    const userMark = item.userChoice ? `◯` : `✕`;
    const correctMark = q.answer ? `◯` : `✕`;

    html += `<article class="` + itemClass + `">`
      + `<div class="review-item-head">`
      + `<span class="review-item-meta">第` + q.round + `回 課題 · 問` + q.num + `（` + q.topic + `）</span>`
      + `<span class="` + badgeClass + `">` + badgeLabel + `</span>`
      + `</div>`
      + `<p class="review-item-question">` + q.text + `</p>`
      + `<div class="review-item-answers">`
      + `<span>あなたの解答：<strong>` + userMark + `</strong></span>`
      + `<span>正解：<strong>` + correctMark + `</strong></span>`
      + `</div>`
      + `<p class="review-item-exp">` + q.explanation + `</p>`
      + `</article>`;
  }
  listEl.innerHTML = html;
}

function retrySessionMissed() {
  const missed = [];
  for (let i = 0; i < session.results.length; i++) {
    if (!session.results[i].isCorrect) {
      missed.push(session.results[i].question);
    }
  }
  if (missed.length === 0) return;
  startQuizWithQueue(shuffleArray(missed), `前回の誤答再演習 · ` + missed.length + `問`);
}

function restartSameSetup() {
  startQuiz();
}

function backToSetup() {
  session.active = false;
  renderSetup();
  switchView(`setup`);
}

function handleResetHistory(btn) {
  if (btn.dataset.armed !== `true`) {
    btn.dataset.armed = `true`;
    btn.textContent = `もう一度押すと履歴を初期化`;
    btn.classList.add(`btn-danger-armed`);
    return;
  }
  btn.dataset.armed = `false`;
  btn.textContent = `学習履歴をリセット`;
  btn.classList.remove(`btn-danger-armed`);
  appState.statsById = {};
  appState.totalAttempts = 0;
  appState.totalCorrect = 0;
  persistState();
  renderSetup();
}

document.addEventListener(`keydown`, function(e) {
  if (!session.active) return;
  const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : ``;
  if (tag === `input` || tag === `select` || tag === `textarea`) return;

  if (!session.answeredCurrent) {
    if (e.key === `o` || e.key === `O` || e.key === `1`) {
      e.preventDefault();
      submitAnswer(true);
    } else if (e.key === `x` || e.key === `X` || e.key === `2`) {
      e.preventDefault();
      submitAnswer(false);
    }
  } else {
    if (e.key === `Enter` || e.key === ` `) {
      e.preventDefault();
      nextQuestion();
    }
  }
});

async function initApp() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      applySavedState(JSON.parse(raw));
    }
  } catch (e) {
    // Fallback to default state
  }

  if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
    try {
      const saved = await window.notebookAppApi.getAppState();
      applySavedState(saved);
    } catch (e) {
      // Fallback to localStorage / default state
    }
  }

  renderSetup();

  if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
    window.notebookAppApi.notifyAppReady();
  }
}

initApp();

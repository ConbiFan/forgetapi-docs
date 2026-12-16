"use strict";

// Data for the ForgetAPI reference. Rendered by the script at the bottom.
// 1 セクション = 1 つの API（api.xxx ごと）。カテゴリ分けはしない。

const REFERENCE = [
    {
        "id": "logger",
        "title": "api.logger",
        "intro": "ログ",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "logger.info/warn/error",
                        "ログ"
                    ]
                ]
            }
        ]
    },
    {
        "id": "event",
        "title": "api.event",
        "intro": "<code>api.event.on(name, fn)</code> で受ける。主なものだけ挙げる。",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "event.on/once/emit/off",
                        "イベント"
                    ],
                    [
                        "event.waitFor(name, ms?)",
                        "次に来るイベントを待つ。時間切れは null"
                    ]
                ]
            },
            {
                "h": "よく使うイベント",
                "rows": [
                    [
                        "gameStart / gameOver / gameClear",
                        "ゲームの開始と終了"
                    ],
                    [
                        "keydown / keyup",
                        "キー入力"
                    ],
                    [
                        "settingsChange",
                        "設定が変わった"
                    ],
                    [
                        "screenReset",
                        "画面スロットが初期化された"
                    ],
                    [
                        "achievementUnlock",
                        "実績を解除した"
                    ],
                    [
                        "questProgress / questComplete",
                        "クエストの進み"
                    ],
                    [
                        "dialogueStart / dialogueNode / dialogueEnd",
                        "会話"
                    ],
                    [
                        "modRegister",
                        "Mod が登録された"
                    ],
                    [
                        "securityPolicy",
                        "ポリシーが変わった"
                    ],
                    [
                        "menuButtonClick",
                        "メニューのボタンが押された"
                    ],
                    [
                        "localChat",
                        "プレイヤーがチャットを送った { text }。本体はポインター固定を外さずに記録する"
                    ],
                    [
                        "stageRequest",
                        "ステージに入る依頼 { id, handled, result }"
                    ]
                ]
            }
        ]
    },
    {
        "id": "entity",
        "title": "api.entity",
        "intro": "実体の登録・出現・タグ・検索",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "entity.setPosition",
                        "敵（enemy）など実体の位置を変える"
                    ],
                    [
                        "entity.setPosition — y",
                        "yを指定しないときは地面の高さに合う"
                    ],
                    [
                        "entity",
                        "実体の登録・出現・タグ・検索"
                    ]
                ]
            }
        ]
    },
    {
        "id": "item",
        "title": "api.item",
        "intro": "アイテムと所持品",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "item",
                        "アイテムと所持品"
                    ]
                ]
            },
            {
                "h": "アイテム",
                "rows": [
                    [
                        "item.add({id, name, description})",
                        "アイテムを登録する"
                    ],
                    [
                        "item.give(playerId, id, count?)",
                        "所持品に入れる"
                    ],
                    [
                        "item.take(playerId, id, count?)",
                        "所持品から出す"
                    ],
                    [
                        "item.count / has / itemsOf",
                        "数と一覧"
                    ],
                    [
                        "item.use(id, fn) / trigger(playerId, id)",
                        "使ったときの処理"
                    ],
                    [
                        "item.recipe({id?, ingredients, result, count?, onCraft?})",
                        "レシピを登録する。ingredients は { アイテムID: 個数 } か [{id, count}]"
                    ],
                    [
                        "item.getRecipe(id) / listRecipes() / removeRecipe(id)",
                        "登録済みレシピを読む・消す"
                    ],
                    [
                        "item.canCraft(playerId, recipeId)",
                        "素材が揃っているか"
                    ],
                    [
                        "item.craft(playerId, recipeId)",
                        "素材を消費して完成品を渡す。揃っていなければ false"
                    ]
                ]
            }
        ]
    },
    {
        "id": "object",
        "title": "api.object",
        "intro": "置物などのデータを登録する。",
        "blocks": [
            {
                "rows": [
                    [
                        "add(data)",
                        "データを登録する。id が要る"
                    ],
                    [
                        "get(id) / remove(id) / replace(id, data)",
                        "読む・消す・差し替える"
                    ],
                    [
                        "interact(id, callback)",
                        "触ったときの処理を付ける"
                    ]
                ]
            }
        ]
    },
    {
        "id": "player",
        "title": "api.player",
        "intro": "体力・位置・所持品・テレポート・ダメージ",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "player",
                        "体力・位置・所持品・テレポート・ダメージ"
                    ],
                    [
                        "player.local / position / getHealth / setHealth / isAlive",
                        "ゲームのプレイヤーを直接読む・書く"
                    ],
                    [
                        "player.setPosition / teleport",
                        "プレイヤーの位置を変える"
                    ]
                ]
            }
        ]
    },
    {
        "id": "map",
        "title": "api.map",
        "intro": "マップ（環境）の切り替え",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "map",
                        "マップ（環境）の切り替え"
                    ]
                ]
            },
            {
                "h": "マップ",
                "rows": [
                    [
                        "map.add({id, name, environment, spawn})",
                        "マップを登録する。environment は background / fog / ambient"
                    ],
                    [
                        "map.load(id)",
                        "マップを適用する"
                    ],
                    [
                        "map.unload()",
                        "元の森に戻す"
                    ],
                    [
                        "map.current() / currentMap() / list()",
                        "今のマップと一覧"
                    ]
                ]
            }
        ]
    },
    {
        "id": "stage",
        "title": "api.stage",
        "intro": "ステージを定義側で作れる。鍵・日記・出口の位置、飾りのモデル、鍵と日記のモデル、地面の高さを全部指定できる。<code>custom: true</code> を使うと、鍵と日記の枠に縛られず、任意の拾える物・地形・目的・HUD・達成条件・毎フレーム処理まで自分で決められる。",
        "blocks": [
            {
                "h": "ステージの定義",
                "rows": [
                    [
                        "add(data) / define(data)",
                        "ステージを登録する"
                    ],
                    [
                        "get(id) / has(id) / list() / ids()",
                        "読む・確認・一覧"
                    ],
                    [
                        "remove(id)",
                        "消す"
                    ],
                    [
                        "current() / currentStage()",
                        "今のステージIDと定義"
                    ],
                    [
                        "state(id?)",
                        "実行中のカスタムステージの状態（プレイヤー位置、拾った数、経過時間、達成したか）"
                    ],
                    [
                        "enter(id) / load(id) / goto(id)",
                        "入る"
                    ],
                    [
                        "next() / nextStage(id?)",
                        "次のステージ（next が無ければ order の次）"
                    ],
                    [
                        "leave() / reset(id?)",
                        "出る・進み具合を戻す"
                    ],
                    [
                        "progress(id?) / setProgress(id, data)",
                        "鍵・日記・拾い物の進み具合（keys / diaries / completed / pickups / keyIndices / diaryIndices）。keyIndices と diaryIndices は拾った鍵・日記の番号（index）"
                    ],
                    [
                        "isComplete(id?) / complete(id?)",
                        "全部集めたか・集めたことにする"
                    ],
                    [
                        "snapshot() / restore(data)",
                        "進み具合の保存と復元"
                    ]
                ]
            },
            {
                "h": "定義に書けるもの",
                "rows": [
                    [
                        "id / name / order",
                        "ID・名前・順番。出口に着くと、全収集なら次へ、最後ならクリア画面"
                    ],
                    [
                        "requiredKeys / requiredDiaries",
                        "クリアに必要な鍵と日記の数"
                    ],
                    [
                        "spawn {x,y?,z}",
                        "入ったときの位置"
                    ],
                    [
                        "keys [{x,y?,z}]",
                        "鍵を置く場所。keyModel があればその見た目になる"
                    ],
                    [
                        "diaries [{x,y?,z,text?}]",
                        "日記を置く場所。text があれば読める文になる"
                    ],
                    [
                        "exit {x,y?,z,radius?} / exit: false",
                        "出口の位置と近づく距離（既定 3）。false なら出口を置かない"
                    ],
                    [
                        "decor [{file|model|id,shape,x,y?,z,...}]",
                        "飾り。file はパス、model / id は登録したモデルID。モデルが無いときは shape（box/sphere/cylinder/cone/plane/torus）、width/height/depth/radius/size、color、emissive、opacity で図形を置ける。light: {color,intensity,distance,x?,y?,z?} で光も置ける"
                    ],
                    [
                        "keyModel / diaryModel",
                        "鍵と日記の見た目。モデルIDかパス"
                    ],
                    [
                        "groundY",
                        "敵と置いた物の地面の高さ。床上げステージ用"
                    ],
                    [
                        "environment / map / next / isFinal",
                        "霧と背景、使うマップ、次のステージ、最後のステージか"
                    ],
                    [
                        "enemyPatrolSpeed / enemyChaseSpeed",
                        "敵の速さ"
                    ],
                    [
                        "onEnter(stage, def) / onExit(stage, next)",
                        "入ったとき・出たときの処理"
                    ]
                ]
            },
            {
                "h": "完全カスタム（custom: true）",
                "intro": "custom を付けると、既定の鍵・日記・出口ルールを止めて、自分でステージのルールを書ける。出口は exit を書いたときだけ置かれ、達成には completeWhen が true になるか、api.stage.complete(id) を呼ぶ。",
                "rows": [
                    [
                        "custom",
                        "true でカスタムモード。requiredKeys / requiredDiaries の既定は 0"
                    ],
                    [
                        "pickups [{id?,x,y?,z,model?|file?,shape?,size?,color?,radius?,hidden?,keep?,sound?,label?,text?,onPickup?}]",
                        "任意の拾える物。鍵・日記とは別枠で、見た目・拾う距離・拾ったときの処理を決められる。拾うと stagePickup イベントも出る。拾った id は進捗の pickups に残り、セーブ・ロードや再入場で復活しない"
                    ],
                    [
                        "heightAt(x, z) / groundColor",
                        "地面の高さ関数と地面の色。地形ごと変えられる"
                    ],
                    [
                        "forest / enemy",
                        "false で既定の森（木・岩・壁）を隠す / false で敵を出さない"
                    ],
                    [
                        "objective / hud",
                        "目的と HUD の文。文字列か (state) => string。hud: false か未指定で HUD を隠す"
                    ],
                    [
                        "completeWhen(state)",
                        "毎フレーム評価する達成条件。true になったら完了扱いになり、onComplete と stageComplete が走る"
                    ],
                    [
                        "onUpdate(api, stage, dt, state) / onPickup(api, stage, pickup, state) / onComplete(api, stage, state)",
                        "毎フレーム処理・拾ったとき・達成したときの処理。state は state(id?) で取得できるものと同じ"
                    ]
                ]
            },
            {
                "h": "<code>.glb</code> モデル (tex付き)",
                "intro": "読み込みは正規の <code>THREE.GLTFLoader</code>（three@0.128.0 同梱）で行う。テクスチャ・法線・UV付きの GLB と GLTF を読める。ファイル名を直接指定するか、先にモデルへ登録してIDで指定する。同じモデルを複数置くときは自動で複製される。鍵・日記・飾りだけでなく、pickups（任意の拾い物）にも model / file で GLB を指定できる。",
                "code": "api.model.add({ id: \"my-cube\", file: \"mods/my-mod/cube-tex.glb\" });\napi.resource.model(\"cube-file\", \"mods/my-mod/cube-tex.glb\");\n\napi.stage.add({\n    id: \"my-stage\", name: \"自作ステージ\", order: 2,\n    requiredKeys: 1, requiredDiaries: 0,\n    keys: [{ x: 6, z: 3 }],\n    diaries: [{ x: -3, z: 4, text: \"ここに手がかり\" }],\n    exit: { x: 14, z: -6 }, spawn: { x: 0, z: 0 },\n    keyModel: \"my-cube\",\n    decor: [\n        { file: \"my-cube\", x: -6, z: -4, scale: 2 },\n        { file: \"mods/my-mod/cube-tex.glb\", x: 8, z: 8 }\n    ],\n    pickups: [\n        { id: \"gem\", model: \"my-cube\", x: 2, z: 2, scale: 1.5 }\n    ]\n});"
            },
            {
                "h": "今のステージに入る",
                "code": "api.stage.enter(\"my-stage\");\napi.command.add(\"mystage\", () => api.stage.enter(\"my-stage\"));"
            },
            {
                "h": "例: 完全カスタムステージ",
                "intro": "鍵も日記も使わず、光る玉を 3 個拾い、独自の地形と図形の建物を置き、3 個集めたら達成、出口に着いたら次のステージへ進む。",
                "code": "api.stage.add({\n    id: \"my-custom\", name: \"テスト用の部屋\", order: 99,\n    custom: true,\n    spawn: { x: 0, z: 0 },\n    forest: false,\n    enemy: false,\n    heightAt: (x, z) => Math.sin(x * 0.1) * 0.5,\n    groundColor: \"#26303a\",\n    objective: (s) => `光る玉を集めろ（${s.pickupsTaken} / ${s.pickupsTotal}）`,\n    hud: (s) => `玉: ${s.pickupsTaken} / ${s.pickupsTotal}`,\n    exit: { x: 0, z: -12 },\n    decor: [\n        { shape: \"cylinder\", radius: 0.5, height: 4, x: 4, z: 4, color: 0x8888aa, emissive: 0x222244 },\n        { shape: \"box\", width: 2, height: 0.5, depth: 2, x: -4, z: 4, color: 0x554433 },\n        { light: { color: 0xffaa66, intensity: 1.5, distance: 18, y: 3 } }\n    ],\n    pickups: [\n        { id: \"orb1\", x: 3, z: 2, color: 0x66ffff, shape: \"sphere\", size: 0.8, sound: \"sfx.pickupKey\" },\n        { id: \"orb2\", x: -3, z: 2, color: 0x66ffff, shape: \"sphere\", size: 0.8, sound: \"sfx.pickupKey\" },\n        { id: \"orb3\", x: 0, z: -4, color: 0x66ffff, shape: \"sphere\", size: 0.8, sound: \"sfx.pickupKey\" }\n    ],\n    completeWhen: (s) => s.pickupsTaken >= s.pickupsTotal,\n    onComplete: (api, stage, s) => {\n        api.ui.notification(\"すべて集めた。出口へ向かえ\");\n    },\n    onUpdate: (api, stage, dt, s) => {\n        // 毎フレームの処理をここに書ける（時間制限など）\n    }\n});\n\napi.stage.enter(\"my-custom\");"
            }
        ]
    },
    {
        "id": "world",
        "title": "api.world",
        "intro": "時刻・天気・霧",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "world",
                        "時刻・天気・霧"
                    ]
                ]
            }
        ]
    },
    {
        "id": "texture",
        "title": "api.texture",
        "intro": "テクスチャのファイルを登録する。",
        "blocks": [
            {
                "rows": [
                    [
                        "add(id, file) / replace(id, file)",
                        "登録する・差し替える"
                    ],
                    [
                        "get(id) / remove(id)",
                        "読む・消す"
                    ]
                ]
            }
        ]
    },
    {
        "id": "model",
        "title": "api.model",
        "intro": "3D モデルを登録する。ステージの decor と keyModel / diaryModel から参照できる。",
        "blocks": [
            {
                "rows": [
                    [
                        "add(data)",
                        "モデルを登録する。data は { id, file }"
                    ],
                    [
                        "get(id) / replace(id, data) / remove(id)",
                        "読む・差し替える・消す"
                    ]
                ]
            },
            {
                "code": "api.model.add({ id: \"my-cube\", file: \"mods/my-mod/cube-tex.glb\" });\napi.resource.model(\"cube-file\", \"mods/my-mod/cube-tex.glb\");"
            }
        ]
    },
    {
        "id": "animation",
        "title": "api.animation",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>AnimationData</code> などを参照。",
        "blocks": [
            {
                "h": "animation — アニメーション",
                "rows": [
                    [
                        "add(data)",
                        "data は { id, clip?, tracks?, duration?, loop?, repeats?, speed? }"
                    ],
                    [
                        "play(id, target)",
                        "THREE.AnimationMixer で再生する。target は THREE.Object3D / \"enemy\" / 個体ID。失敗したら false"
                    ],
                    [
                        "stop(id, target)",
                        "そのアニメーションを止める"
                    ],
                    [
                        "tracks",
                        "{ name, times, values } の配列を THREE.KeyframeTrack に変換する"
                    ],
                    [
                        "enemyWalk",
                        "クリップ無しの登録だけでも敵の歩きアニメーションを再生できる（サンプル参照）"
                    ]
                ]
            },
            {
                "code": "api.animation.add({ id: \"enemyWalk\", loop: true });\napi.animation.play(\"enemyWalk\", \"enemy\");\napi.animation.stop(\"enemyWalk\", \"enemy\");"
            }
        ]
    },
    {
        "id": "sound",
        "title": "api.sound",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>SoundAPI</code> などを参照。",
        "blocks": [
            {
                "h": "sound — サウンド",
                "rows": [
                    [
                        "add(id, file)",
                        "音源ファイルを登録する。同じ id の内蔵音よりファイル音が優先される。パスはゲーム起点で解決される"
                    ],
                    [
                        "play(id, volume = 1, { loop })",
                        "再生する。ループ再生は loop: true。失敗したら false を返す。内蔵音はファイル無しで鳴らせる"
                    ],
                    [
                        "pause(id) / resume(id)",
                        "一時停止 / 再開。再生中の音にだけ効く"
                    ],
                    [
                        "seek(id, seconds)",
                        "再生位置を秒単位で変える"
                    ],
                    [
                        "setVolume(id, volume)",
                        "0〜1 で音量を変える"
                    ],
                    [
                        "isPlaying(id)",
                        "再生中かどうか"
                    ],
                    [
                        "stop(id)",
                        "止めて先頭に戻す"
                    ]
                ]
            },
            {
                "h": "内蔵音（Web Audio API）",
                "rows": [
                    [
                        "sfx.pickupKey",
                        "鍵を拾った音。低く鈍い金属音＋軋み（ホラー寄り）"
                    ],
                    [
                        "sfx.pickupDiary",
                        "日記を拾った音。紙のこすれ＋低い唸り"
                    ],
                    [
                        "sfx.exitOpen",
                        "鍵が全部そろって出口が開いた音。低い不協和な鐘の2音＋金属の軋み"
                    ],
                    [
                        "sfx.clear",
                        "ステージクリアの音。低い不協和な持続音で静かに終わる（明るいファンファーレではない）"
                    ],
                    [
                        "sfx.gameOver",
                        "ゲームオーバーの音。低い唸りが下がって急に切れる＋ノイズ"
                    ],
                    [
                        "sfx.flashlight",
                        "懐中電灯をつけた・消した音"
                    ],
                    [
                        "sfx.uiClick",
                        "UIクリック音。Modが使ってもよい"
                    ],
                    [
                        "sfx.footstep / sfx.footstepRun",
                        "歩く・走るときの足音。濡れた地面のような低いザッという音。歩く速さに合わせて自動で鳴る"
                    ],
                    [
                        "sfx.enemyStep",
                        "敵の足音。重く低い音＋引きずる音。敵が近いほど大きく聞こえる"
                    ],
                    [
                        "sfx.enemyAlert",
                        "敵がこちらに気づいた瞬間の唸り声。低い唸りに軋みを重ねる"
                    ],
                    [
                        "sfx.heartbeat",
                        "敵が近づいたときの心臓の音。近いほど速く鳴る"
                    ],
                    [
                        "sfx.breathe",
                        "敵から逃げ切った直後の荒い息"
                    ]
                ]
            },
            {
                "code": "api.sound.add(\"beep\", \"mods/my-mod/beep.wav\");\napi.sound.play(\"beep\", 0.8);\napi.sound.play(\"sfx.uiClick\", 0.6);"
            }
        ]
    },
    {
        "id": "shader",
        "title": "api.shader",
        "intro": "2.5.0 で本体が実際に処理するようになった。実シェーダーではなく canvas の CSS フィルタとして反映する。",
        "blocks": [
            {
                "rows": [
                    [
                        "shader.add(data) / apply(id) / disable()",
                        "data は { id, css?, filter? }。filter は grayscale / sepia / blur / brightness / contrast / saturate / hueRotate"
                    ]
                ]
            }
        ]
    },
    {
        "id": "renderer",
        "title": "api.renderer",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>RendererAPI</code> などを参照。",
        "blocks": [
            {
                "rows": [
                    [
                        "renderer.setQuality(\"low\"|\"medium\"|\"high\")",
                        "renderer.setPixelRatio を変える"
                    ],
                    [
                        "renderer.reload()",
                        "サイズを戻して再描画する"
                    ]
                ]
            }
        ]
    },
    {
        "id": "particle",
        "title": "api.particle",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>ParticleData</code> などを参照。",
        "blocks": [
            {
                "h": "particle — パーティクル",
                "rows": [
                    [
                        "add(data)",
                        "data は { id, count?, color?, size?, duration?, spread?, up? }"
                    ],
                    [
                        "spawn(id, position)",
                        "position から放射状に飛ばして、時間で透明化しながら消える"
                    ]
                ]
            }
        ]
    },
    {
        "id": "lighting",
        "title": "api.lighting",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>LightingAPI</code> などを参照。",
        "blocks": [
            {
                "rows": [
                    [
                        "lighting.setAmbient(value)",
                        "数値で強さ、{ intensity, color } で色も変えられる"
                    ],
                    [
                        "lighting.setFogColor(color)",
                        "フォグと背景の色を変える"
                    ]
                ]
            }
        ]
    },
    {
        "id": "camera",
        "title": "api.camera",
        "intro": "カメラの位置と揺れだけを触れる。場面の再生は api.scene を使う。",
        "blocks": [
            {
                "rows": [
                    [
                        "position",
                        "今の位置 { x, y, z }"
                    ],
                    [
                        "move(pos) / rotate(rot) / reset()",
                        "位置を変える・向きを変える・戻す"
                    ],
                    [
                        "shake(power, time)",
                        "カメラを揺らす"
                    ]
                ]
            }
        ]
    },
    {
        "id": "postEffect",
        "title": "api.postEffect",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>PostEffectData</code> などを参照。",
        "blocks": [
            {
                "rows": [
                    [
                        "postEffect.add(data) / enable(id) / disable(id)",
                        "shader と同じ形式。shader と同時に効く"
                    ]
                ]
            }
        ]
    },
    {
        "id": "ui",
        "title": "api.ui",
        "intro": "メニューは HTML を流し込む。HTML は script / iframe / on* 属性を落としてから入る。",
        "blocks": [
            {
                "h": "UIAPI",
                "rows": [
                    [
                        "addMenu({id}) / showMenu / hide",
                        "メニューの作成と表示"
                    ],
                    [
                        "setHTML / appendHTML / clear",
                        "中身の差し替え"
                    ],
                    [
                        "addButton(menu, id, data)",
                        "メニューにボタン追加"
                    ],
                    [
                        "addMainMenuButton({id,label,onClick})",
                        "タイトル画面にボタン追加"
                    ],
                    [
                        "removeMainMenuButton(id)",
                        "タイトル画面のボタンを削除"
                    ],
                    [
                        "mainMenuButtons()",
                        "自分が足したタイトル画面のボタン一覧"
                    ],
                    [
                        "confirm(options) → boolean",
                        "はい / いいえのダイアログ。ゲームの見た目で出る"
                    ],
                    [
                        "prompt(options) → string | null",
                        "文字を 1 つ入れるダイアログ。やめると null"
                    ],
                    [
                        "isOpen(id) / openMenus()",
                        "メニューが開いているか、開いている一覧"
                    ],
                    [
                        "closeAllMenus()",
                        "開いているメニューを全部閉じる"
                    ],
                    [
                        "notification(text, type)",
                        "通知。type は info / success / warn / error"
                    ],
                    [
                        "addStyle(css, id?) / removeStyle",
                        "CSS の追加"
                    ],
                    [
                        "setImage / setVideo / setMusic",
                        "画像・動画・BGM"
                    ]
                ]
            },
            {
                "h": "例: 確認と入力",
                "intro": "<code>confirm</code> と <code>prompt</code> は Promise を返す。ゲームを止める <code>alert()</code> は使わない。",
                "code": "api.ui.addMainMenuButton({\n    id: \"rename\",\n    label: \"名前を変える\",\n    onClick: async () => {\n        const name = await api.ui.prompt({\n            title: \"プレイヤー名\",\n            message: \"新しい名前を入れて\",\n            defaultValue: \"Wanderer\",\n            maxLength: 24\n        });\n\n        if(name == null) return;\n\n        if(await api.ui.confirm({ title: \"確認\", message: `${name} にする？` })){\n            api.storage.set(\"my-mod\", \"name\", name);\n            api.ui.notification(\"保存した\", \"success\");\n        }\n    }\n});"
            }
        ]
    },
    {
        "id": "movie",
        "title": "api.movie",
        "intro": "映像の再生",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "movie",
                        "映像の再生"
                    ]
                ]
            },
            {
                "h": "動画",
                "rows": [
                    [
                        "movie.play({src, loop, muted, volume, fit, skippable})",
                        "src はゲームフォルダのパスか URL"
                    ],
                    [
                        "movie.stop() / pause() / resume() / seek(秒)",
                        "止める・一時停止・再開・移動"
                    ],
                    [
                        "movie.setVolume(0-1)",
                        "音量"
                    ],
                    [
                        "movie.isPlaying(id?) / current()",
                        "再生中か、今の映像"
                    ],
                    [
                        "event.on(\"movieEnd\", fn)",
                        "終了・スキップ・エラーのとき。reason を見る"
                    ]
                ]
            }
        ]
    },
    {
        "id": "quest",
        "title": "api.quest",
        "intro": "目標・進捗・追跡・ジャーナル",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "quest",
                        "目標・進捗・追跡・ジャーナル"
                    ]
                ]
            }
        ]
    },
    {
        "id": "story",
        "title": "api.story",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>StoryScene</code> などを参照。",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "scene / story / horror",
                        "場面・演出・怖さ"
                    ]
                ]
            },
            {
                "h": "story — ストーリー",
                "rows": [
                    [
                        "addScene(data) / play(id) / stop()",
                        "data は { id, movie?, scene?, dialogue?, character?, text?, sound? }。あるものから順に movie → scene → dialogue の順で再生する"
                    ],
                    [
                        "dialogue(character, text)",
                        "会話オーバーレイに1文だけ表示する"
                    ]
                ]
            }
        ]
    },
    {
        "id": "horror",
        "title": "api.horror",
        "intro": "2.5.0 で本体が実際に処理するようになった。型は <code>api/forget-api.d.ts</code> の <code>JumpscareData</code> などを参照。",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "scene / story / horror",
                        "場面・演出・怖さ"
                    ]
                ]
            },
            {
                "h": "horror — ホラー演出",
                "rows": [
                    [
                        "addJumpscare(data) / playJumpscare(id)",
                        "data は { id, image?, sound?, duration?, shakePower? }。画像を全画面表示して duration ms で消える"
                    ],
                    [
                        "setFear(value)",
                        "0〜1。フォグ密度を最大2.5倍にする"
                    ],
                    [
                        "setAtmosphere(data)",
                        "{ fog, fogColor, background, ambient, fear } をまとめて変える"
                    ],
                    [
                        "fog(value)",
                        "フォグ密度を変える"
                    ]
                ]
            }
        ]
    },
    {
        "id": "save",
        "title": "api.save",
        "intro": "保存",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "save",
                        "保存"
                    ]
                ]
            }
        ]
    },
    {
        "id": "config",
        "title": "api.config",
        "intro": "設定",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "config",
                        "設定"
                    ]
                ]
            }
        ]
    },
    {
        "id": "achievement",
        "title": "api.achievement",
        "intro": "実績の追加と解除",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "achievement",
                        "実績の追加と解除"
                    ],
                    [
                        "achievement",
                        "実績の登録と解除"
                    ]
                ]
            },
            {
                "h": "実績",
                "rows": [
                    [
                        "achievement.add({id, name, description, target})",
                        "実績を登録する"
                    ],
                    [
                        "achievement.unlock(id)",
                        "解除する"
                    ],
                    [
                        "achievement.progress(id, n, target?)",
                        "進捗を書く。目標に届くと解除"
                    ],
                    [
                        "achievement.get / has / list / counts / percent",
                        "読む"
                    ],
                    [
                        "achievement.reset(id?)",
                        "戻す"
                    ]
                ]
            }
        ]
    },
    {
        "id": "math",
        "title": "api.math",
        "intro": "計算",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "math.clamp/lerp/distance",
                        "計算"
                    ]
                ]
            }
        ]
    },
    {
        "id": "timer",
        "title": "api.timer",
        "intro": "タイマー",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "timer.setTimeout/setInterval/clear",
                        "タイマー"
                    ]
                ]
            }
        ]
    },
    {
        "id": "file",
        "title": "api.file",
        "intro": "書き込み先は 3 つの領域に分かれる。パスは <code>..</code>・シンボリックリンク・制御文字・予約名で外に出られない。",
        "blocks": [
            {
                "h": "領域",
                "rows": [
                    [
                        "api.file.area(\"sandbox\")",
                        "ゲームフォルダ全体。追加権限なし",
                        "base"
                    ],
                    [
                        "api.file.area(\"mod\")",
                        "mods/&lt;自分の Mod&gt;/ だけ",
                        "fs:mod"
                    ],
                    [
                        "api.file.area(\"shared\")",
                        "shared/ だけ。Mod 間で共有",
                        "fs:shared"
                    ]
                ]
            },
            {
                "h": "ScopedFileAPI",
                "rows": [
                    [
                        "read(path) / write(path, data)",
                        "文字列の読み書き"
                    ],
                    [
                        "append(path, data)",
                        "追記"
                    ],
                    [
                        "exists(path) / size(path)",
                        "存在と大きさ"
                    ],
                    [
                        "remove(path) / mkdir(path)",
                        "削除と作成"
                    ],
                    [
                        "list(dir?) / stat(path)",
                        "一覧と情報"
                    ],
                    [
                        "readJSON(path, fallback?)",
                        "JSON を読む"
                    ],
                    [
                        "writeJSON(path, value, opts?)",
                        "JSON を書く"
                    ],
                    [
                        "copy(from, to) / move(from, to)",
                        "コピーと移動"
                    ]
                ]
            },
            {
                "h": "例",
                "code": "const store = api.file.area(\"mod\");\nif(!store) return api.logger.warn(\"fs:mod is not allowed\");\n\nstore.writeJSON(\"state.json\", { visits: 1 });\nconst saved = store.readJSON(\"state.json\", {});"
            }
        ]
    },
    {
        "id": "input",
        "title": "api.input",
        "intro": "生のキー状態も読める。ゲーム側の入力を壊さないように、必要なときだけ使う。",
        "blocks": [
            {
                "h": "InputAPI",
                "intro": "生のキー状態も読める。ゲーム側の入力を壊さないように、必要なときだけ使う。",
                "rows": [
                    [
                        "isKeyDown(code) / pressed / released",
                        "状態"
                    ],
                    [
                        "axis(neg, pos) / vector2(...)",
                        "移動量"
                    ],
                    [
                        "bind(action, codes) / action(name)",
                        "名前付きの操作"
                    ],
                    [
                        "lockMouse() / unlockMouse()",
                        "ポインタロック"
                    ],
                    [
                        "chat (C)",
                        "チャットを開く。Esc で閉じる。一時停止しない"
                    ],
                    [
                        "command (T / /)",
                        "コマンド欄を開く。Esc で閉じる"
                    ]
                ]
            }
        ]
    },
    {
        "id": "localization",
        "title": "api.localization",
        "intro": "言語とキーを指定して訳を引く。表示名もここで設定する。",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "localization.get(lang, key)",
                        "言語とキーを指定して引く"
                    ],
                    [
                        "localization.setName(code, name) / nameOf(code)",
                        "表示名を設定／取得"
                    ],
                    [
                        "localization.removeLanguage(code)",
                        "言語を消す（ja/en は消せない）"
                    ]
                ]
            }
        ]
    },
    {
        "id": "lang",
        "title": "api.lang",
        "intro": "訳を登録する。言語を変えると設定の言語欄と設定ファイルにも反映される。",
        "blocks": [
            {
                "rows": [
                    [
                        "lang.add(key, text, lang?)",
                        "訳を 1 つ足す"
                    ],
                    [
                        "lang.addAll(lang, {...})",
                        "まとめて足す"
                    ],
                    [
                        "lang.setLanguage(lang)",
                        "言語を変える。設定の言語欄と設定ファイルにも反映される"
                    ],
                    [
                        "lang.get(key, fallback?) / has / keys / languages",
                        "読む"
                    ],
                    [
                        "lang.t(key, {name})",
                        "訳して {name} を埋める"
                    ],
                    [
                        "lang.addLocales({ en: {...}, ja: {...} })",
                        "言語をまとめて登録"
                    ],
                    [
                        "lang.register(code, name, table?)",
                        "言語を登録し、設定欄に出す"
                    ],
                    [
                        "lang.addLocales(locales, { names })",
                        "表示名つきでまとめて登録"
                    ]
                ]
            }
        ]
    },
    {
        "id": "debug",
        "title": "api.debug",
        "intro": "計測",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "debug.profiler(label)",
                        "計測"
                    ]
                ]
            }
        ]
    },
    {
        "id": "command",
        "title": "api.command",
        "intro": "コマンドは <code>/</code>（または <code>T</code>）で開く入力欄から実行する。チャットは <code>C</code> で開く。どちらもポインター固定を外さないので一時停止しない。チャットを送ると <code>localChat</code> イベントが出る。キーはコード名（<code>KeyM</code> など）で登録する。<code>KeyC</code> はチャット専用で Mod のキー割り当てに渡されない。",
        "blocks": [
            {
                "h": "CommandAPI",
                "rows": [
                    [
                        "add(name, fn, options?)",
                        "コマンドを足す。options は description / usage / aliases"
                    ],
                    [
                        "remove(name)",
                        "消す"
                    ],
                    [
                        "execute(text)",
                        "文字列から実行する"
                    ],
                    [
                        "list() / has(name)",
                        "一覧と確認"
                    ],
                    [
                        "help(name?)",
                        "使い方"
                    ]
                ]
            },
            {
                "h": "例",
                "code": "api.command.add(\"where\", (args) => {\n    const p = api.player.get(\"player\");\n    api.logger.info(JSON.stringify(p?.position));\n}, { description: \"今の位置を出す\" });"
            }
        ]
    },
    {
        "id": "scene",
        "title": "api.scene",
        "intro": "演出中に敵を止める（既定はプレイヤー停止に連動）",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "scene freezeEnemy",
                        "演出中に敵を止める（既定はプレイヤー停止に連動）"
                    ],
                    [
                        "scene / story / horror",
                        "場面・演出・怖さ"
                    ]
                ]
            },
            {
                "h": "場面（カメラ）",
                "rows": [
                    [
                        "scene.play({shots: [{position, lookAt, duration}]})",
                        "カメラを動かす。移動が終わると Promise が返る"
                    ],
                    [
                        "scene.add({id, shots}) / play(id)",
                        "場面を登録して再生する"
                    ],
                    [
                        "scene.stop() / isPlaying() / current()",
                        "止める・再生中か・今の場面"
                    ],
                    [
                        "scene.get / list / remove",
                        "登録した場面の一覧と削除"
                    ],
                    [
                        "lock / restore / transition / fov",
                        "操作を止める・元に戻す・移動時間・画角"
                    ]
                ],
                "code": "api.scene.play({\n    transition: 1000,\n    shots: [\n        { position: { x: 0, y: 12, z: 0 }, lookAt: { x: 0, y: 1, z: 0 }, duration: 3000 },\n        { position: { x: 20, y: 3, z: 10 }, lookAt: { x: 0, y: 1, z: 0 }, duration: 2000 }\n    ]\n});"
            }
        ]
    },
    {
        "id": "network",
        "title": "api.network",
        "intro": "HTTPS は <code>net:https</code>、HTTP は <code>net:http</code>、任意ホストは <code>net:any</code>。1 分あたりの回数と本文の大きさに上限がある。",
        "blocks": [
            {
                "h": "メソッド",
                "rows": [
                    [
                        "request(url, options)",
                        "応答全体を返す"
                    ],
                    [
                        "get(url, options)",
                        "JSON を返す"
                    ],
                    [
                        "post(url, data, options)",
                        "JSON を送って JSON を受ける"
                    ],
                    [
                        "send(url, data)",
                        "応答をそのまま返す"
                    ],
                    [
                        "receive(channel, cb)",
                        "チャンネル購読"
                    ],
                    [
                        "disconnect()",
                        "進行中の通信を止める"
                    ]
                ]
            },
            {
                "h": "制限",
                "rows": [
                    [
                        "maxResponseBytes",
                        "応答の上限。既定 1MB"
                    ],
                    [
                        "ユーザー情報つき URL",
                        "拒否（user:pass@host）"
                    ],
                    [
                        "https / http 以外",
                        "拒否"
                    ],
                    [
                        "LAN・localhost",
                        "allowPrivateHosts が false なら拒否"
                    ],
                    [
                        "回数",
                        "Mod ごとに 1 分あたり maxNetworkPerMinute"
                    ]
                ]
            },
            {
                "h": "例",
                "code": "const data = await api.network.get(\"https://example.com/list.json\");\napi.logger.info(String(data.length));"
            }
        ]
    },
    {
        "id": "menu",
        "title": "api.menu",
        "intro": "api.ui への別名。同じメニューを触れる。",
        "blocks": [
            {
                "rows": [
                    [
                        "get / show / hide(id)",
                        "メニューを読む・開く・閉じる"
                    ],
                    [
                        "setHTML / appendHTML / clear(id, ...)",
                        "中身を差し替える"
                    ],
                    [
                        "addStyle / removeStyle(css, id?)",
                        "CSS の追加"
                    ],
                    [
                        "addButton(menuId, data) / removeButton(menuId, buttonId)",
                        "ボタンの追加と削除"
                    ],
                    [
                        "addMainMenuButton(data) / removeMainMenuButton(id)",
                        "タイトル画面のボタン"
                    ],
                    [
                        "confirm(options) / prompt(options)",
                        "api.ui と同じダイアログ"
                    ],
                    [
                        "setBackground / setBackgroundColor / setVideo / setMusic(id, ...)",
                        "背景と音楽"
                    ],
                    [
                        "setText(id, text) / setImage(id, ...)",
                        "文字と画像"
                    ]
                ]
            }
        ]
    },
    {
        "id": "registry",
        "title": "api.registry",
        "intro": "種類とIDでデータを登録して取り出す。",
        "blocks": [
            {
                "rows": [
                    [
                        "register(type, id, value)",
                        "登録する"
                    ],
                    [
                        "get(type, id) / getAll(type)",
                        "読む・一覧"
                    ],
                    [
                        "remove(type, id)",
                        "消す"
                    ]
                ]
            }
        ]
    },
    {
        "id": "mod",
        "title": "api.mod",
        "intro": "Mod の登録と有効・無効を切り替える。",
        "blocks": [
            {
                "rows": [
                    [
                        "register(data)",
                        "Mod を登録する。name が要る"
                    ],
                    [
                        "get(name) / list() / isLoaded(name)",
                        "読む・一覧・入っているか"
                    ],
                    [
                        "enable(name) / disable(name) / reload(name)",
                        "有効化・無効化・再読み込み"
                    ],
                    [
                        "getMetadata(name)",
                        "name / author / version / description を読む"
                    ]
                ]
            }
        ]
    },
    {
        "id": "dependency",
        "title": "api.dependency",
        "intro": "必要な Mod が入っているか確認する。",
        "blocks": [
            {
                "rows": [
                    [
                        "require(name)",
                        "その Mod が入っているか"
                    ],
                    [
                        "optional(name)",
                        "require と同じ"
                    ],
                    [
                        "check(list)",
                        "一覧の Mod が全部入っているか"
                    ]
                ]
            }
        ]
    },
    {
        "id": "game",
        "title": "api.game",
        "intro": "ゲームを始める・動いているか見る",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "game.start / isRunning",
                        "ゲームを始める・動いているか見る"
                    ],
                    [
                        "game.pause / resume / isPaused",
                        "ゲームの一時停止と確認"
                    ],
                    [
                        "game.setMultiplayer / isMultiplayer",
                        "マルチプレイ中かをゲームに知らせる"
                    ]
                ]
            },
            {
                "h": "例: Mod からゲームを始める",
                "intro": "<code>game.start()</code> はタイトル画面からニューゲームを始める。走っていれば何もせず false を返す。",
                "code": "if(!api.game.isRunning()){\n    api.game.start({ showControls: false });\n}"
            }
        ]
    },
    {
        "id": "permission",
        "title": "api.permission",
        "intro": "権限の確認と、役割（role）ごとの名前管理ができる。実際の権限付与はローダー専用の api.security を使う。",
        "blocks": [
            {
                "rows": [
                    [
                        "can(cap, modId) / list(modId)",
                        "権限を持っているか・一覧"
                    ],
                    [
                        "check(caps, modId)",
                        "全部持っているか"
                    ],
                    [
                        "grant(modId, cap) / revoke(modId, cap)",
                        "api.security への委譲。ローダー専用で、Mod からは効かない"
                    ],
                    [
                        "add(role, name) / has(role, name) / remove(role, name)",
                        "役割に名前を付け外しする"
                    ],
                    [
                        "roles",
                        "役割の一覧"
                    ]
                ]
            }
        ]
    },
    {
        "id": "resource",
        "title": "api.resource",
        "intro": "テクスチャ・音・モデルのファイルを登録する。パスはゲーム起点で解決される。",
        "blocks": [
            {
                "rows": [
                    [
                        "texture(id, file) / sound(id, file) / model(id, file)",
                        "ファイルを登録する"
                    ],
                    [
                        "get(type, id)",
                        "読む。type は textures / sounds / models"
                    ],
                    [
                        "reload()",
                        "resourceReload イベントを出す"
                    ]
                ]
            },
            {
                "code": "api.resource.model(\"cube-file\", \"mods/my-mod/cube-tex.glb\");"
            }
        ]
    },
    {
        "id": "scheduler",
        "title": "api.scheduler",
        "intro": "時間で実行する処理を登録する。api.timer とは別。ゲームの停止に合わせて全部止められる。",
        "blocks": [
            {
                "rows": [
                    [
                        "run(callback, time)",
                        "1 回だけ。ID が返る"
                    ],
                    [
                        "repeat(callback, time)",
                        "繰り返す。ID が返る"
                    ],
                    [
                        "cancel(id)",
                        "消す"
                    ],
                    [
                        "pause() / resume() / isPaused()",
                        "全部止める・再開する。止めた分は全量から数え直す"
                    ]
                ]
            }
        ]
    },
    {
        "id": "statistics",
        "title": "api.statistics",
        "intro": "統計",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "statistics",
                        "統計"
                    ]
                ]
            }
        ]
    },
    {
        "id": "storage",
        "title": "api.storage",
        "intro": "Mod ごとに保存領域と設定スキーマを持つ。容量とキー数には上限がある。",
        "blocks": [
            {
                "h": "StorageAPI",
                "rows": [
                    [
                        "set(modId, key, value)",
                        "保存する"
                    ],
                    [
                        "get(modId, key, fallback?)",
                        "読む"
                    ],
                    [
                        "has / remove / keys / clear",
                        "確認・削除・一覧"
                    ],
                    [
                        "bytes(modId)",
                        "使用量"
                    ],
                    [
                        "transaction(modId, fn)",
                        "まとめて書く"
                    ],
                    [
                        "export / import",
                        "持ち出しと取り込み"
                    ]
                ]
            }
        ]
    },
    {
        "id": "settings",
        "title": "api.settings",
        "intro": "Mod ごとの設定スキーマ。",
        "blocks": [
            {
                "h": "SettingsAPI",
                "code": "api.settings.define(\"my-mod\", [\n    { id: \"enabled\", type: \"boolean\", default: true, label: \"有効\" },\n    { id: \"speed\", type: \"number\", default: 1, min: 0, max: 5 }\n]);\n\nconst value = api.settings.get(\"my-mod\", \"speed\");"
            }
        ]
    },
    {
        "id": "keybind",
        "title": "api.keybind",
        "intro": "キーコード名（例: <code>KeyM</code>）で割り当てを登録する。",
        "blocks": [
            {
                "h": "KeybindAPI",
                "rows": [
                    [
                        "register(modId, id, code, label?)",
                        "キーを登録する"
                    ],
                    [
                        "on(modId, id, fn)",
                        "押されたときの処理"
                    ],
                    [
                        "setKey(modId, id, code)",
                        "割り当てを変える"
                    ],
                    [
                        "getKey(modId, id)",
                        "今の割り当て"
                    ]
                ]
            },
            {
                "h": "例",
                "code": "api.keybind.register(\"my-mod\", \"panel\", \"KeyM\", \"My panel\");\napi.keybind.on(\"my-mod\", \"panel\", () => api.ui.showMenu(\"my-menu\"));"
            }
        ]
    },
    {
        "id": "statusEffect",
        "title": "api.statusEffect",
        "intro": "継続効果・重ね掛け",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "statusEffect",
                        "継続効果・重ね掛け"
                    ]
                ]
            },
            {
                "h": "例: ダメージなしの効果",
                "code": "api.statusEffect.define(\"calm\", {\n    duration: 10000,\n    onApply: (targetId) => api.logger.info(targetId + \": calm\")\n});\n\napi.statusEffect.apply(\"player\", \"calm\");"
            }
        ]
    },
    {
        "id": "trigger",
        "title": "api.trigger",
        "intro": "球・箱・円柱の領域イベント",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "trigger",
                        "球・箱・円柱の領域イベント"
                    ]
                ]
            },
            {
                "h": "例: 領域に入ったら通知",
                "code": "api.trigger.addArea(\"gate\", { x: 0, y: 0, z: 0, radius: 8 });\n\napi.trigger.onEnter(\"gate\", () => {\n    api.ui.notification(\"門の前に来た\");\n});"
            }
        ]
    },
    {
        "id": "inventory",
        "title": "api.inventory",
        "intro": "入れ物の作成・出し入れ・移動",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "inventory",
                        "入れ物の作成・出し入れ・移動"
                    ]
                ]
            }
        ]
    },
    {
        "id": "dialogue",
        "title": "api.dialogue",
        "intro": "会話ツリー・選択肢・変数",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "dialogue",
                        "会話ツリー・選択肢・変数"
                    ]
                ]
            }
        ]
    },
    {
        "id": "loot",
        "title": "api.loot",
        "intro": "重み付き抽選・シード抽選",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "loot",
                        "重み付き抽選・シード抽選"
                    ]
                ]
            }
        ]
    },
    {
        "id": "extension",
        "title": "api.extension",
        "intro": "他の Mod に機能を出す",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "extension.define/call",
                        "他の Mod に機能を出す"
                    ]
                ]
            }
        ]
    },
    {
        "id": "screen",
        "title": "api.screen",
        "intro": "HUD はスロットに載せる。画面フィルターとテーマもここにある。",
        "blocks": [
            {
                "h": "スロット",
                "rows": [
                    [
                        "hud",
                        "常時表示の情報"
                    ],
                    [
                        "overlay",
                        "ゲーム中の重ね表示"
                    ],
                    [
                        "pause / inventory / dialogue",
                        "各画面"
                    ],
                    [
                        "mainMenu / loading",
                        "メニューと読み込み"
                    ],
                    [
                        "notification / achievement",
                        "通知"
                    ],
                    [
                        "debug / crosshair / boundary",
                        "補助"
                    ]
                ]
            },
            {
                "h": "ScreenAPI",
                "rows": [
                    [
                        "provide(id, config)",
                        "スロットに表示するものを登録する"
                    ],
                    [
                        "activate(id) / deactivate(id)",
                        "表示を切り替える"
                    ],
                    [
                        "active(slot)",
                        "そのスロットで有効な id"
                    ],
                    [
                        "layer.add/show/hide/remove",
                        "重ね順の管理"
                    ],
                    [
                        "filter.set(id, {...})",
                        "画面にフィルターを重ねる"
                    ],
                    [
                        "filter.remove(id) / clear() / list()",
                        "外す・全部外す・一覧"
                    ],
                    [
                        "theme.set/get",
                        "配色の共有"
                    ]
                ]
            },
            {
                "h": "画面フィルター",
                "code": "api.screen.filter.set(\"fear\", { grayscale: 0.6, blur: 2, color: \"#5a0000\", alpha: 0.25 });\napi.screen.filter.remove(\"fear\");"
            },
            {
                "h": "例",
                "code": "api.screen.provide(\"my-hud\", {\n    slot: \"overlay\",\n    mount: (el) => { el.textContent = \"ready\"; },\n    unmount: (el) => { el.innerHTML = \"\"; }\n});\n\napi.screen.activate(\"my-hud\");"
            }
        ]
    },
    {
        "id": "security",
        "title": "api.security",
        "intro": "権限の宣言・付与・監査はローダー専用。Mod から呼ぶと何も起きず、拒否が監査ログに残る。",
        "blocks": [
            {
                "h": "ローダー専用",
                "intro": "<code>game.js</code> が起動時に <code>claimLoader()</code> を 1 回だけ呼ぶ。返るオブジェクトは凍結され、2 回目以降は <code>null</code>。",
                "rows": [
                    [
                        "claimLoader()",
                        "ローダー権限を受け取る。1 回だけ",
                        "loader"
                    ],
                    [
                        "declare(modId, caps)",
                        "権限を宣言する",
                        "loader"
                    ],
                    [
                        "grant(modId, cap)",
                        "権限を 1 つ足す",
                        "loader"
                    ],
                    [
                        "revoke(modId, cap)",
                        "権限を 1 つ消す",
                        "loader"
                    ],
                    [
                        "runAs(modId, fn)",
                        "その Mod として実行する",
                        "loader"
                    ],
                    [
                        "setPolicy(patch)",
                        "ポリシーを変える",
                        "loader"
                    ],
                    [
                        "clearAudit()",
                        "監査ログを消す",
                        "loader"
                    ],
                    [
                        "audit(action, detail, ok)",
                        "記録を 1 件足す",
                        "loader"
                    ],
                    [
                        "registerMod(mod)",
                        "Mod を登録する",
                        "loader"
                    ]
                ]
            },
            {
                "h": "Mod から使えるもの",
                "rows": [
                    [
                        "has(cap, modId?)",
                        "権限を持っているか"
                    ],
                    [
                        "require(cap, modId?)",
                        "無ければ拒否を記録して false"
                    ],
                    [
                        "permissionsOf(modId)",
                        "宣言済みの権限（コピー）"
                    ],
                    [
                        "current()",
                        "実行中の Mod 名。ローダーなら null"
                    ],
                    [
                        "policy",
                        "現在のポリシー（読み取り）"
                    ],
                    [
                        "lockdown()",
                        "危険権限をすべて拒否する"
                    ],
                    [
                        "getAudit(limit?)",
                        "許可と拒否を合わせた監査ログ"
                    ],
                    [
                        "getDenied(limit?)",
                        "拒否だけの監査ログ"
                    ],
                    [
                        "isPrivateHost(host)",
                        "LAN・localhost 判定"
                    ],
                    [
                        "checkUrl(url, cap?)",
                        "URL の安全性を判定"
                    ],
                    [
                        "resolvePath(path, mode?, root?)",
                        "パスの脱出を判定"
                    ]
                ]
            },
            {
                "h": "監査エントリ",
                "code": "{\n  id: 12,                    // 通し番号\n  time: \"2026-12-12T...\",\n  action: \"file.area\",\n  detail: \"shared\",\n  allowed: false,\n  mod: \"my-mod\",             // 拒否した Mod。ローダーなら null\n  count: 3                   // 1 秒以内の同一記録をまとめた数\n}"
            },
            {
                "h": "ポリシー",
                "rows": [
                    [
                        "policy.deny",
                        "常に拒否する権限の一覧"
                    ],
                    [
                        "maxStorageBytes",
                        "Mod ごとの保存上限"
                    ],
                    [
                        "maxKeysPerMod",
                        "保存キーの数"
                    ],
                    [
                        "maxNetworkPerMinute",
                        "1 分あたりの通信回数"
                    ],
                    [
                        "maxHtmlLength",
                        "UI に流す HTML の長さ"
                    ],
                    [
                        "maxFileBytes",
                        "1 ファイルの読み書き上限"
                    ],
                    [
                        "allowPrivateHosts",
                        "LAN 宛の通信を許すか"
                    ]
                ]
            }
        ]
    },
    {
        "id": "frame",
        "title": "api.frame",
        "intro": "フレーム情報",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "frame.count / fps / delta",
                        "フレーム情報"
                    ]
                ]
            }
        ]
    },
    {
        "id": "tween",
        "title": "api.tween",
        "intro": "補間",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "tween.to(target, props, ms, opts)",
                        "補間"
                    ]
                ]
            }
        ]
    },
    {
        "id": "rng",
        "title": "api.rng",
        "intro": "乱数",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "rng.seed / int / float / pick / hashSeed",
                        "乱数"
                    ]
                ]
            }
        ]
    },
    {
        "id": "text",
        "title": "api.text",
        "intro": "文字列の埋め込み",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "text.interpolate(fmt, values)",
                        "文字列の埋め込み"
                    ]
                ]
            }
        ]
    },
    {
        "id": "time",
        "title": "api.time",
        "intro": "時間の表示",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "time.format(ms)",
                        "時間の表示"
                    ]
                ]
            }
        ]
    },
    {
        "id": "crypto",
        "title": "api.crypto",
        "intro": "ハッシュ・乱数文字列・ID を作る。",
        "blocks": [
            {
                "rows": [
                    [
                        "fnv1a(value)",
                        "8 桁の短いハッシュ"
                    ],
                    [
                        "checksum(value)",
                        "fnv1a と長さを合わせた文字列"
                    ],
                    [
                        "randomHex(bytes?)",
                        "ランダムな16進文字列。bytes の既定は 16"
                    ],
                    [
                        "uuid()",
                        "UUID を作る"
                    ],
                    [
                        "sha256(value)",
                        "SHA-256 の16進文字列（Promise）。使えない環境では fnv1a になる"
                    ],
                    [
                        "constantTimeEqual(a, b)",
                        "文字列を安全に比べる"
                    ]
                ]
            }
        ]
    },
    {
        "id": "clipboard",
        "title": "api.clipboard",
        "intro": "クリップボードへ読み書きする。clipboard 権限宣言が要る。",
        "blocks": [
            {
                "rows": [
                    [
                        "isAvailable()",
                        "使えるか"
                    ],
                    [
                        "write(value)",
                        "書く。clipboard が必要"
                    ],
                    [
                        "read()",
                        "読む。clipboard:read が必要。読めなければ null"
                    ]
                ]
            }
        ]
    },
    {
        "id": "display",
        "title": "api.display",
        "intro": "画面の大きさと全画面を触る。display 権限宣言が要る。",
        "blocks": [
            {
                "rows": [
                    [
                        "size()",
                        "{ width, height, dpr }"
                    ],
                    [
                        "isFullscreen()",
                        "全画面か"
                    ],
                    [
                        "setFullscreen(value?)",
                        "全画面の切り替え（Promise）"
                    ],
                    [
                        "cursor(value?)",
                        "カーソルの形を変える"
                    ]
                ]
            }
        ]
    },
    {
        "id": "state",
        "title": "api.state",
        "intro": "状態機械",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "state.create(id, config)",
                        "状態機械"
                    ]
                ]
            },
            {
                "h": "例: 状態機械",
                "code": "const mood = api.state.create(\"mood\", {\n    initial: \"calm\",\n    transitions: { calm: [\"alert\"], alert: [\"calm\"] },\n    states: { calm: { onEnter: () => api.logger.info(\"calm\") } }\n});\n\nmood.go(\"alert\");"
            }
        ]
    },
    {
        "id": "bus",
        "title": "api.bus",
        "intro": "Mod 間のメッセージ",
        "blocks": [
            {
                "h": "主なもの",
                "rows": [
                    [
                        "bus.on/emit",
                        "Mod 間のメッセージ"
                    ]
                ]
            }
        ]
    }
];

// ---------------------------------------------------------------
// Render
// ---------------------------------------------------------------

(function render(){
    const doc = document.getElementById("doc");
    const toc = document.getElementById("toc");

    const escapeHtml = (text) => String(text == null ? "" : text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    for(const section of REFERENCE){

        const link = document.createElement("a");
        link.href = `#${section.id}`;
        link.textContent = section.title;
        toc.appendChild(link);

        const element = document.createElement("section");
        element.id = section.id;

        const parts = [`<h2>${escapeHtml(section.title)}</h2><p>${section.intro}</p>`];

        for(const block of section.blocks){
            if(block.h) parts.push(`<h3>${escapeHtml(block.h)}</h3>`);
            if(block.intro) parts.push(`<p>${block.intro}</p>`);

            if(block.rows){
                const rows = block.rows.map((row) => {
                    const cells = row.map((cell, index) => {
                        if(index === 2){
                            const kind = cell === "loader" ? "loader" : (cell === "danger" ? "danger" : "");
                            return `<td><span class="pill ${kind}">${escapeHtml(cell)}</span></td>`;
                        }
                        return `<td>${cell}</td>`;
                    }).join("");

                    return `<tr>${cells}</tr>`;
                }).join("");

                parts.push(`<table><tbody>${rows}</tbody></table>`);
            }

            if(block.code){
                parts.push(`<pre>${escapeHtml(block.code)}</pre>`);
            }
        }

        element.innerHTML = parts.join("");
        doc.appendChild(element);
    }
})();

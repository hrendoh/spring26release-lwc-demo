# Spring '26 LWC 新機能デモ

Salesforce Spring '26 リリースで追加される Lightning Web Components の新機能を紹介するサンプルプロジェクトです。

## 前提条件

- [Salesforce CLI (`sf`)](https://developer.salesforce.com/tools/salesforcecli) がインストール済みであること
- DevHub が有効な Salesforce 組織に認証済みであること
- Node.js 18 以上

## セットアップ

```bash
# 1. リポジトリをクローン
git clone <repository-url>
cd spring26release

# 2. npm パッケージをインストール
npm install

# 3. スクラッチ org を作成
npm run org:create

# 4. ソースをデプロイ
npm run push
```

デプロイ後、スクラッチ org の Lightning App Builder で各コンポーネントをページに配置して動作を確認できます。

---

## デモ一覧

### 1. [複雑なテンプレート式（ベータ）](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_cte.htm&release=260&type=5) - `complexExpressionDemo`

テンプレート内で JavaScript の式を直接記述できる新機能のデモです。

**紹介する機能:**
- **三項演算子** - 条件に応じた表示の切り替え
- **インラインイベントハンドラー** - アロー関数による直接的なイベント処理

**コード例:**
```html
<!-- 三項演算子 -->
<p>{isLoggedIn ? 'Welcome back!' : 'Please log in'}</p>

<!-- インラインイベントハンドラー -->
<lightning-button onclick="{() => quantity++}" label="Add (+1)"></lightning-button>
```

**ソース:** `force-app/main/default/lwc/complexExpressionDemo/`

参考: [Use Complex Expressions to Compute Values](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-use.html)

### 2. [動的イベントリスナー](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_directives.htm&release=260&type=5) - `dynamicEventListenerDemo`

`lwc:on` ディレクティブを使って、子コンポーネントのカスタムイベントを動的にリッスンするデモです。親コンポーネント (`dynamicEventListenerDemo`) と子コンポーネント (`dynamicEventChild`) の2つで構成されます。

**紹介する機能:**
- `lwc:on={eventHandlersObject}` による子コンポーネントへの動的イベントバインディング
- 子コンポーネントが `connectedCallback` とボタンクリックでカスタムイベントをディスパッチ
- 親コンポーネントがゲッターで返すオブジェクトのキー（イベント名）と値（ハンドラー関数）でリスナーを登録

**コード例:**
```html
<!-- 親テンプレート -->
<c-dynamic-event-child lwc:on={childEventHandlers}></c-dynamic-event-child>
```
```javascript
// 親コンポーネント
get childEventHandlers() {
  return {
    loaded: this.handleLoaded,
    action: this.handleAction,
  };
}
```

**参考:** [Add Event Listeners Dynamically on Children](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-dynamic.html)

**ソース:**
- 親: `force-app/main/default/lwc/dynamicEventListenerDemo/`
- 子: `force-app/main/default/lwc/dynamicEventChild/`

### 3. [基本コンポーネントの TypeScript サポート](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_ts_support_bc.htm&release=260&type=5) - `typescriptSupportDemo`

`@salesforce/lightning-types` パッケージを使い、LWC の基本コンポーネント（`lightning-input` 等）に型情報を付与した TypeScript 開発を紹介するデモです。

**紹介する機能:**
- `@salesforce/lightning-types` から基本コンポーネントの型をインポート
- イベントハンドラーでの型キャストによる型安全なプロパティアクセス

**セットアップ（TypeScript 固有）:**
```bash
# TypeScript と型定義パッケージのインストール（npm install で自動的にインストールされます）
npm install --save-dev typescript @salesforce/lightning-types
```

**コード例:**
```typescript
import type { LightningInput } from "@salesforce/lightning-types";

handleNameChange(event: Event): void {
  const input = event.target as LightningInput;
  this.name = input.value; // value は string 型として推論される
}
```

**ソース:** `force-app/main/default/lwc/typescriptSupportDemo/`

### 4. [Lightning エラーコンソール](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_error_console.htm&release=260&type=5) - `errorConsoleDemo`

Lightning コンポーネントのランタイムエラーを画面上で確認できるエラーコンソール機能のデモです。ボタンを押すと意図的にエラーを発生させ、エラーコンソールでの表示を確認できます。

**エラーコンソールの有効化:**
1. 設定 > ユーザーインターフェース を開く
2. 「Lighting Experience でエラーを報告するためにエラーコンソールを使用」にチェックを入れて保存

![Enable Error Console](screenshots/enable-error-console.png)

**発生させるエラー:**
- **TypeError** - `undefined` のプロパティにアクセス
- **ReferenceError** - 未定義の変数を参照
- **Custom Error** - `throw new Error()` でカスタムエラーを送出

**ソース:** `force-app/main/default/lwc/errorConsoleDemo/`

### 5. [フローへのナビゲーション (standard__flow)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_navigate_to_flow.htm&release=260&type=5) - `navToFlow`

Spring '26 で追加された `standard__flow` PageReference タイプを使い、LWC から画面フローにナビゲートするデモです。[lwc-recipes の PR #1082](https://github.com/trailheadapps/lwc-recipes/pull/1082) をベースにしています。

**紹介する機能:**
- **Launch Flow** - `NavigationMixin.Navigate` でフローを直接起動
- **Launch Flow with Input** - `state` に `flow__` プレフィックス付きの入力変数を渡してフローを起動
- **Generate Flow URL** - `NavigationMixin.GenerateUrl` でフロー URL を生成し `LightningAlert` で表示

**コード例:**
```javascript
// standard__flow PageReference でフローにナビゲート
this[NavigationMixin.Navigate]({
    type: 'standard__flow',
    attributes: {
        devName: 'SimpleGreetingFlow'
    },
    state: {
        flow__userName: 'Trailblazer'  // flow__ プレフィックスで入力変数を渡す
    }
});
```

**ソース:**
- LWC: `force-app/main/default/lwc/navToFlow/`
- Flow: `force-app/main/default/flows/SimpleGreetingFlow.flow-meta.xml`

### 6. [LWC ローカルアクション](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lwc_local_actions.htm&release=260&type=5) - `showAlertAction`

Screen Flow 内でサーバーラウンドトリップなしにクライアントサイド JavaScript を実行できる「ローカルアクション」のデモです。Flow から受け取ったタイトルとメッセージを `window.alert()` で表示します。

**紹介する機能:**
- `lightning__FlowAction` ターゲットによるローカルアクションの定義
- `@api invoke()` メソッドで Flow ランタイムから呼び出される処理を実装
- `role="inputOnly"` プロパティで Flow → LWC への一方向データ受け渡し

**コード例:**
```javascript
// showAlertAction.js
import { api, LightningElement } from "lwc";

export default class ShowAlertAction extends LightningElement {
    @api message;
    @api title;

    @api
    async invoke() {
        window.alert(
            (this.title || "Alert") + "\n\n" + (this.message || "No message provided")
        );
    }
}
```
```xml
<!-- showAlertAction.js-meta.xml（抜粋） -->
<targetConfig targets="lightning__FlowAction">
    <property name="message" type="String" label="Message" role="inputOnly" />
    <property name="title" type="String" label="Title" role="inputOnly" />
</targetConfig>
```

**動作確認:**
1. `npm run push` でデプロイ
2. アプリケーションランチャーから「Local Action Demo Flow」を検索して実行
3. タイトルとメッセージを入力して「Next」を押すと、ローカルアクションがアラートを表示

**ソース:**
- LWC: `force-app/main/default/lwc/showAlertAction/`
- Flow: `force-app/main/default/flows/LocalActionDemoFlow.flow-meta.xml`

**参考:** [Create Flow Local Actions Using Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-local-actions.html)

### 7. [LWS Trusted Mode の廃止](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_lws_trusted_mode_discontinued.htm&release=260&type=5)（解説のみ）

Spring '26 より、Lightning Web Security (LWS) の Trusted Mode が新規に有効化されなくなりました。

**影響:**
- Trusted Mode に依存しているカスタムコンポーネントは、標準の LWS セキュリティポリシー下で動作するよう修正が必要
- LWS の distortion ルールも更新されており、ブラウザ API や DOM API へのアクセス方法に影響がある場合がある

**推奨アクション:**
- 既存のカスタムコンポーネントが Trusted Mode に依存していないか確認する
- 標準の LWS セキュリティポリシー下でコンポーネントが正常に動作するかテストする

---

## 参考リンク

- [Spring '26リリースで、Salesforce開発者が注目すべき機能を紹介](https://developer.salesforce.com/jpblogs/2026/02/developers-guide-to-the-spring-26-release-jp)
- [LWC Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide)
- [Lightning ベースコンポーネントの完全な型定義の取得](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_ts_support_bc.htm&release=260&type=5)
- [Use TypeScript in Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/ts.html)

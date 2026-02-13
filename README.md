# Firestore Expo Sample

React Native (Expo) アプリで Firestore に接続するサンプル（Scaffold）です。
`@react-native-firebase/app` と `@react-native-firebase/firestore` を使用しています。

## 機能

- 注文データ（注文ID、配送状況、注文金額）の一覧表示
- Firestore が未設定時はモックデータを表示
- 接続情報は環境変数で設定

## 必要環境

- Node.js 18+
- iOS: Xcode 16.2+、macOS 14.5+
- Android: Android Studio

**注意:** `@react-native-firebase` はネイティブモジュールのため、Expo Go では動作しません。Development Build が必要です。

## セットアップ

### 1. 依存関係

```bash
npm install
```

### 2. 環境変数

```bash
cp .env.example .env
# .env を編集して必要に応じて設定
```

### 3. Firebase 設定

プロジェクトには **プレースホルダー用** の `GoogleService-Info.plist` と `google-services.json` が含まれています。これにより prebuild と Development Build が可能です。

**本番環境または実際の Firestore 接続を行う場合**:

1. [Firebase Console](https://console.firebase.google.com/) でプロジェクトを作成
2. Android / iOS アプリを追加（パッケージ名: `com.firestoreexposample.app`）
3. `google-services.json`（Android）と `GoogleService-Info.plist`（iOS）をダウンロード
4. プロジェクトルートの既存ファイルを置き換えるか、`.env` でパスを指定:

```
GOOGLE_SERVICES_JSON_PATH=./google-services.json
GOOGLE_SERVICES_PLIST_PATH=./GoogleService-Info.plist
```

4. Firestore に `orders` コレクションを作成し、以下のフィールドを持つドキュメントを追加:
   - `orderId` (string)
   - `deliveryStatus` (string)
   - `orderAmount` (number)

### 4. ビルドと実行

**重要:** `@react-native-firebase` は Expo Go では動作しません。かならず Development Build を使用してください。

```bash
# ネイティブプロジェクトを生成（初回 or ネイティブ変更時）
npx expo prebuild --clean

# iOS（シミュレータに Development Build をインストールして起動）
npx expo run:ios

# Android
npx expo run:android
```

`npm run start` のあと Expo Go で開くと `RNFBAppModule not found` エラーになります。`npx expo run:ios` でビルドしたアプリを起動してください。

## 環境変数一覧

| 変数名                                    | 説明                                | デフォルト                    |
| ----------------------------------------- | ----------------------------------- | ----------------------------- |
| `GOOGLE_SERVICES_JSON_PATH`               | Android Firebase 設定ファイルのパス | `./google-services.json`      |
| `GOOGLE_SERVICES_PLIST_PATH`              | iOS Firebase 設定ファイルのパス     | `./GoogleService-Info.plist`  |
| `EXPO_PUBLIC_FIRESTORE_ORDERS_COLLECTION` | Firestore 注文コレクション名        | `orders`                      |
| `EXPO_PUBLIC_BUNDLE_ID`                   | iOS バンドル ID                     | `com.firestoreexposample.app` |
| `EXPO_PUBLIC_ANDROID_PACKAGE`             | Android パッケージ名                | `com.firestoreexposample.app` |

## プロジェクト構成

```
├── App.tsx                 # エントリ画面
├── app.config.js          # Expo 設定（Firebase プラグイン含む）
├── .env.example           # 環境変数テンプレート
├── src/
│   ├── components/       # OrderList など
│   ├── config/           # 環境変数参照
│   ├── services/          # Firestore 接続
│   └── types/            # TypeScript 型定義
```

## ライセンス

MIT

# 利用ガイド

## ローカルで起動する

プロジェクトのフォルダーで、次のコマンドを実行します。

```sh
python -m http.server 8000
```

ブラウザーで <http://localhost:8000> を開いてください。`index.html`を直接開く方法では、オフライン利用の設定は有効になりません。

## iPhoneで使う

このリポジトリでは、GitHub PagesへのデプロイをGitHub Actionsで行います。

1. リポジトリの **Settings → Pages** を開き、**Build and deployment** の **Source** を **GitHub Actions** に設定します。この設定にはリポジトリの管理者権限が必要です。
2. `main`ブランチへのpushでデプロイが実行されます。設定後、必要なら **Actions** タブから「Deploy to GitHub Pages」ワークフローを再実行します。
3. 公開URL `https://tttakeshi.github.io/mainichi-english/` をiPhoneのSafariで開きます。
4. 共有メニューから「ホーム画面に追加」を選びます。

公開設定とデプロイ状況は、GitHubリポジトリの **Settings → Pages** と **Actions** で確認できます。

## 学習記録とオフライン利用

学習記録はブラウザーの`localStorage`に保存され、サーバーには送信されません。ブラウザーのデータを消去すると、記録も消去されます。

Service Workerがアプリのファイルをキャッシュするため、HTTPSまたは`localhost`で一度開いた後はオフラインでも利用できます。

リスニングと面接練習の読み上げにはブラウザーの音声機能を使います。端末に英語音声がない場合は、リスニングのスクリプトを表示して練習してください。スピーキングの回答は声に出して練習する形式で、録音や発音の自動採点は行いません。ライティングの下書きは端末内に保存されます。

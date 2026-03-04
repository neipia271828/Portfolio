# CLAUDE.md

作業手順やこれまでの変更履歴についてはMANAGEMENT/以下を参照すること。

## 0. プロジェクトのファイル構造

```
/pai314
    /docs                   # プロジェクト合意形成ドキュメント
        CODING_STANDARDS.md # コーディング規約・レビューチェックリスト
        REQUIREMENTS.md     # 技術スタック・アーキテクチャ・モジュール要件
    /MANAGEMENT
        /COMPLETES          # 完了済みISSUE/TRIALのアーカイブ
        /ISSUES             # 進行中のISSUE/TRIAL
            ISSUE.md        # ISSUEテンプレート定義
            TRIAL.md        # TRIALテンプレート定義
            WANTED.md       # 優先度管理
            /example
                example-issue-2026-01-01-23-59.md
                /TRIALS
                    example-trial-2026-01-01-23-59.md
        /ROLE               # ロール定義
            WORKFLOW.md
            LEADER.md
            IMPLEMENTER.md
            ANALYST.md
            REVIEWER_VERIFICATER.md
        /SKILLS             # MANAGEMENT用スキル
            /public
                /issue-creator
                /trial-creator
                /spawn-team
        /tests              # ワークフロー仕様テスト
            test_management_workflow_spec.py
        HOWTOCONTRIBUTE.md
        POLICY.md
    /public
        /articles           # Markdown記事 + index.json
        /images             # 公開画像
        /style-guide        # スタイルガイドHTML
    /scripts
        generate-articles-index.js  # 記事インデックス生成スクリプト
    /src
        App.tsx             # ルーティング定義（BrowserRouter）
        App.css             # Appグローバルスタイル
        main.tsx            # エントリポイント
        index.css           # グローバルCSS
        /assets             # ロゴ等の静的アセット
        /brand              # ブランドデザインシステム
            tokens.css      # デザイントークン（CSS Custom Properties）
            STYLE-GUIDE.md  # ブランドスタイルガイド
        /components         # 再利用可能UIコンポーネント
        /pages              # ページコンポーネント（ルート対応）
        /styles             # CSS Modules（*.module.css）
    AGENTS.md               # Codex-CLI設定（CLAUDE.mdへのシンボリックリンク）
    CLAUDE.md               # Claude Code / Codex-CLI 共通設定（本ファイル）
    eslint.config.js        # ESLint 9 flat config
    package.json            # 依存関係・スクリプト定義
    tsconfig.json           # TypeScript設定（参照用ルート）
    tsconfig.app.json       # TypeScript設定（アプリケーション）
    tsconfig.node.json      # TypeScript設定（Node.js）
    vite.config.ts          # Vite設定
```

## 1. roleについて

role = IMPLEMENTER  ならば MANAGEMENT/ROLE/IMPLEMENTER.mdを読みなさい。
role = LEADER       ならば MANAGEMENT/ROLE/LEADER.mdを読みなさい。
role = ANALYST      ならば MANAGEMENT/ROLE/ANALYST.mdを読みなさい。
role = REVIEWER     ならば MANAGEMENT/ROLE/REVIEWER_VERIFICATER.mdを読みなさい。
role = VERIFICATER  ならば MANAGEMENT/ROLE/REVIEWER_VERIFICATER.mdを読みなさい。

最初に起動されたleadagent（Codex/Claude実行時に起動されるメインエージェント、すなわちこのセッションの自分自身）は、自身のroleをLEADERとして認識し、MANAGEMENT/ROLE/LEADER.mdを参照して行動すること。

## 2. Skills

A skill is a set of local instructions to follow that is stored in a `SKILL.md` file.

### How to use skills
- Discovery: 利用可能なスキル一覧（name / description / file path）はセッション側で提示される。必要時にその `SKILL.md` を開いて参照すること。
- Trigger rules: ユーザーがスキル名（`$skill-name` または平文）を指定した場合、または依頼内容がスキル説明と明確に一致する場合はそのスキルを使うこと。複数指定時は必要最小限の組み合わせで適用すること。
- Missing/blocked: 指定されたスキルが見つからない/読めない場合は短く理由を述べ、代替手段で継続すること。
- Progressive disclosure:
  1) まず `SKILL.md` を開き、実行に必要な範囲だけ読む。
  2) 相対パス参照は、まずそのスキルディレクトリ基準で解決する。
  3) `references/` などの追加資料は必要ファイルだけ読む（全読みしない）。
  4) `scripts/` やテンプレートがある場合は再利用を優先する。
- Coordination and sequencing:
  1) 複数スキルが該当する場合は適用順を明示する。
  2) 明らかに該当するスキルを使わない場合は理由を一言添える。
- Context hygiene:
  1) 長文は要約を優先し、不要な全文貼り付けを避ける。
  2) 深い参照追跡は避け、直接必要なファイルを優先する。
  3) 複数バリアントがある場合は対象に必要な参照のみ選択する。
- Safety and fallback: スキル適用が不明瞭または破綻する場合は、問題点を示してから最善の代替で継続すること。

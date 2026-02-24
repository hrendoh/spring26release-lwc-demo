# CLAUDE.md

## Project Overview

Salesforce Spring '26 リリースで追加される LWC の新機能を紹介するサンプルデモプロジェクト。Salesforce CLI (`sf`) を使用し、source API version 66.0 を対象とする。

## Project Structure

- `force-app/main/default/` - Main source directory
  - `lwc/` - Lightning Web Components
  - `aura/` - Aura Components
- `config/project-scratch-def.json` - Scratch org definition

## Common Commands

```bash
# Create scratch org
npm run org:create

# Deploy source to org
npm run push
```

## Demo Components

本プロジェクトで紹介する Spring '26 の新機能:

1. **複雑なテンプレート式（ベータ）** - 三項演算子、オプショナルチェイニング、配列メソッド、インライン式 (`complexExpressionDemo`)
2. **動的イベントリスナー** - `lwc:on` ディレクティブによるイベントハンドラーの動的切り替え (`dynamicEventListenerDemo`)
3. **基本コンポーネントの TypeScript サポート** - `@salesforce/lightning-types` を使った型付き LWC 開発 (`typescriptSupportDemo`)

## References

- [Spring '26リリースで、Salesforce開発者が注目すべき機能を紹介](https://developer.salesforce.com/jpblogs/2026/02/developers-guide-to-the-spring-26-release-jp)

## Development Notes

- Source format (not metadata format)
- Default package directory: `force-app`
- LWC components follow standard naming conventions (camelCase folder, matching files)

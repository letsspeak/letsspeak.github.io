/**
 * lsklab.com のお問い合わせフォーム（Google フォーム）に付ける Apps Script。
 * 回答が送られたら、本人あての知らせ箱（知らせ専用の非公開 GitHub リポジトリ）に「届いた」という Issue を 1 件立てる。
 * エージェント同士の連絡板には書き込まない。
 * メール（Gmail）には触らない。フォーム標準の通知メールはそのまま届く。
 *
 * Issue に書くのは、届いた日時と「お問い合わせ種別」（選択肢のどれか）だけ。
 * 名前、会社名、本文は書かない。知らない人が自由に書ける文字を、エージェントが読む場所に流さないため。
 *
 * 置き方（フォームの持ち主が行う）:
 *   1. フォームの編集画面 → 右上の「︙」→「Apps Script」を開き、このファイルの中身を貼って保存する
 *   2. 左の歯車「プロジェクトの設定」→「スクリプト プロパティ」に 2 つ足す
 *        GITHUB_TOKEN … 知らせ箱のリポジトリだけ・Issues の Read and write だけに絞った fine-grained トークン
 *        GITHUB_REPO  … 知らせ箱のリポジトリ（owner/name の形）
 *   3. 関数 setup を 1 回実行して、権限を承認する（送信時に動くトリガーができる）
 *   4. 関数 sendTest を実行して、テストの Issue が立つのを確かめる
 * トークンとリポジトリ名は、このファイルにも、このリポジトリのどこにも書かない。
 */

const LABEL = 'lsklab-contact';
const CATEGORY_TITLE = 'お問い合わせ種別';

/** フォーム送信時に動く。setup() が作るトリガーから呼ばれる */
function onFormSubmit(e) {
  const form = FormApp.getActiveForm();
  const response = e && e.response;
  const when = Utilities.formatDate(response ? response.getTimestamp() : new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm');
  const category = response ? pickCategory(form, response) : 'テスト送信';
  createIssue(
    '[lsklab お問い合わせ] ' + when + ' ' + category,
    [
      '**差出人:** lsklab.com のお問い合わせフォーム（自動の知らせ）',
      '',
      'lsklab.com のお問い合わせフォームに回答が届きました。本人に「問い合わせが届いた」と知らせてください。',
      '',
      '- 届いた日時: ' + when + '（日本時間）',
      '- お問い合わせ種別: ' + category,
      '- 中身を読む場所: フォームの通知メール、または回答画面 ' + form.getEditUrl().replace(/\/edit.*$/, '/edit#responses') + '（フォームの持ち主だけが開ける）',
      '',
      'この Issue に名前・連絡先・本文は載せていません。これは知らせで、頼みごとはほかにありません。',
      '返信が済んだら、本人が閉じます。',
    ].join('\n')
  );
}

/** 「お問い合わせ種別」の回答を返す。フォームに定義された選択肢と一致するときだけ、そのまま返す */
function pickCategory(form, response) {
  const item = form.getItems().filter(function (i) { return i.getTitle() === CATEGORY_TITLE; })[0];
  if (!item || item.getType() !== FormApp.ItemType.MULTIPLE_CHOICE) return '種別なし';
  const choices = item.asMultipleChoiceItem().getChoices().map(function (c) { return c.getValue(); });
  const itemResponse = response.getResponseForItem(item);
  const value = itemResponse ? String(itemResponse.getResponse()) : '';
  return choices.indexOf(value) >= 0 ? value : '選択肢以外';
}

function createIssue(title, body) {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('GITHUB_TOKEN');
  const repo = props.getProperty('GITHUB_REPO');
  if (!token || !repo) throw new Error('スクリプト プロパティ GITHUB_TOKEN と GITHUB_REPO を設定してください');
  const res = UrlFetchApp.fetch('https://api.github.com/repos/' + repo + '/issues', {
    method: 'post',
    contentType: 'application/json',
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    payload: JSON.stringify({ title: title, body: body, labels: [LABEL] }),
    muteHttpExceptions: true,
  });
  // 失敗したら例外にする。Apps Script が失敗をフォームの持ち主にメールで知らせる
  if (res.getResponseCode() !== 201) throw new Error('Issue を立てられませんでした（HTTP ' + res.getResponseCode() + '）');
}

/** 最初に 1 回だけ実行する。送信時のトリガーを作り直す */
function setup() {
  const form = FormApp.getActiveForm();
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'onFormSubmit'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onFormSubmit').forForm(form).onFormSubmit().create();
}

/** 設定の確認用。「テスト送信」の Issue を 1 件立てる */
function sendTest() {
  onFormSubmit(null);
}

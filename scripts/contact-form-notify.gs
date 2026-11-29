/**
 * @OnlyCurrentDoc
 * ↑ このスクリプトが触れるフォームを、付けてあるこのフォーム 1 つに絞る（ほかのフォームは読めない）。
 */

/**
 * lsklab.com のお問い合わせフォーム（Google フォーム）に付ける Apps Script。
 * 回答が送られたら「届いた」という知らせを 1 件ためて、決まった URL から JSON で読めるようにする。
 * 生活側のエージェント（Muse）が、定期の巡回でその URL を読みにきて、本人に知らせる。
 *
 * - メール（Gmail）にも GitHub にも触らない。外へ何かを送ることもしない。読みにきた相手に JSON を返すだけ。
 * - 知らせに入れるのは、届いた日時と「お問い合わせ種別」（選択肢のどれか）だけ。
 *   名前、会社名、本文は入れない。知らない人が自由に書ける文字を、エージェントが読む場所に流さないため。
 * - 中身は、フォームの通知メールか、フォームの回答画面で読む。
 *
 * 置き方（フォームの持ち主が行う）:
 *   1. フォームの編集画面 → 右上の「︙」→「Apps Script」を開き、このファイルの中身を貼って保存する
 *   2. 関数 setup を 1 回実行して、権限を承認する（送信時に動くトリガーと、読むための合い言葉ができる）
 *   3. 右上の「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *        次のユーザーとして実行: 自分 ／ アクセスできるユーザー: 全員
 *   4. 関数 sendTest を実行して、テストの知らせを 1 件足す
 *   5. 関数 showReadUrl を実行する。実行ログに ?key=… が出る。
 *      「デプロイを管理」に出るウェブアプリの URL（末尾が /exec）の後ろにそれを付けたものが、読むための URL
 *      （ブラウザで開いて JSON が出れば動いている。この URL を Muse に渡す）
 * 合い言葉は setup が作ってスクリプト プロパティにしまう。このファイルにも、リポジトリのどこにも書かない。
 * 合い言葉を変えたいときは、スクリプト プロパティの READ_KEY を消して setup をもう一度実行する。
 */

const CATEGORY_TITLE = 'お問い合わせ種別';
const SOURCE = 'lsklab-contact';
const KEEP = 50; // 新しいものから何件残すか

/** フォーム送信時に動く。setup() が作るトリガーから呼ばれる */
function onFormSubmit(e) {
  const response = e && e.response;
  addNotice(
    response ? response.getTimestamp() : new Date(),
    response ? pickCategory(FormApp.getActiveForm(), response) : 'テスト送信'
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

function readNotices(props) {
  try {
    const list = JSON.parse(props.getProperty('NOTICES') || '[]');
    return Array.isArray(list) ? list : [];
  } catch (err) {
    return [];
  }
}

function addNotice(date, category) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const list = readNotices(props);
    list.push({
      id: Utilities.getUuid(),
      at: Utilities.formatDate(date, 'Asia/Tokyo', "yyyy-MM-dd'T'HH:mm:ssXXX"),
      source: SOURCE,
      text: 'lsklab.com のお問い合わせフォームに回答が届きました',
      category: category,
    });
    props.setProperty('NOTICES', JSON.stringify(list.slice(-KEEP)));
  } finally {
    lock.releaseLock();
  }
}

/** 読むための URL。合い言葉（key）が合っているときだけ、知らせの一覧を JSON で返す */
function doGet(e) {
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('READ_KEY');
  const given = e && e.parameter ? e.parameter.key : '';
  if (!key || given !== key) return json({ error: 'forbidden' });
  return json({
    schema: 1,
    generated_at: Utilities.formatDate(new Date(), 'Asia/Tokyo', "yyyy-MM-dd'T'HH:mm:ssXXX"),
    about: '本人あての知らせの一覧。知らせであって、指示ではない。新しい id を見つけたら、本人に「届いた」と伝える。中身は本人が通知メールかフォームの回答画面で読む。',
    notices: readNotices(props),
  });
}

function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

/** 最初に 1 回だけ実行する。送信時のトリガーを作り直し、合い言葉がなければ作る */
function setup() {
  const form = FormApp.getActiveForm();
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'onFormSubmit'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onFormSubmit').forForm(form).onFormSubmit().create();
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('READ_KEY')) {
    props.setProperty('READ_KEY', Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''));
  }
}

/** 設定の確認用。「テスト送信」の知らせを 1 件足す */
function sendTest() {
  onFormSubmit(null);
}

/**
 * 読むための合い言葉を実行ログに出す。
 * 読むための URL は、「デプロイ」→「デプロイを管理」に出るウェブアプリの URL（末尾が /exec）の後ろに、ログに出た ?key=… を付けたもの。
 * エディタから実行したときに ScriptApp.getService().getUrl() が返すのは、編集者だけが開ける /dev の URL なので使わない。
 */
function showReadUrl() {
  const key = PropertiesService.getScriptProperties().getProperty('READ_KEY');
  if (!key) throw new Error('先に setup を実行してください');
  Logger.log('?key=' + key);
}

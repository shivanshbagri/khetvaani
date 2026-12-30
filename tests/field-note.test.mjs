import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../demo/field-note.html', import.meta.url), 'utf8');

// Exercise the actual inline script with small stand-ins for browser APIs.
function openDemo(writeText, SpeechRecognition) {
  const el = {};
  for (const [, tag, id] of html.matchAll(/(<[^>]*\bid="([^"]+)"[^>]*>)/g)) {
    el[id] = {
      style: {}, value: tag.match(/value="([^"]*)"/)?.[1] ?? '',
      get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); }
    };
  }
  el.lang.value = 'en';
  const document = { documentElement: {}, getElementById: id => el[id] };
  runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], {
    document, navigator: { clipboard: { writeText } },
    window: { SpeechRecognition }, confirm: () => true
  });
  return el;
}

test('default example, reversed endpoints and equal readings', () => {
  const ui = openDemo();
  assert.match(ui.note.textContent, /East plot +\/ +Difference 25/);
  ui.a.value = '0';
  ui.b.value = '100';
  ui.a.oninput();
  assert.match(ui.note.textContent, /West plot +\/ +Difference 100/);
  assert.equal(ui.barB.style.width, '100%');
  ui.a.value = '100';
  ui.a.oninput();
  assert.match(ui.note.textContent, /Both readings match/);
});

test('invalid readings disable copy and clear bars until reset', () => {
  const ui = openDemo();
  for (const value of ['', '-1', '101', '0.5']) {
    ui.b.value = value;
    ui.b.oninput();
    assert.equal(ui.copy.disabled, true);
    assert.equal(ui.barA.style.width, '0%');
    assert.equal(ui.barB.style.width, '0%');
  }
  ui.reset.onclick();
  assert.equal(ui.copy.disabled, false);
});

for (const [lang, result] of Object.entries({
  en: 'Difference 25', hi: 'अंतर 25', bho: 'फरक 25', mix: 'Farak 25'
})) {
  test(lang + ' copies the localized comparison and observation', async () => {
    let copied;
    const ui = openDemo(value => { copied = value; });
    ui.lang.value = lang;
    ui.lang.onchange();
    ui.sample.onclick();
    await ui.copy.onclick();
    assert.ok(copied.includes(result));
    assert.ok(ui.obs.value && copied.endsWith(ui.obs.value));
  });
}

test('clipboard denial provides a manual fallback', async () => {
  const ui = openDemo(() => Promise.reject(new Error('denied')));
  await ui.copy.onclick();
  assert.match(ui.msg.textContent, /Select the note/);
});

test('a late clipboard result cannot mark a newer note as copied', async () => {
  let finish;
  const ui = openDemo(() => new Promise(resolve => { finish = resolve; }));
  const pending = ui.copy.onclick();
  ui.obs.value = 'Another row';
  ui.obs.oninput();
  const before = ui.msg.textContent;
  finish();
  await pending;
  assert.equal(ui.msg.textContent, before);
});

test('reset ignores late speech results', () => {
  let session;
  const ui = openDemo(undefined, class {
    start() { session = this; }
    abort() {}
  });
  ui.voice.onclick();
  ui.reset.onclick();
  session.onresult({ results: [[{ transcript: 'old note' }]] });
  assert.equal(ui.obs.value, '');
  assert.equal(ui.voice.disabled, false);
});

test('invalid readings identify the affected input and reset clears both states', () => {
  const ui = openDemo();
  for (const id of ['a', 'b']) {
    ui[id].value = '';
    ui[id].oninput();
    assert.equal(ui[id].ariaInvalid, 'true');
    assert.equal(ui[id === 'a' ? 'b' : 'a'].ariaInvalid, 'false');
    ui.reset.onclick();
    assert.equal(ui.a.ariaInvalid, 'false');
    assert.equal(ui.b.ariaInvalid, 'false');
  }
});

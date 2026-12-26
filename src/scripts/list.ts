/**
 * The enquiry list: what a buyer picked, kept in this browser only (localStorage), sent as one WhatsApp message.
 * Buttons anywhere: <button data-add="id" data-name data-unit data-watts?>. The panel itself is in Base.astro.
 */
interface Item { id: string; name: string; unit: string; watts: number; qty: number }

const KEY = 'solbright-list';
const MAX = 99999;
const dialog = document.querySelector<HTMLDialogElement>('#list')!;
const rows = dialog.querySelector<HTMLElement>('[data-rows]')!;
const form = dialog.querySelector<HTMLFormElement>('form')!;

let items: Item[] = [];
try {
  const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
  if (Array.isArray(saved)) items = saved.filter((i) => i && typeof i.id === 'string' && typeof i.name === 'string' && i.qty > 0);
} catch { /* storage blocked or damaged: start empty */ }

const kw = () => items.reduce((sum, i) => sum + (i.watts || 0) * i.qty, 0) / 1000;
const kwText = () => `About ${kw().toLocaleString('en-IN', { maximumFractionDigits: 1 })} kW of panels`;

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* the list still works on this page */ }
}

/** Everything that shows the list, except the rows themselves (so typing a quantity keeps its field). */
function refresh() {
  save();
  document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = String(items.length); });
  document.querySelectorAll<HTMLButtonElement>('[data-add]').forEach((b) => {
    const on = items.some((i) => i.id === b.dataset.add);
    b.classList.toggle('added', on);
    const label = on ? 'In your list' : 'Add to list';
    b.querySelector('span')!.textContent = label;
    b.setAttribute('aria-label', `${label}: ${b.dataset.name}`);
  });
  dialog.classList.toggle('empty', items.length === 0);
  dialog.querySelector('[data-total]')!.textContent = kw() ? kwText() : '';
}

function draw() {
  rows.replaceChildren(...items.map((item) => {
    const li = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = item.name;
    const qty = document.createElement('input');
    Object.assign(qty, { type: 'number', min: '1', max: String(MAX), value: String(item.qty), inputMode: 'numeric' });
    qty.setAttribute('aria-label', `How many ${item.unit}: ${item.name}`);
    qty.addEventListener('input', () => {
      const n = Math.floor(Number(qty.value));
      if (n >= 1 && n <= MAX) { item.qty = n; refresh(); }
    });
    qty.addEventListener('change', () => { qty.value = String(item.qty); });
    const unit = document.createElement('span');
    unit.textContent = item.unit;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${item.name}`);
    remove.addEventListener('click', () => {
      items = items.filter((i) => i !== item);
      draw();
      dialog.querySelector<HTMLElement>('[data-close]')!.focus();
    });
    li.append(name, qty, unit, remove);
    return li;
  }));
  refresh();
}

function open() {
  draw();
  dialog.showModal();
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const add = target.closest<HTMLButtonElement>('[data-add]');
  if (add) {
    const { add: id, name, unit, watts } = add.dataset;
    if (!items.some((i) => i.id === id)) items.push({ id: id!, name: name!, unit: unit!, watts: Number(watts ?? 0), qty: 1 });
    open();
  } else if (target.closest('[data-open-list]')) open();
  else if (target.closest('[data-close]') || target === dialog) dialog.close();
});

/** 10-digit Indian mobile from whatever was typed (+91, 0, spaces), or null. */
function mobileOf(raw: string) {
  const digits = raw.replace(/\D/g, '').replace(/^(?:91(?=\d{10}$)|0(?=\d{10}$))/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** Checks a form's mobile and required fields, then opens WhatsApp with the lines written out. */
function sendOnWhatsApp(target: HTMLFormElement, lines: (value: (k: string) => string) => string[]) {
  const mobile = target.elements.namedItem('mobile') as HTMLInputElement;
  mobile.addEventListener('input', () => mobile.setCustomValidity(''));
  target.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(target);
    const value = (k: string) => String(data.get(k) ?? '').trim();
    const number = mobileOf(value('mobile'));
    mobile.setCustomValidity(value('mobile') && !number ? 'Please enter a 10-digit mobile number.' : '');
    if (!target.reportValidity()) return;
    const text = lines((k) => (k === 'mobile' ? number! : value(k))).filter(Boolean).join('\n');
    window.open(`${target.action}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    target.querySelector('[role=status]')!.textContent = 'WhatsApp should now be open with your message. Press Send there.';
  });
}

sendOnWhatsApp(form, (v) => [
  'Material enquiry from the website',
  ...items.map((i, n) => `${n + 1}. ${i.name}: ${i.qty} ${i.unit}`),
  kw() ? kwText() : '',
  `Name: ${v('name')}`,
  `Mobile: ${v('mobile')}`,
  `Deliver to: ${v('town')}`,
  `Buying as: ${v('buyer')}`,
]);

const install = document.querySelector<HTMLFormElement>('#install-form');
if (install) {
  sendOnWhatsApp(install, (v) => [
    'Installation enquiry from the website',
    `Name: ${v('name')}`,
    `Mobile: ${v('mobile')}`,
    `Town: ${v('town')}`,
    `For: ${v('place')}`,
    v('message') && `Message: ${v('message')}`,
  ]);
}

refresh();

// the phone menu (a <details>) closes on Escape, a tap outside, or a tap on a link
const menu = document.querySelector<HTMLDetailsElement>('details.menu')!;
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (menu.open && (!menu.contains(t) || t.closest('a'))) menu.open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary')!.focus(); }
});

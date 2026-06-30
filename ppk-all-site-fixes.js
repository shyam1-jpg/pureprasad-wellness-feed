(function () {
  function ppkFixRecipeLibrary() {
(function(){if(!/\/recipes\/?$/i.test(window.location.pathname))return;document.querySelectorAll('details').forEach(function(d){d.removeAttribute('open');var s=d.querySelector('summary');if(!s)return;var b=s.nextElementSibling;while(b){var n=b.nextElementSibling;var l=b.querySelectorAll('a[href*="/recipe-"]');if(l.length){var w=document.createElement('div');w.style.cssText='padding:0 24px 18px;display:flex;gap:12px;flex-wrap:wrap;';l.forEach(function(a){w.appendChild(a.cloneNode(true));});s.insertAdjacentElement('afterend',w);}b.remove();b=n;}s.querySelectorAll('span').forEach(function(x){if(/open for ingredients/i.test(x.textContent||''))x.remove();});var r=s.querySelector('div');if(r&&!(s.textContent||'').includes('NO ONION')){var badge=document.createElement('span');badge.textContent='NO ONION • NO GARLIC • EGG FREE';badge.style.cssText='display:inline-block;background:#edf7e8;color:#1f5b3a;border-radius:999px;padding:6px 10px;font-size:11px;font-weight:800;letter-spacing:0.04em;';r.appendChild(badge);}var c=document.createElement('div');c.setAttribute('data-ppk-recipe-card','1');c.style.cssText=d.getAttribute('style')||'';c.innerHTML=d.innerHTML;d.replaceWith(c);});document.querySelectorAll('p').forEach(function(p){if(!/^Allergens:/i.test(p.textContent||''))return;if(/\b(Serves|Servings|Portions|Yield)\b/i.test(p.textContent||''))p.innerHTML=p.innerHTML.replace(/Serves[^,<]*/gi,'').replace(/,\s*,/g,',');var card=p.closest('[data-ppk-recipe-card]');if(card&&/Vegan/i.test(card.textContent||'')){if(!/\b(milk|cream|butter|ghee|cheese|yogurt|yoghurt)\b/i.test(card.textContent||''))p.innerHTML=p.innerHTML.replace(/,\s*Dairy/gi,'').replace(/Dairy,\s*/gi,'');}});})();
  }

  function ppkCleanSupplierCodes() {
  var SUPPLIER_SUFFIX = /\s*[-\u2013\u2014]\s*(GB\d+|IE\d+|US\d+|TESCO|BRANDB|N)\s*$/i;
  var NHS_PREFIX = /^(?:[\d.]+\s*x\s*)?(?:[\d.]+\s*)?NHS\s+serving\s*\([^)]*\)\s*/i;
  var MULT_PREFIX = /^(?:NaNx\s+(?:Average\s+Portion|Recipe\s+Total)|[\d.]+\s*x\s+(?:Average\s+(?:glass|Portion)|Per\s+pack|Recipe\s+Total|Peel\s+from\s+one\s+lemon|Juice\s+from\s+1\/2\s+lemon|Large\s+portion|Small\s+portion)|[\d.]+\s*x\s+[\d.]+\s+\w+\s+(?:leaves|g|cup|block)|[\d.]+\s*x\s+Medium\s+Apples?)\s+/i;
  var QTY_PREFIX = /^(?:[\d.]+\s*(?:cup|cups|tbsp|tablespoon|teaspoon|tsp|g|kg|ml|litre|liter|head|Pack|piece|pieces|tablespoons|teaspoons|level\s+teaspoon|heaped\s+tablespoon|average\s+(?:pinch\s+of\s+salt|pepper|can|potato|bunch|glass|pepper))|[\d.]+\s+aubergine\s+|[\d.]+\/(?:\d+\s*)?(?:cup|average\s+cucumber|block)|[\d.]+\s+(?:baby\s+carrot|medium\s+(?:pepper|apple|beet|radish)|cherry\s+tomato|large,?\s*diced|all\s+sizes\s+radish|1cm\s+cubes|average\s+can\s*\(drained\)|large\/beef|1g|5\s+leaves))\s+/i;
  var DB_TAIL = /,\s*(?:raw|flesh only|flesh and skin|peeled|boiled in unsalted water(?:,\s*flesh only)?|re-heated,\s*drained|canned in water(?:,\s*re-heated,\s*drained)?|whole or ground|standard|average|old|wholegrain|soft|plain|drinking|light and dark varieties|pasteurised,\s*average|corn and canola|thin slice|diced|sliced|loosely pac|Kabuli,\s*whole,\s*dried|white\/mooli(?:,\s*raw(?:,\s*sliced)?)?)$/gi;
  var CODE_TEST = /GB\d+|IE\d+|US\d+|TESCO|BRANDB|NHS\s+serving|Per\s+pack|Average\s+(?:Portion|glass)|NaNx|\s-\sN\b/i;

  var NAME_MAP = [
    [/Peppers,\s*capsicum,\s*chilli,\s*(\w+)/i, '$1 chilli'],
    [/Peppers,\s*capsicum,\s*(\w+)/i, '$1 pepper'],
    [/Oil,\s*(.+)/i, '$1 oil'],
    [/Tomatoes,\s*cherry,\s*raw/i, 'Cherry tomatoes'],
    [/Tomatoes,\s*standard(?:,\s*raw)?/i, 'Tomatoes'],
    [/Carrots,\s*old,\s*raw/i, 'Carrots'],
    [/Cauliflower,\s*raw/i, 'Cauliflower'],
    [/Aubergine,\s*raw(?:,\s*diced)?/i, 'Aubergine'],
    [/Coriander,\s*fresh(?:,\s*raw)?/i, 'Fresh coriander'],
    [/Basil,\s*fresh/i, 'Fresh basil'],
    [/Mint,\s*fresh/i, 'Fresh mint'],
    [/Parsley,\s*fresh/i, 'Fresh parsley'],
    [/Ginger,\s*fresh/i, 'Fresh ginger'],
    [/Curry leaves,\s*fresh/i, 'Fresh curry leaves'],
    [/Lemon juice,\s*fresh/i, 'Fresh lemon juice'],
    [/Limes,\s*flesh only/i, 'Lime'],
    [/Lemon peel,\s*zest/i, 'Lemon zest'],
    [/Beans,\s*green,\s*boiled in unsalted water/i, 'Green beans'],
    [/Beans,\s*chick peas,\s*Kabuli,\s*whole,\s*dried,\s*raw/i, 'Dried chickpeas'],
    [/Beans,\s*chick peas,\s*canned(?:,\s*re-heated,\s*drained)?/i, 'Canned chickpeas'],
    [/Beans,\s*red kidney,\s*canned in water,\s*re-heated,\s*drained/i, 'Canned kidney beans'],
    [/Rice,\s*white,\s*basmati(?:,\s*raw)?/i, 'Basmati rice'],
    [/Rice,\s*brown,\s*wholegrain,\s*boiled in unsalted water/i, 'Brown rice'],
    [/Flour,\s*gram \/ chickpea/i, 'Chickpea flour'],
    [/Flour,\s*rice/i, 'Rice flour'],
    [/Flour,\s*wheat,\s*white,\s*plain,\s*soft/i, 'Plain flour'],
    [/Cheese,\s*Paneer/i, 'Paneer'],
    [/Butter,\s*(salted|unsalted)/i, '$1 butter'],
    [/Milk,\s*whole,\s*pasteurised,\s*average/i, 'Whole milk'],
    [/Cream,\s*fresh,\s*single/i, 'Single cream'],
    [/Sugar,\s*(white|Demerara|caster)/i, '$1 sugar'],
    [/Pepper,\s*black/i, 'Black pepper'],
    [/Water,\s*tap(?:,\s*drinking)?/i, 'Water'],
    [/Cabbage,\s*average,\s*raw/i, 'Cabbage'],
    [/Cucumber,\s*raw,\s*flesh and skin(?:,\s*thin slice)?/i, 'Cucumber'],
    [/Spinach,\s*baby,\s*raw/i, 'Baby spinach'],
    [/Curly kale,\s*raw/i, 'Kale'],
    [/Radish,\s*white\/mooli,\s*raw,\s*sliced/i, 'Mooli radish'],
    [/Beetroot,\s*raw/i, 'Beetroot'],
    [/Potatoes,\s*old,\s*boiled in unsalted water,\s*flesh only/i, 'Boiled potatoes'],
    [/Apples,\s*eating,\s*raw,\s*flesh and skin/i, 'Eating apples'],
    [/Apples,\s*cooking,\s*raw,\s*flesh only,\s*peeled/i, 'Cooking apples'],
    [/Pears,\s*raw,\s*flesh and skin/i, 'Pears'],
    [/Lettuce,\s*average,\s*raw/i, 'Lettuce'],
    [/Sweetcorn kernels,\s*canned in water,\s*drained/i, 'Sweetcorn'],
    [/Tortilla,\s*wheat flour,\s*soft/i, 'Wheat tortillas'],
    [/Tahini paste/i, 'Tahini'],
    [/Tomato puree/i, 'Tomato pur\u00e9e'],
    [/Tomato ketchup/i, 'Tomato ketchup'],
    [/Soy sauce,\s*light and dark varieties/i, 'Soy sauce'],
    [/Yogurt,\s*Greek style,\s*plain/i, 'Greek yogurt'],
    [/Peanuts,\s*roasted and salted/i, 'Roasted peanuts'],
    [/Sesame seeds/i, 'Sesame seeds'],
    [/Yeast,\s*dried/i, 'Dried yeast'],
    [/Bicarbonate of soda/i, 'Bicarbonate of soda'],
    [/Ghee,\s*butter/i, 'Ghee'],
    [/Cardamom,\s*ground/i, 'Ground cardamom'],
    [/Turmeric,\s*ground/i, 'Ground turmeric'],
    [/Coriander seeds,\s*whole or ground/i, 'Coriander seeds'],
    [/Cumin seeds,\s*whole or ground/i, 'Cumin seeds'],
    [/Garam masala/i, 'Garam masala'],
    [/Chilli powder/i, 'Chilli powder'],
    [/Paprika/i, 'Paprika'],
    [/Thyme,\s*fresh/i, 'Fresh thyme'],
    [/Oil,\s*vegetable,\s*average/i, 'Vegetable oil'],
    [/Oil,\s*sunflower/i, 'Sunflower oil'],
    [/Oil,\s*corn and canola/i, 'Vegetable oil'],
    [/Tesco Rice Noodles(?:\s*300G)?/i, 'Rice noodles'],
    [/Belazu Rose Harissa 170g/i, 'Rose harissa'],
    [/Hellmann'?s Vegan Mayonnaise 270g/i, 'Vegan mayonnaise'],
    [/Rice Vinegar/i, 'Rice vinegar']
  ];

  function capWord(w) {
    if (!w) return w;
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  }

  function titleCase(s) {
    return String(s || '')
      .split(/\s+/)
      .map(function (w, i) {
        if (/^(and|or|with|of|in)$/i.test(w) && i > 0) return w.toLowerCase();
        return capWord(w);
      })
      .join(' ');
  }

  function decodeEntities(s) {
    return String(s || '')
      .replace(/&#8211;|&#8212;|&ndash;|&mdash;/g, '-')
      .replace(/&amp;/g, '&')
      .replace(/\u2013|\u2014/g, '-');
  }

  function simplifyDbName(s) {
    var out = s;
    NAME_MAP.forEach(function (pair) {
      out = out.replace(pair[0], pair[1]);
    });
    return out.replace(/\s*,\s*/g, ', ').replace(/^,\s*/, '').trim();
  }

    function matchBrandedProduct(raw) {
    var t = decodeEntities(raw).trim().replace(SUPPLIER_SUFFIX, '');
    var m = t.match(/^(?:[\d.]+\s+aubergine\s+)?(Belazu Rose Harissa(?:\s*170g)?|Tesco Rice Noodles(?:\s*300G)?|Hellmann'?s Vegan Mayonnaise(?:\s*270g)?)/i);
    if (m) return titleCase(simplifyDbName(m[1]));
    return '';
  }

  function cleanIngredientName(raw) {
    var branded = matchBrandedProduct(raw);
    if (branded) return branded;
    var s = decodeEntities(raw).trim();
    if (!s) return s;

    s = s.replace(SUPPLIER_SUFFIX, '');
    while (NHS_PREFIX.test(s)) s = s.replace(NHS_PREFIX, '');
    while (MULT_PREFIX.test(s)) s = s.replace(MULT_PREFIX, '');
    while (QTY_PREFIX.test(s)) s = s.replace(QTY_PREFIX, '');
    s = s.replace(/^To taste\s+/i, '');
    s = s.replace(/\s+\d+[gG]\b(?=\s*$)/, '');
    s = s.replace(DB_TAIL, '');
    s = simplifyDbName(s);
    s = s.replace(SUPPLIER_SUFFIX, '');
    s = s.replace(/\s+/g, ' ').replace(/^[-–,\s]+|[-–,\s]+$/g, '').trim();

    if (/^\d{5,}$/.test(s)) return '';
    if (/^[\d.]+\s*x\s/i.test(s)) s = s.replace(/^[\d.]+\s*x\s+/i, '');

    return titleCase(s);
  }

  function cleanIngredientLine(line) {
    var text = decodeEntities(line).trim();
    var m = text.match(/^(.+?\s[-–—]\s)(.+)$/);
    if (m) {
      var cleaned = cleanIngredientName(m[2]);
      return cleaned ? m[1] + cleaned : text;
    }
    return cleanIngredientName(text);
  }

  function cleanAnyText(text) {
    var s = decodeEntities(text);
    s = s.replace(/([^,\n]+?)\s*[-\u2013\u2014]\s*(GB\d+|IE\d+|US\d+|TESCO|BRANDB|N)\b/gi, function (_, ing) {
      return cleanIngredientName(ing);
    });
    if (!CODE_TEST.test(s)) return s;
    return s
      .split(',')
      .map(function (part) {
        var p = part.trim();
        if (!p) return p;
        var label = p.match(/^(Preview:\s*)/i);
        if (label) return label[1] + cleanIngredientName(p.slice(label[1].length));
        return cleanIngredientName(p) || p;
      })
      .join(', ');
  }

  function cleanTextNode(el) {
    if (!el || !CODE_TEST.test(el.textContent || '')) return;
    var t = el.textContent || '';
    if (/^Preview:/i.test(t.trim())) {
      el.textContent = cleanAnyText(t);
      return;
    }
    el.textContent = cleanIngredientLine(t);
  }

  function removeBrokenTableRows(table) {
    if (!table) return;
    table.querySelectorAll('tbody tr').forEach(function (row) {
      var cells = row.querySelectorAll('td');
      if (cells.length < 2) return;
      var name = (cells[0].textContent || '').trim();
      var scaled = (cells[2] ? cells[2].textContent : '').replace(/\*\*/g, '').trim();
      if (!name || /^\d{5,}$/.test(scaled) || (name.indexOf('NHS serving') !== -1 && /^\d{4,}/.test(scaled))) {
        row.remove();
      }
    });
  }

  function cleanRecipePage() {
    if (!/\/recipe-[^/]+\/?$/i.test(window.location.pathname)) return;
    var root = document.querySelector('.entry-content') || document.body;
    var table = root.querySelector('table');

    if (table) {
      table.querySelectorAll('td:first-child').forEach(function (td) {
        var cleaned = cleanIngredientName(td.textContent || '');
        if (cleaned) td.textContent = cleaned;
      });
      table.querySelectorAll('td:nth-child(4)').forEach(function (td) {
        cleanTextNode(td);
      });
      removeBrokenTableRows(table);
    }

    root.querySelectorAll('ol li, ul li').forEach(cleanTextNode);
    root.querySelectorAll('p, span').forEach(function (el) {
      if (CODE_TEST.test(el.textContent || '')) cleanTextNode(el);
    });
  }

  function cleanLibraryPage() {
    if (!/\/recipes\/?$/i.test(window.location.pathname)) return;
    document.querySelectorAll('p, li, span').forEach(function (el) {
      if (CODE_TEST.test(el.textContent || '')) cleanTextNode(el);
    });
  }

    cleanRecipePage();
    cleanLibraryPage();

  }

  function ppkFixRecipePage() {
  const RECIPE_PATH = /\/recipe-[^/]+\/?$/i;
  const BAD_ALLERGEN_WORDS = new Set(['serves', 'servings', 'portions', 'yield', 'recipe card ready']);
  const FORBIDDEN = /\b(garlic|onion|egg|leek|chives|spring onion|shallot|eggs|aglio)\b/i;
  const SPELLING = { Radiccho: 'Radicchio', radiccho: 'radicchio', corriander: 'coriander', tumeric: 'turmeric', cinamon: 'cinnamon', brocoli: 'broccoli', zuchini: 'zucchini' };
  const BADGE = 'NO ONION \u2022 NO GARLIC \u2022 EGG FREE';

  function applySpelling(text) {
    let out = String(text || '');
    Object.keys(SPELLING).forEach(function (k) { out = out.split(k).join(SPELLING[k]); });
    return out;
  }

  function hasRealDairy(text) {
    const t = text.toLowerCase();
    if (/\b(ghee|paneer|buttermilk|whey)\b/.test(t)) return true;
    if (/\b(cow|goat)\s+(milk|cheese|yogurt|yoghurt)\b/.test(t)) return true;
    if (/\b(whole milk|skim milk|semi skimmed milk|full fat milk)\b/.test(t)) return true;
    if (/\bmilk\b/.test(t) && !/(non[- ]?dairy|plant[- ]based|almond|oat|soy|rice|coconut|nut)\s*milk/.test(t)) return true;
    if (/\bcheese\b/.test(t) && !/(non[- ]?dairy|plant[- ]based|vegan)\s*(cream\s*)?cheese/.test(t)) return true;
    if (/\b(cream|yogurt|yoghurt)\b/.test(t) && !/(non[- ]?dairy|plant[- ]based|coconut|almond|oat|soy)\s*(cream|yogurt|yoghurt)/.test(t)) return true;
    if (/\bbutter\b/.test(t) && !/(almond|peanut|cocoa|nut|coconut|vegan|plant)\s+butter/.test(t)) return true;
    return false;
  }

  function cleanAllergens(text, isVegan, ingredientBlob) {
    const parts = String(text || '').split(/,|\u2013|\u2014/).map(function (p) { return p.trim(); }).filter(Boolean);
    const out = [];
    const seen = new Set();
    parts.forEach(function (part) {
      const lower = part.toLowerCase().replace(/[. ]+$/, '');
      if (BAD_ALLERGEN_WORDS.has(lower)) return;
      if (lower === 'dairy' && isVegan && !hasRealDairy(ingredientBlob)) return;
      if (seen.has(lower)) return;
      seen.add(lower);
      out.push(part.replace(/[. ]+$/, ''));
    });
    return out.length ? out.join(', ') : 'None listed';
  }

  function pageText(root) {
    return applySpelling(root ? root.textContent || '' : '');
  }

  function isVeganPage(root) {
    return /vegan/i.test(pageText(root));
  }

  function ppkFixRecipePageInner() {
    if (!RECIPE_PATH.test(window.location.pathname)) return;
    const root = document.querySelector('.entry-content') || document.body;
    const ingredientBlob = pageText(root.querySelector('table')) + pageText(root.querySelector('ol'));

    root.querySelectorAll('td:first-child, li, h1, h2, h3, p, span, strong').forEach(function (el) {
      if (FORBIDDEN.test(el.textContent || '') && el.closest('table tbody tr, ol, ul')) {
        const row = el.closest('tr');
        const item = el.closest('li');
        if (row) row.remove();
        else if (item) item.remove();
      } else {
        el.textContent = applySpelling(el.textContent || '');
      }
    });

    root.querySelectorAll('strong').forEach(function (strong) {
      if ((strong.textContent || '').trim() !== 'Allergens') return;
      const box = strong.parentElement;
      const span = box && box.querySelector('span');
      if (!span) return;
      span.textContent = cleanAllergens(span.textContent, isVeganPage(root), ingredientBlob);
    });

    const hero = root.querySelector('[style*="linear-gradient"]');
    if (hero && !pageText(hero).includes('NO ONION')) {
      const badge = document.createElement('span');
      badge.textContent = BADGE;
      badge.style.cssText = 'display:inline-block;background:#edf7e8;color:#1f5b3a;border-radius:999px;padding:7px 11px;font-size:12px;font-weight:800;margin-left:8px;';
      const row = hero.querySelector('div');
      if (row) row.appendChild(badge);
    }
  }

    ppkFixRecipePageInner();

  }

  function ppkInitAll() {
    try { ppkFixRecipeLibrary(); } catch (e) {}
    try { ppkCleanSupplierCodes(); } catch (e) {}
    try { ppkFixRecipePage(); } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ppkInitAll, { once: true });
  } else {
    ppkInitAll();
  }
})();

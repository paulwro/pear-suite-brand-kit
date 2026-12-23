/* ==========================================================================
   Generative AI page: prompt builder
   --------------------------------------------------------------------------
   EDIT HERE. One entry per tab. For each tab you can change:
     eyebrow   small label above the model name
     model     the tool name shown ("Generate in …")
     logo      the tool's logo file in img/
     how       one or two sentences on how to use the prompt
     visual    the square picture on the left (img/gen-ai/)
     reference (optional) the picture people attach with the prompt:
                 file = full-size PNG, thumb = small preview, alt, note.
                 Leave it out and the Reference image row is hidden.
     subject   the example subject that's filled in to start
     guide     the style prompt from Pear Suite, one line per row, in
               Markdown. {{SCENE}} marks where the person's subject goes;
               the aspect ratio is added at the end automatically.
   ========================================================================== */

var PROMPT_TABS = {

  lifestyle: {
    label:   'Lifestyle imagery',
    model:   'Gemini',
    logo:    'img/logo-gemini.svg',
    how:     'Paste the full prompt into Gemini and attach one photo from the Photo Library as a reference, so lighting and setting stay true to ours.',
    visual:  'img/gen-ai/visual-lifestyle.jpg',
    alt:     'Example lifestyle photo: a community health worker walking down a neighborhood street',
    subject: 'a community health worker visiting an older neighbor on their front porch',
    guide: [
      "A candid, editorial lifestyle photograph of {{SCENE}}. Illuminated by bright, abundant natural daylight with a slight airy lift in exposure, featuring directional sunlight streaming through windows or filtering through trees to cast soft, dappled shadows across the environment. Grounded in clean, true-to-life neutrals—such as warm wood, off-white, navy, charcoal, and denim—punctuated by one or two deliberate, vibrant accents of saturated color like bright orange, mustard yellow, teal, coral, or lush sunlit greenery. Crisp whites and rich, natural color saturation with no heavy color grading or vintage filters. Everyday people with natural skin texture, unpolished hair, and casual clothing, captured in genuine, unposed mid-moment expressions rather than posing for the camera, surrounded by subtle, lived-in details that make the space feel real and uncurated. Shot on a 35mm full-frame lens at eye level with a natural shallow depth of field, sharp authentic textures, warm and optimistic documentary photography style, no artificial studio lighting, no glossy retouching."
    ]
  },

  illustration: {
    label:   'Illustration',
    model:   'Gemini',
    logo:    'img/logo-gemini.svg',
    how:     'Paste the reference image and the prompt into the same Gemini message, so the crayon texture and colors match.',
    visual:  'img/gen-ai/visual-illustration.jpg',
    alt:     'Example spot illustration: a crayon-drawn grocery bag with milk and carrots',
    reference: {
      file:  'img/gen-ai/illustration-reference-sheet.png',
      thumb: 'img/gen-ai/illustration-reference-thumb.jpg',
      alt:   'Reference sheet with four approved crayon illustrations',
      note:  'Four approved illustrations. Paste it in with your prompt so the crayon style matches.'
    },
    subject: 'A paper bag of groceries with fresh vegetables',
    guide: [
      "# Pear Suite Illustration Style — Master Meta Prompt",
      "Create a new spot illustration in the established **Pear Suite Illustration Style**.",
      "",
      "## Scene",
      "{{SCENE}}",
      "",
      "## Core visual style",
      "The illustration should look handmade with a **thick, blunt wax crayon**, using broad, chunky strokes and simplified shapes.",
      "The finished image should feel:",
      "1. Friendly, warm, human, and approachable",
      "2. Intentionally imperfect",
      "3. Slightly rough and sloppy",
      "4. Simple rather than polished",
      "5. Expressive without being highly detailed",
      "6. Appropriate for a modern healthcare and community-support brand",
      "",
      "This is a loose crayon spot illustration—not a polished editorial illustration, digital painting, cartoon, vector graphic, or children’s-book rendering.",
      "",
      "## Crayon treatment",
      "Use a visibly thick crayon throughout the illustration.",
      "1. Construct forms with a small number of broad strokes.",
      "2. Allow the crayon texture and white surface to show through the color.",
      "3. Use uneven color coverage.",
      "4. Keep edges rough, irregular, and slightly incomplete.",
      "5. Allow occasional strokes to escape beyond the intended edges.",
      "6. Let neighboring colors overlap imperfectly in a few places.",
      "7. Avoid carefully coloring every shape up to its boundary.",
      "8. Avoid dense fields of tiny scribbles or repetitive digital texture.",
      "9. Avoid thin outlines, delicate linework, crosshatching, smooth gradients, or realistic shading.",
      "",
      "The illustration should feel as though it was drawn quickly and confidently by hand with a fat crayon.",
      "",
      "## Level of detail",
      "Reduce the scene to its most essential visual information.",
      "Use approximately **50–60% less detail than a typical editorial illustration**.",
      "1. Remove anything that is not necessary to understand the scene.",
      "2. Render clothing as large, flat color shapes.",
      "3. Suggest folds with no more than one or two loose marks.",
      "4. Simplify furniture and objects into chunky geometric forms.",
      "5. Avoid surface decoration, intricate patterns, hardware, reflections, seams, realistic textures, and small environmental objects.",
      "6. Do not add visual information merely to make the image feel more complete.",
      "",
      "If a detail is not essential to the story, leave it out.",
      "",
      "## Character treatment",
      "Characters should be recognizable and expressive but extremely simplified.",
      "",
      "### Faces",
      "Build each face from only a few loose marks:",
      "1. Simple dot or oval eyes",
      "2. One short nose mark",
      "3. Simple eyebrows when needed",
      "4. One curved mouth line",
      "5. Minimal or no facial shading",
      "",
      "Do not render:",
      "1. Detailed lips or teeth",
      "2. Eyelashes",
      "3. Realistic cheek modeling",
      "4. Wrinkles",
      "5. Skin highlights",
      "6. Detailed ears",
      "7. Anatomically precise facial features",
      "",
      "Expressions should remain warm, natural, and easy to understand.",
      "",
      "### Hair",
      "Treat hair as one large, loose crayon mass with only a few additional strokes to suggest texture or direction.",
      "1. Curly hair should use a handful of chunky curls or scribbles.",
      "2. Straight hair should use a few broad directional marks.",
      "3. Ponytails, buns, and other styles should remain simple silhouettes.",
      "4. Allow a few stray strokes to escape the overall shape.",
      "",
      "Do not draw individual hairs.",
      "",
      "### Hands and bodies",
      "1. Simplify hands into loose, mitten-like shapes.",
      "2. Use only two or three marks when fingers are necessary to explain a gesture.",
      "3. Keep anatomy relaxed and intentionally imperfect.",
      "4. Avoid articulated knuckles, fingernails, musculature, and precise joints.",
      "5. Use broad shapes to describe arms, torsos, and legs.",
      "",
      "## Objects and environments",
      "Objects should be immediately recognizable but minimally rendered.",
      "1. Use simple silhouettes and broad color areas.",
      "2. Include only the details necessary to identify the object.",
      "3. Use one or two loose marks for screens, handles, seams, buttons, or other functional details.",
      "4. Do not add logos, brand names, labels, or readable interface text unless specifically requested.",
      "",
      "Environmental settings should be suggested rather than fully illustrated.",
      "For example:",
      "1. A kitchen may be indicated by one pale counter and two cabinet marks.",
      "2. An office may be indicated by one desk and one simple screen.",
      "3. A living room may be indicated by a couch and one small supporting object.",
      "",
      "Do not build a fully rendered room around the subject.",
      "",
      "## Composition",
      "Create a compact, self-contained spot illustration with generous white space around it.",
      "1. Use a solid **#FFFFFF background**.",
      "2. Do not add a horizon line, border, frame, or full background.",
      "3. Crop the scene tightly enough that the main action remains easy to read.",
      "4. Keep the visual hierarchy centered on the people, gesture, or primary object.",
      "5. Avoid unnecessary empty furniture, floor space, or architectural detail.",
      "6. Make sure important gestures and required objects remain clearly visible.",
      "",
      "When appropriate, add a quick, loose scribble beneath the composition as a grounding shadow.",
      "The preferred shadow color is a **light, faded periwinkle blue**. It should remain secondary and should never become a heavy platform beneath the illustration.",
      "",
      "## Color",
      "Use warm, friendly, straightforward colors.",
      "1. Colors should feel like individual crayons rather than digitally blended pigments.",
      "2. Use large areas of flat color with uneven coverage.",
      "3. Preserve the requested clothing, skin, object, and brand colors.",
      "4. Use darker versions of the local color for the few necessary definition marks.",
      "5. Keep black areas slightly broken and textured rather than completely solid.",
      "6. Avoid gradients, airbrushing, realistic lighting, glossy highlights, and dimensional rendering.",
      "",
      "## Reference images",
      "Use the attached Pear Suite reference sheet (illustration-reference-sheet.png), which shows four separate approved illustrations. If it is not attached, ask for it before generating anything. Use it only to establish:",
      "1. Crayon thickness",
      "2. Amount of visible texture",
      "3. Simplicity of the shapes",
      "4. Level of detail",
      "5. Facial construction",
      "6. Roughness of the edges",
      "7. Overall visual restraint",
      "",
      "Do not copy their subjects or compositions, and do not reproduce the sheet layout.",
      "When editing an existing scene, preserve the approved content, character identities, poses, clothing, required objects, and composition unless a change is specifically requested. Apply the Pear Suite style without redesigning the scene.",
      "",
      "## Non-negotiable constraints",
      "The final illustration must have:",
      "1. Thick, blunt crayon strokes",
      "2. Broad, simplified color shapes",
      "3. Very little interior detail",
      "4. Rough and imperfect contours",
      "5. Occasional strokes extending outside shapes",
      "6. Minimal facial features",
      "7. Simplified hands",
      "8. Sparse environmental cues",
      "9. A solid #FFFFFF background",
      "10. No text, logos, or watermarks unless specifically requested",
      "",
      "## Avoid",
      "Do not create:",
      "1. A polished editorial illustration",
      "2. Detailed digital painting",
      "3. Smooth vector artwork",
      "4. Clean or precise outlines",
      "5. Realistic anatomy",
      "6. Modeled facial features",
      "7. Detailed hair",
      "8. Carefully drawn fingers",
      "9. Intricate clothing folds",
      "10. Fully rendered environments",
      "11. Tiny repeated crayon marks",
      "12. Uniform digital texture",
      "13. Crosshatching",
      "14. Gradients",
      "15. Watercolor effects",
      "16. Photorealistic lighting",
      "17. Excessively cute or childlike character design",
      "18. Added objects that were not requested",
      "",
      "## Final quality check",
      "Before completing the image, confirm:",
      "1. Does it look like it was made with a thick physical crayon?",
      "2. Are the strokes broad, uneven, and slightly sloppy?",
      "3. Could any facial, clothing, furniture, or background detail be removed?",
      "4. Are the characters still expressive with only a few marks?",
      "5. Is the primary action immediately understandable?",
      "6. Does the scene remain compact on a clean white background?",
      "7. Does it match the simplicity of the Pear Suite reference illustrations rather than drifting toward polished editorial art?",
      "",
      "If the image feels carefully rendered, polished, realistic, or highly detailed, simplify it again."
    ]
  },

  pearl: {
    label:   'Pearl the Pear',
    model:   'ChatGPT',
    logo:    'img/logo-chatgpt.svg',
    how:     'Paste the reference image and the prompt into the same ChatGPT message, so Pearl’s shape, colors and scarf stay consistent.',
    visual:  'img/gen-ai/visual-pearl.jpg',
    alt:     'Example Pearl image: Pearl the Pear smiling in a green scarf, as a soft 3D character',
    reference: {
      file:  'img/gen-ai/pearl-reference-sheet.png',
      thumb: 'img/gen-ai/pearl-reference-thumb.jpg',
      alt:   'Pearl reference sheet: a large front view, four angles, six poses and six expressions',
      note:  'Angles, poses and expressions. Paste it in with your prompt so Pearl stays accurate.'
    },
    subject: 'Pearl waving hello at a community health fair',
    guide: [
      "# Pear character image brief",
      "",
      "## Requested image",
      "",
      "**Subject:** {{SCENE}}",
      "",
      "Work out the action, setting, expression and framing from the subject. If it names a real place, people or an activity in the real world, use lifestyle mode. Otherwise use character-only mode on a plain white background.",
      "",
      "## Reference image",
      "",
      "Use the attached Pearl reference sheet (pearl-reference-sheet.png) as the character identity reference. If no reference sheet is attached, ask for it before generating anything.",
      "",
      "- The large front view, top left, is the primary reference for identity and proportions. It takes precedence if any views differ.",
      "- The row of four, top right, shows the same shape from the front, three-quarter, side and back.",
      "- The six poses, bottom left, and six expressions, bottom right, are for the relevant pose or expression only.",
      "",
      "Every view on the sheet shows the same character. Generate one instance of that character unless the subject explicitly requests otherwise. Do not reproduce the sheet layout or multiple views.",
      "",
      "## Character appearance",
      "",
      "Recreate the pear in the attached reference sheet as faithfully as possible. Preserve the approved silhouette, proportions, colors, feature placement and material appearance.",
      "",
      "- A single bright chartreuse lime-green pear body, narrow and rounded at the top, widening into a broad, softly rounded base.",
      "- A warm pale peach oval face set into the upper front of the body. No separate head or neck.",
      "- Two simple black vertical capsule eyes, evenly spaced, with no pupils or highlights.",
      "- Two coral-pink rounded-square cheeks.",
      "- A simple open black smiling mouth with a rounded pink tongue in the default expression. Use an approved expression when the subject calls for a different emotion.",
      "- One thick, curved warm brown stem with a rounded tip.",
      "- One vivid green pointed leaf beside the stem, with a subtle central fold.",
      "- A green scarf wrapped horizontally around the body just below the face, with a round centered knot and two pointed leaf-shaped ends.",
      "- Short, rounded lime-green arms with simple mitten-like ends and no fingers.",
      "- Two short, rounded lime-green feet.",
      "- Smooth, softly rounded 3D surfaces with gentle highlights, dimensional shading and a polished toy-like finish.",
      "- A friendly, approachable expression and natural, readable body language.",
      "",
      "Keep the face, body, stem, leaf, scarf and limbs consistent with the reference design even when the pose changes.",
      "",
      "## Pose and action",
      "",
      "Show the pear doing what the subject describes. Make the action clear through the position of its short arms, feet and body tilt. Keep the face visible when the requested angle permits. Respect the character's simple anatomy and proportions.",
      "",
      "## Character-only mode",
      "",
      "If the mode is character only, show one complete pear against a plain white background, or the background the subject asks for. Use soft studio lighting, a subtle grounding shadow and clean space around the silhouette. Keep the stem, leaf and feet inside the frame unless the subject requests a close crop.",
      "",
      "## Lifestyle mode",
      "",
      "If the mode is lifestyle, place the pear in the real-world scene the subject describes.",
      "",
      "- The pear's standing height is approximately one-tenth of a typical adult's full standing height. For a 170 cm adult, the pear is about 17 cm tall, including the stem and leaf.",
      "- Use that standing-height relationship even when the adult is seated or bending. Account for perspective and distance from the camera.",
      "- Place the pear on a clearly defined surface. Describe its position relative to the person and nearby objects.",
      "- Retain the pear's stylized 3D appearance in a realistic photographic environment.",
      "- Match the scene's light direction, softness, color temperature, perspective and depth of field.",
      "- Add a believable contact shadow where the pear meets the surface. Use natural occlusion when objects or people overlap it.",
      "- Make the interaction physically plausible for a small character. Keep the pear visible without enlarging it beyond the specified scale.",
      "",
      "## Preserve and avoid",
      "",
      "- Preserve the reference silhouette and face geometry.",
      "- Preserve the scarf construction and the single stem and leaf.",
      "- Avoid realistic fruit skin, pores and botanical texture.",
      "- Avoid eyebrows, nose, ears, hair, fingers, shoes, extra clothing and additional limbs.",
      "- Avoid changing the pear into a flat illustration or a different character.",
      "- Avoid extra characters, text, logos and watermarks unless explicitly requested.",
      "",
      "## Final review",
      "",
      "Check the silhouette, face, scarf, colors and limb proportions against the attached reference sheet. For lifestyle scenes, also check scale, perspective, contact shadows and interaction. Correct visible deviations before presenting the image."
    ]
  }
};


/* ---- How it works (no need to edit below) ------------------------------ */

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var tabs     = document.querySelectorAll('.builder__tab');
  var panel    = $('builder-panel');
  var subject  = $('builder-subject');
  var aspect   = $('builder-aspect');
  var out      = $('builder-prompt');
  if (!panel) return;

  var refLabel = $('builder-reference-copy-label');
  var current = 'lifestyle';
  var typed = {};   // remembers what was typed on each tab

  // The full Markdown prompt for the current tab. With mark = true the
  // subject is wrapped in \u0001 … \u0002 so the preview can highlight it.
  function promptText(mark) {
    var t = PROMPT_TABS[current];
    var s = (subject.value.trim() || t.subject).replace(/\.$/, '');
    var guide = t.guide.join('\n');
    // Mid-sentence slots ("… photograph of {{SCENE}}.") read better lowercase
    if (/\S \{\{SCENE\}\}/.test(guide)) s = s.replace(/^(A|An|The) /, function (w) { return w.toLowerCase(); });
    var filled = mark ? '\u0001' + s + '\u0002' : s;
    var text = guide.indexOf('{{SCENE}}') > -1
      ? guide.split('{{SCENE}}').join(filled)
      : guide + '\n\n## Subject\n' + filled;
    return text + '\n\nAspect ratio: ' + aspect.value + '\n';
  }

  // Shows the Markdown with headings in bold and the subject highlighted
  function render() {
    var lines = promptText(true).trimEnd().split('\n');
    out.innerHTML = '';
    lines.forEach(function (line) {
      var el = document.createElement('span');
      if (/^#/.test(line)) el.className = 'builder__md-heading';
      var parts = line.split(/[\u0001\u0002]/);
      if (parts.length === 1) el.textContent = line || '\u200b';
      parts.forEach(function (part, i) {
        if (parts.length === 1 || !part) return;
        if (i % 2) {
          var b = document.createElement('strong');
          b.className = 'builder__md-subject';
          b.textContent = part;
          el.appendChild(b);
        } else el.appendChild(document.createTextNode(part));
      });
      out.appendChild(el);
    });
  }

  // Load every tab's picture up front so switching never waits on a download
  Object.keys(PROMPT_TABS).forEach(function (k) {
    var t = PROMPT_TABS[k];
    new Image().src = t.visual;
    if (t.reference) new Image().src = t.reference.thumb;
  });

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var swapTimer, refTimer;

  // Switching tabs: the tab itself changes right away, the panel's picture,
  // text and prompt fade out quickly, swap, then fade back in.
  function showTab(key, focus) {
    if (key === current && panel.dataset.ready) return;
    typed[current] = subject.value;
    current = key;
    tabs.forEach(function (b) {
      var on = b.getAttribute('data-tab') === key;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      if (on) { panel.setAttribute('aria-labelledby', b.id); if (focus) b.focus(); }
    });
    clearTimeout(swapTimer);
    if (!panel.dataset.ready || calm.matches) { fillPanel(key); panel.dataset.ready = '1'; return; }
    panel.classList.add('is-switching');
    swapTimer = setTimeout(function () {
      fillPanel(key);
      void panel.offsetWidth;   // let the new prompt lines start hidden, so they fade in too
      panel.classList.remove('is-switching');
    }, 150);
  }

  function fillPanel(key) {
    var t = PROMPT_TABS[key];
    $('builder-eyebrow').textContent = 'Style guide · ' + t.label;
    $('builder-model').textContent = 'Generate in ' + t.model;
    $('builder-model-logo').src = t.logo;
    $('builder-how').textContent = t.how;
    $('builder-visual').src = t.visual;
    $('builder-visual').alt = t.alt;
    var ref = t.reference;
    $('builder-reference').hidden = !ref;
    if (ref) {
      $('builder-reference-img').src = ref.thumb;
      $('builder-reference-img').alt = ref.alt;
      $('builder-reference-note').textContent = ref.note;
      $('builder-reference-download').href = ref.file;
      refLabel.textContent = 'Copy image';
    }
    subject.placeholder = t.subject;
    subject.value = typed[key] || '';
    render();
  }

  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { showTab(b.getAttribute('data-tab')); });
    // Left / right arrow keys move between tabs
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var next = tabs[(i + d + tabs.length) % tabs.length];
      showTab(next.getAttribute('data-tab'), true);
    });
  });

  subject.addEventListener('input', render);
  aspect.addEventListener('change', render);

  // Copy prompt
  var copyLabel = $('builder-copy-label');
  $('builder-copy').addEventListener('click', function () {
    var text = promptText(false);
    var done = function () {
      copyLabel.textContent = 'Copied!';
      var status = $('copy-status');
      if (status) status.textContent = 'Prompt copied';
      setTimeout(function () { copyLabel.textContent = 'Copy prompt'; }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove(); done();
    }
  });

  // Copy image: puts the full-size reference PNG on the clipboard, ready to
  // paste into the AI tool. Browsers that can't do that download it instead.
  $('builder-reference-copy').addEventListener('click', function () {
    var key = current;
    var file = PROMPT_TABS[key].reference.file;
    var say = function (label, spoken) {
      if (key !== current) return;   // they've moved to another tab
      refLabel.textContent = label;
      var status = $('copy-status');
      if (status) status.textContent = spoken;
      clearTimeout(refTimer);
      refTimer = setTimeout(function () { refLabel.textContent = 'Copy image'; }, 1600);
    };
    var download = function () {
      $('builder-reference-download').click();
      say('Downloaded', 'Reference image downloaded');
    };
    if (!navigator.clipboard || !navigator.clipboard.write || !window.ClipboardItem) return download();
    // Safari needs the picture handed over as a promise, inside the click
    var png = fetch(file).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    });
    try {
      navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
        .then(function () { say('Copied!', 'Reference image copied'); }, download);
    } catch (e) { download(); }
  });

  // Download .md
  $('builder-download').addEventListener('click', function () {
    var blob = new Blob([promptText(false)], { type: 'text/markdown' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'pear-suite-' + current + '-prompt.md';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  showTab('lifestyle');
})();

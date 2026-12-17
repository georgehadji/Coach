// Lead magnet: «5 ερωτήσεις για να ξεκαθαρίσεις τον επόμενο στόχο σου».
// Build: typst compile --root . --font-path guide/fonts --ignore-system-fonts guide/odigos.typ public/odigos.pdf

// ── tokens (same palette as the site) ──
#let paper = rgb("#f3f5f7")
#let paper2 = rgb("#e7edf4")
#let ink = rgb("#1c2632")
#let ink2 = rgb("#4d5b69")
#let rust = rgb("#244a80")
#let rust-hi = rgb("#a9c3e3")
#let serif = ("NSD Greek", "NSD Latin")
#let sans = ("Commissioner Greek", "Commissioner Latin")

#set document(
  title: "Οδηγός: 5 ερωτήσεις για να ξεκαθαρίσεις τον επόμενο στόχο σου",
  author: "Νικόλαος Βλαχάκης",
)
#set text(lang: "el", font: sans, size: 10.5pt, weight: 400, fill: ink, hyphenate: false)
#set par(leading: 0.75em, spacing: 1.1em, justify: false)

#let margin-x = 22mm
#set page(
  paper: "a4",
  fill: paper,
  margin: (top: 26mm, bottom: 24mm, x: margin-x),
  footer: context {
    let n = counter(page).get().first()
    if n > 1 {
      set text(size: 7.5pt, tracking: 0.14em, fill: ink2)
      grid(columns: (1fr, auto), upper[Νικόλαος Βλαχάκης · Life & Career Coach], str(n))
    }
  },
)

// ── styles ──
#let kicker(body, color: rust) = text(size: 7.5pt, weight: 500, tracking: 0.16em, fill: color, upper(body))
#let rule(color: ink, w: 0.6pt) = line(length: 100%, stroke: w + color)

#show heading.where(level: 1): it => {
  set text(font: serif, size: 30pt, weight: 500, tracking: -0.02em)
  set par(leading: 0.28em)
  block(above: 0pt, below: 14pt, it.body)
}
#show heading.where(level: 2): it => {
  set text(font: serif, size: 15pt, weight: 500)
  block(above: 20pt, below: 8pt, it.body)
}
#show emph: set text(font: serif, style: "italic", fill: rust, weight: 300)

// ruled writing space for the reader's answers
#let lines(n) = {
  for _ in range(n) {
    v(9mm)
    line(length: 100%, stroke: 0.4pt + ink.transparentize(70%))
  }
}

// one question per page: hanging number, question, context, prompts, space to write
#let question(no, title, why, prompts, example: none) = {
  pagebreak(weak: true)
  grid(
    columns: (28mm, 1fr),
    text(font: serif, size: 64pt, weight: 300, fill: rust, tracking: -0.04em)[0#no],
    {
      v(6pt)
      kicker[Ερώτηση #no από 5]
      v(10pt)
      heading(level: 1, title)
      rule(w: 0.8pt)
      v(6pt)
      text(size: 11.5pt, fill: ink2, why)
      heading(level: 2)[Ρώτα τον εαυτό σου]
      for p in prompts {
        grid(columns: (5mm, 1fr), text(fill: rust)[→], p)
        v(2pt)
      }
      if example != none {
        v(8pt)
        block(fill: paper2, inset: (x: 12pt, y: 10pt), width: 100%)[
          #kicker[Παράδειγμα]
          #v(2pt)
          #text(font: serif, style: "italic", size: 11.5pt, example)
        ]
      }
      heading(level: 2)[Η απάντησή σου]
      lines(9)
    },
  )
}

// ═════════ COVER ═════════
#page(margin: (top: 22mm, bottom: 22mm, x: margin-x), footer: none)[
  #grid(columns: (1fr, auto), align: horizon,
    stack(dir: ltr, spacing: 7pt, image("/brand/logo/mark.svg", height: 20pt), align(horizon, kicker(color: ink)[Νικόλαος Βλαχάκης])),
    kicker[Δωρεάν οδηγός])
  #v(3pt)
  #rule(w: 0.8pt)
  #v(1fr)
  #line(length: 28mm, stroke: 2pt + rust)
  #v(8pt)
  #kicker(color: ink)[№ 01 · Life & Career]
  #v(18pt)
  #block[
    #set text(font: serif, size: 60pt, weight: 500, tracking: -0.04em)
    #set par(leading: 0.12em)
    5 ερωτήσεις\
    για να\
    ξεκαθαρίσεις\
    τον #text(style: "italic", weight: 300, fill: rust)[επόμενο]\
    στόχο σου.
  ]
  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 12mm,
    text(size: 11pt, fill: ink2)[Ένα πρακτικό τετράδιο εργασίας. Χρειάζεσαι 30 λεπτά, ένα στυλό και λίγη ησυχία.],
    align(right + bottom, kicker(color: ink)[coach-eight-iota.vercel.app]),
  )
]

// ═════════ HOW TO USE ═════════
#grid(
  columns: (28mm, 1fr),
  kicker[Πριν ξεκινήσεις],
  {
    heading(level: 1)[Πώς να χρησιμοποιήσεις\ αυτόν τον οδηγό]
    rule(w: 0.8pt)
    v(8pt)
    set text(size: 11.5pt)
    [Οι περισσότεροι άνθρωποι που νιώθουν ότι «κόλλησαν» δεν έχουν πρόβλημα θέλησης. Έχουν θολό στόχο. Όταν δεν ξέρεις με ακρίβεια τι θέλεις, κάθε απόφαση μοιάζει εξίσου σωστή και εξίσου λάθος.]
    parbreak()
    [Οι πέντε ερωτήσεις που ακολουθούν είναι αυτές που χρησιμοποιώ στις πρώτες συνεδρίες με τους πελάτες μου. Κάθε μία πατάει πάνω στην προηγούμενη, γι' αυτό απάντησέ τες με τη σειρά.]
    heading(level: 2)[Τρεις κανόνες]
    let rules = (
      ([Γράψε, μη σκέφτεσαι μόνο.], [Η σκέψη κάνει κύκλους. Το χαρτί σε αναγκάζει να διαλέξεις λέξεις.]),
      ([Γράψε την πρώτη απάντηση.], [Μην τη διορθώνεις ακόμη. Η πρώτη απάντηση είναι συνήθως η πιο ειλικρινής.]),
      ([Μία ερώτηση τη φορά.], [Αν κολλήσεις, κάνε ένα διάλειμμα και γύρνα αργότερα. Δεν είναι διαγώνισμα.]),
    )
    for (i, (t, d)) in rules.enumerate() {
      v(4pt)
      grid(columns: (10mm, 1fr), text(font: serif, size: 18pt, fill: rust)[#(i + 1)], [#text(weight: 600)[#t] #d])
    }
    v(14pt)
    block(fill: ink, inset: 14pt, width: 100%)[
      #set text(fill: paper)
      #kicker(color: rust-hi)[Χρόνος]
      #v(2pt)
      #text(font: serif, size: 14pt)[Περίπου 30 λεπτά. Κλείσε τις ειδοποιήσεις.]
    ]
  },
)

// ═════════ QUESTIONS ═════════
#question(1, [Τι θέλω _πραγματικά;_],
  [Πολλοί στόχοι είναι δανεικοί: από τους γονείς, τη δουλειά, τα social media. Πριν σχεδιάσεις οτιδήποτε, ξεχώρισε τι θέλεις εσύ από αυτό που νομίζεις ότι «πρέπει» να θέλεις.],
  (
    [Αν κανείς δεν το μάθαινε ποτέ, θα το ήθελα ακόμη;],
    [Τι ζηλεύω στη ζωή άλλων ανθρώπων;],
    [Τι θα έκανα αν ήξερα ότι δεν μπορώ να αποτύχω;],
  ),
  example: [«Νόμιζα ότι ήθελα προαγωγή. Στην πραγματικότητα ήθελα περισσότερη αυτονομία στη δουλειά μου.»],
)

#question(2, [Πώς θα καταλάβω ότι _τα κατάφερα;_],
  [Ένας στόχος χωρίς σημείο τερματισμού δεν τελειώνει ποτέ. Περίγραψε τι θα είναι διαφορετικό, με τρόπο που θα μπορούσε να το δει και κάποιος άλλος.],
  (
    [Τι θα βλέπω, θα ακούω ή θα κάνω διαφορετικά;],
    [Ποιος αριθμός ή ποια ημερομηνία το επιβεβαιώνει;],
    [Πώς θα είναι μια συνηθισμένη Τρίτη μου τότε;],
  ),
  example: [«Μέχρι τον Ιούνιο έχω τρεις πελάτες που πληρώνουν για το δικό μου studio.»],
)

#question(3, [Γιατί _τώρα;_],
  [Ο λόγος που σε κινεί είναι το καύσιμο για τις δύσκολες εβδομάδες. Αν δεν μπορείς να απαντήσεις γιατί τώρα, ίσως ο στόχος μπορεί να περιμένει. Κι αυτή είναι χρήσιμη απάντηση.],
  (
    [Τι μου κοστίζει να μείνω όπως είμαι για έναν ακόμη χρόνο;],
    [Τι άλλαξε πρόσφατα και με έκανε να το σκεφτώ;],
    [Ποιος άλλος θα ωφεληθεί αν το πετύχω;],
  ),
)

#question(4, [Τι με _σταματάει;_],
  [Τα εμπόδια είναι δύο ειδών: εξωτερικά (χρόνος, χρήματα, γνώσεις) και εσωτερικά (φόβος, συνήθειες, ιστορίες που λέμε στον εαυτό μας). Τα δεύτερα συνήθως μετράνε περισσότερο.],
  (
    [Ποια είναι η πρόταση που ξεκινά με «Ναι, αλλά…»;],
    [Ποιο από τα εμπόδια είναι γεγονός και ποιο υπόθεση;],
    [Ποιος έχει ήδη ξεπεράσει κάτι παρόμοιο;],
  ),
  example: [«Λέω ότι δεν έχω χρόνο. Όταν μέτρησα, βρήκα πέντε ώρες την εβδομάδα στο κινητό.»],
)

#question(5, [Ποιο είναι το _πρώτο_ μικρό βήμα;],
  [Αν δεν κάνεις κάτι τις επόμενες μέρες, όσα ξεκαθάρισες εδώ θα θολώσουν ξανά. Διάλεξε ένα βήμα τόσο μικρό που δεν μπορείς να βρεις δικαιολογία να μην το κάνεις αυτή την εβδομάδα.],
  (
    [Τι μπορώ να κάνω μέσα σε 20 λεπτά;],
    [Ποια μέρα και ώρα ακριβώς θα το κάνω;],
    [Σε ποιον θα πω ότι θα το κάνω;],
  ),
  example: [«Την Πέμπτη στις 9 το βράδυ στέλνω email σε δύο ανθρώπους που ήδη κάνουν αυτό που θέλω.»],
)

// ═════════ CLOSING ═════════
#pagebreak()
#grid(
  columns: (28mm, 1fr),
  kicker[Και τώρα;],
  {
    heading(level: 1)[Η σύνοψή σου\ σε μία σελίδα]
    rule(w: 0.8pt)
    v(4pt)
    text(size: 11.5pt, fill: ink2)[Συμπλήρωσε μία γραμμή για κάθε ερώτηση. Κόλλησέ τη κάπου που θα τη βλέπεις.]
    let rows = ([Θέλω], [Θα το καταλάβω όταν], [Το θέλω τώρα γιατί], [Με σταματάει], [Το πρώτο μου βήμα])
    for (i, r) in rows.enumerate() {
      v(7mm)
      grid(
        columns: (8mm, 56mm, 1fr),
        align: bottom,
        text(fill: rust, size: 8pt, weight: 500)[0#(i + 1)],
        text(font: serif, size: 13pt)[#r],
        line(length: 100%, stroke: 0.4pt + ink.transparentize(60%)),
      )
    }
    v(18mm)
    block(fill: ink, inset: 18pt, width: 100%)[
      #set text(fill: paper)
      #place(top + right, image("/brand/logo/mark-reverse.svg", height: 40pt))
      #kicker(color: rust-hi)[Το επόμενο βήμα]
      #v(6pt)
      #text(font: serif, size: 24pt, weight: 500, tracking: -0.02em)[Θέλεις να το δούμε #text(style: "italic", weight: 300, fill: rust-hi)[μαζί;]]
      #v(4pt)
      #text(size: 10.5pt)[Κλείσε μια δωρεάν γνωριμία 20 λεπτών. Φέρε τις απαντήσεις σου και ξεκινάμε από εκεί.]
      #v(10pt)
      #text(size: 11pt, weight: 600)[#link("https://coach-eight-iota.vercel.app/epikoinonia")[coach-eight-iota.vercel.app/epikoinonia]]
      #v(2pt)
      #text(size: 9pt)[nikolaos\@vlachakiscoach.gr · +30 694 518 2736]
    ]
    v(8pt)
    text(size: 7.5pt, fill: ink2)[Το coaching δεν αποτελεί ψυχοθεραπεία ούτε ιατρική ή νομική συμβουλή. © 2026 Νικόλαος Βλαχάκης.]
  },
)

const LANG_KEY = 'fiby_lang';

export function detectInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {}
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'id'];
  return String(list[0] || 'id').toLowerCase().startsWith('id') ? 'id' : 'en';
}

export function saveLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
}

export function formatMoney(amount, lang = 'id') {
  const value = Number(amount) || 0;
  const hasDecimals = Math.abs(value % 1) > 0.001;
  if (lang === 'en') {
    const num = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: 2
    }).format(value);
    return `IDR ${num}`;
  }
  const num = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2
  }).format(value);
  return `Rp ${num}`;
}

export function formatCompactMoney(amount, lang = 'id') {
  const v = Number(amount) || 0;
  if (Math.abs(v) >= 1_000_000) {
    const m = v / 1_000_000;
    const dec = Math.abs(v % 1_000_000) < 5000 ? 0 : 2;
    if (lang === 'en') return `IDR ${m.toFixed(dec)}M`;
    return `Rp ${m.toFixed(dec).replace('.', ',')} jt`;
  }
  return formatMoney(v, lang);
}

export const STRINGS = {
  id: {
    brandSub: 'Keuangan rumah',
    collapseSidebar: 'Lipat sidebar',
    installApp: 'Pasang ke Home Screen',
    addScreenshot: 'Scan struk',
    signOut: 'Keluar',
    nav: {
      overview: 'Ringkasan',
      debts: 'Utang',
      income: 'Pemasukan',
      expenses: 'Pengeluaran',
      subs: 'Langganan',
      data: 'Pengaturan'
    },
    navShort: {
      overview: 'Home',
      debts: 'Utang',
      income: 'Masuk',
      expenses: 'Keluar'
    },
    login: {
      title: 'Masuk ke FIBY 2027',
      desc: 'Khusus 2 akun Gmail atau Yahoo milik Alfin dan Ruby. OTP dipakai sekali saat buat password; setelah itu cukup password.',
      emailLabel: 'Email Gmail atau Yahoo',
      emailPlaceholder: 'alfin@gmail.com atau ruby@yahoo.com',
      continueBtn: 'Lanjut',
      checking: 'Memeriksa email...',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Masukkan password Anda',
      signInBtn: 'Masuk',
      signingIn: 'Memeriksa...',
      forgotBtn: 'Lupa password? Reset via OTP',
      otpLabel: 'Kode OTP 6 digit',
      verifyOtpBtn: 'Verifikasi OTP',
      verifying: 'Memeriksa kode...',
      resendCode: 'Kirim ulang OTP',
      changeEmail: 'Ganti email',
      setupTitle: 'Buat password tetap',
      setupDesc: 'Email {email} terverifikasi. Password ini dipakai untuk login berikutnya tanpa OTP.',
      newPasswordLabel: 'Password baru (min. 8 karakter)',
      confirmPasswordLabel: 'Ulangi password',
      savePasswordBtn: 'Simpan password & masuk',
      savingPassword: 'Menyimpan...',
      passwordShort: 'Password minimal 8 karakter.',
      passwordMismatch: 'Konfirmasi password tidak sama.',
      slotAlfin: 'Alfin',
      slotRuby: 'Ruby',
      slotActive: 'Aktif',
      slotOpen: 'Belum diisi',
      devOtpTitle: 'OTP mode lokal',
      sentHint: 'Kode 6 digit dikirim ke {email}. Berlaku 10 menit.'
    },
    overview: {
      opaBreachTitle: 'Dana titipan OPA terpakai',
      opaBreachBody: 'Saldo BCA ({bca}) di bawah batas kunci OPA {opa}.',
      liquidityTitle: 'Min pay awal Januari melebihi kas',
      liquidityBody: 'Min pay 2 CC ({minPay}) lebih besar {gap} dari kas siap pakai ({cash}). BRI jatuh tempo 1 Jan 2027, Mandiri 7 Jan 2027.',
      safeCash: 'Kas siap pakai',
      editBalance: 'Ubah saldo',
      bcaNet: 'BCA bersih',
      mandiriDebit: 'Mandiri Debit',
      opaLocked: 'OPA dikunci',
      bcaGross: 'BCA tertera',
      totalDebt: 'Total utang 2027',
      debtChip: '2 CC + 2 HP',
      ccShort: 'Kartu kredit',
      phoneShort: 'Cicilan HP',
      paidOffProgress: 'Terbayar {pct}% dari {total}',
      monthlyRequired: 'Beban wajib bulanan',
      dueDaysChip: 'Tgl 1, 7, 16',
      minPayCcShort: 'Min pay 2 CC',
      subActiveLine: 'Langganan aktif {active}/bln (hemat {saved} jika dipangkas)',
      omaQTitle: 'Obat Oma Q',
      omaQFunded: 'Terpenuhi',
      omaQPending: 'Belum disisihkan',
      omaQNote: '{amt}/bln terlindungi',
      reimburseTitle: 'Reimburse tertunda',
      reimburseNote: 'Klaim ke CAR / kantor',
      rekanGiftTitle: 'Kado rekan',
      safe: 'Aman',
      breach: 'Melebihi batas',
      kidsGiftNote: 'Anak {spent} / {limit}',
      streakTitle: 'Tanpa cicilan baru',
      streakUnit: '{days} hari',
      streakSince: 'Sejak {date}',
      debtTracker: 'Progres utang',
      manageDebts: 'Kelola'
    },
    debts: {
      snowballTitle: 'Simulasi tambahan bayar',
      savedMonths: 'Hemat ±{n} bln',
      extraPrompt: 'Tambahan bulanan ke CC Mandiri dulu, lalu ke CC BRI:',
      estimateNote: 'Perkiraan tanpa bunga: minimal ±{min} bln → dengan tambahan ±{extra} bln.',
      paidChip: 'Lunas',
      utilChip: 'Terpakai {pct}%',
      installmentChip: '{paid}/{total} terbayar',
      dueOn: 'Jatuh tempo tgl {day} ({date})',
      ofTotal: 'dari {total}',
      ccDetails: 'Limit {limit} • Sisa {left} • Min {min}',
      phoneDetails: '{monthly}/bln • Sisa {left}x',
      subInstallments: 'Cicilan di dalam kartu (sudah masuk saldo di atas)',
      payBtn: 'Bayar',
      payModalTitle: 'Bayar {name}',
      currentBalance: 'Sisa utang saat ini:',
      payAmountLabel: 'Nominal',
      paySourceLabel: 'Sumber dana',
      paySourceExt: 'Dana luar (saldo tercatat tetap)',
      recordPay: 'Simpan pembayaran'
    },
    income: {
      activeCash: 'Sudah cair',
      activeCashNote: 'Masuk kas aktif',
      pipeline: 'Belum cair',
      pipelineNote: 'Status Deal / Invoiced',
      addTitle: 'Catat pemasukan',
      addBtn: 'Tambah pemasukan',
      empty: 'Belum ada pemasukan.',
      modalTitle: 'Tambah pemasukan',
      sourceLabel: 'Sumber atau brand',
      sourcePlaceholder: 'Misal: Deal Brand Skincare',
      amountLabel: 'Nominal',
      dateLabel: 'Tanggal',
      streamLabel: 'Kategori',
      statusLabel: 'Status',
      needsReviewChip: 'Perlu review',
      reviewBannerTitle: '{count} pemasukan perlu diklasifikasi',
      reviewBannerBody: 'Total {total} dari Makassar Airport N belum dipilih jenisnya: Gaji, Reimburse (Medical Claim), atau Uang Dinas Perjalanan.',
      classifiedToast: 'Ditandai sebagai {stream}',
      reimburseTravelNote: 'Termasuk reimburse/dinas {amt}',
      pendingReviewNote: '{amt} perlu review jenis',
      changeCategory: 'Ubah kategori',
      labelSalary: 'Gaji',
      labelReimburse: 'Reimburse (Medical Claim)',
      labelTravel: 'Uang Dinas Perjalanan'
    },
    expenses: {
      pendingReimburse: 'Reimburse belum cair',
      pendingNote: 'Medis di luar Obat Oma Q',
      realSpent: 'Pengeluaran riil',
      realSpentNote: 'Transfer internal dan titipan tidak dihitung',
      quickInput: 'Input dari struk',
      quickBtn: 'Scan struk',
      empty: 'Belum ada transaksi di filter ini.',
      filters: {
        all: 'Semua',
        medis: 'Medis',
        cash: 'Tarik tunai',
        internal: 'Internal',
        Alfin: 'Alfin',
        Ruby: 'Ruby'
      }
    },
    subs: {
      totalMonthly: 'Total langganan / bln',
      perYear: '{amt} / thn',
      potentialSave: 'Hemat (Kill)',
      redirectHint: '{amt}/thn dialihkan ke CC',
      activeNow: 'Masih aktif / bln',
      addBtn: 'Tambah langganan',
      chargeDay: 'Debit tgl {day}',
      modalTitle: 'Tambah langganan',
      nameLabel: 'Layanan',
      namePlaceholder: 'Misal: iCloud+',
      monthlyLabel: 'Biaya / bln',
      dayLabel: 'Tanggal tagih',
      cardLabel: 'Kartu atau rekening'
    },
    screenshot: {
      modalTitle: 'Scan struk atau mutasi',
      dropTitle: 'Pilih atau tarik screenshot',
      dropSub: 'PNG, JPG, WEBP, HEIC (maks. 10 MB)',
      privacyNote: 'Gambar hanya dibaca di RAM lalu langsung dihapus. Tidak disimpan ke server atau Drive.',
      osNote: 'Di iPhone, hapus file galeri otomatis hanya bisa lewat Apple Shortcut (panduan di Pengaturan).',
      autoCommitLabel: 'Langsung simpan jika terbaca jelas',
      parsing: 'Membaca screenshot...',
      purgedBadge: 'Screenshot sudah dihapus dari RAM',
      noKeyHint: 'OCR AI belum aktif. Isi form di bawah lalu simpan ke app & Sheets.',
      saveToAppAndSheet: 'Simpan ke app & Sheets',
      presetLabel: 'Isi contoh cepat',
      presetNone: 'Manual / hasil scan',
      presetMedis: 'Apotek Kimia Farma (Rp 150.000)',
      presetOmaQ: 'Obat Oma Q (Rp 250.000)',
      presetRekan: 'Kado rekan (Rp 100.000)',
      presetCicilan: 'Shopee PayLater 3x (Rp 450.000)',
      presetBatch: 'Contoh mutasi (1 baru, 1 mirip, 1 duplikat)',
      pasteLabel: 'Atau tempel teks mutasi (banyak baris)',
      pastePlaceholder: '16/12 Wahdah Farma BCA Rp 488.000\n30/12 Kopi Kenangan BCA Rp 32.000',
      parseTextBtn: 'Cek & deteksi duplikat',
      batchSummary: '{total} baris terbaca • {newCount} baru • {dupCount} duplikat • {simCount} mirip',
      batchSaveBtn: 'Simpan {n} baris terpilih',
      batchSavedToast: '{added} disimpan, {skipped} dilewati',
      dupNew: 'Baru',
      dupExact: 'Duplikat',
      dupSimilar: 'Mirip',
      dupMatched: 'Cocok dengan: {merchant} • {date} • {amt}',
      dupWarnExact: 'Transaksi ini sudah ada di data.',
      dupWarnSimilar: 'Ada transaksi mirip di sekitar tanggal ini.',
      skipBtn: 'Lewati',
      keepAnywayBtn: 'Tetap simpan',
      refNoLabel: 'No. Ref (opsional)',
      skippedDupToast: 'Dilewati karena sudah tercatat'
    },
    data: {
      balancesTitle: 'Saldo rekening',
      updateBalances: 'Ubah saldo',
      sheetTitle: 'Google Sheets',
      sheetDesc: 'Semua catatan baru ikut tertulis ke spreadsheet rekap.',
      openSheet: 'Buka Google Sheets',
      appearanceTitle: 'Tampilan & bahasa',
      themeSystem: 'Sistem ({cur})',
      themeLight: 'Terang',
      themeDark: 'Gelap',
      currentDark: 'Gelap',
      currentLight: 'Terang',
      langLabel: 'Bahasa & mata uang',
      backupTitle: 'Backup & export',
      exportCsv: 'Unduh CSV',
      exportJson: 'Backup JSON',
      resetTitle: 'Reset baseline',
      resetDesc: 'Kembalikan angka ke 30 Des 2026. Kunci akun dan password tidak berubah.',
      resetBtn: 'Reset angka',
      pwaTitle: 'Install & auto-hapus foto iPhone',
      pwaDesc: 'iPhone Safari: Share → Add to Home Screen. Android Chrome: Install app. Untuk hapus screenshot dari iPhone Photos setelah masuk Sheet, pakai Apple Shortcut: Find Latest Screenshot → Extract Text from Image → POST /exec (action: shortcutLog) → Delete Photos.'
    },
    notif: {
      title: 'Notifikasi',
      markAll: 'Tandai dibaca',
      empty: 'Belum ada notifikasi.',
      all: 'Semua'
    },
    common: {
      cancel: 'Batal',
      save: 'Simpan',
      delete: 'Hapus',
      merchant: 'Merchant / keterangan',
      amount: 'Nominal',
      category: 'Kategori',
      account: 'Rekening / kartu',
      note: 'Catatan',
      saved: 'Tersimpan',
      sheetSynced: 'Tersimpan ke app & Sheets',
      sheetPending: 'Tersimpan di app',
      installIosTitle: 'Pasang di iPhone',
      installIosBody: 'Buka di Safari, tekan tombol Share di bawah layar, lalu pilih "Add to Home Screen".'
    }
  },
  en: {
    brandSub: 'Household finance',
    collapseSidebar: 'Collapse sidebar',
    installApp: 'Add to Home Screen',
    addScreenshot: 'Scan receipt',
    signOut: 'Sign out',
    nav: {
      overview: 'Overview',
      debts: 'Debts',
      income: 'Income',
      expenses: 'Expenses',
      subs: 'Subscriptions',
      data: 'Settings'
    },
    navShort: {
      overview: 'Home',
      debts: 'Debts',
      income: 'Income',
      expenses: 'Spend'
    },
    login: {
      title: 'Sign in to FIBY 2027',
      desc: 'For Alfin and Ruby (Gmail or Yahoo). Verify with OTP once to set your password, then sign in with that password.',
      emailLabel: 'Gmail or Yahoo email',
      emailPlaceholder: 'alfin@gmail.com or ruby@yahoo.com',
      continueBtn: 'Continue',
      checking: 'Checking email...',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      signInBtn: 'Sign in',
      signingIn: 'Checking...',
      forgotBtn: 'Forgot password? Reset via OTP',
      otpLabel: '6-digit OTP',
      verifyOtpBtn: 'Verify OTP',
      verifying: 'Checking code...',
      resendCode: 'Resend OTP',
      changeEmail: 'Change email',
      setupTitle: 'Set your permanent password',
      setupDesc: '{email} is verified. Use this password from now on without needing OTP.',
      newPasswordLabel: 'New password (min. 8 characters)',
      confirmPasswordLabel: 'Confirm password',
      savePasswordBtn: 'Save password & sign in',
      savingPassword: 'Saving...',
      passwordShort: 'Password must be at least 8 characters.',
      passwordMismatch: 'Passwords do not match.',
      slotAlfin: 'Alfin',
      slotRuby: 'Ruby',
      slotActive: 'Active',
      slotOpen: 'Open',
      devOtpTitle: 'Local dev OTP',
      sentHint: 'Code sent to {email}. Valid for 10 minutes.'
    },
    overview: {
      opaBreachTitle: 'OPA escrow floor breached',
      opaBreachBody: 'BCA balance ({bca}) fell below the locked OPA floor of {opa}.',
      liquidityTitle: 'Early-January minimums exceed cash',
      liquidityBody: 'Card minimums ({minPay}) exceed usable cash ({cash}) by {gap}. BRI is due Jan 1, 2027 and Mandiri Jan 7, 2027.',
      safeCash: 'Usable cash',
      editBalance: 'Edit balances',
      bcaNet: 'BCA net',
      mandiriDebit: 'Mandiri Debit',
      opaLocked: 'OPA locked',
      bcaGross: 'BCA total',
      totalDebt: 'Total 2027 debt',
      debtChip: '2 Cards + 2 Phones',
      ccShort: 'Credit cards',
      phoneShort: 'Phone plans',
      paidOffProgress: '{pct}% paid of {total}',
      monthlyRequired: 'Monthly required debt',
      dueDaysChip: 'Due 1st, 7th, 16th',
      minPayCcShort: 'Card minimums',
      subActiveLine: 'Active subscriptions {active}/mo (save {saved} if cancelled)',
      omaQTitle: "Oma Q's medicine",
      omaQFunded: 'Funded',
      omaQPending: 'Pending',
      omaQNote: '{amt}/mo protected',
      reimburseTitle: 'Pending claims',
      reimburseNote: 'Submit to CAR / office',
      rekanGiftTitle: 'Colleague gifts',
      safe: 'On track',
      breach: 'Over cap',
      kidsGiftNote: 'Kids {spent} / {limit}',
      streakTitle: 'No new debt',
      streakUnit: '{days} days',
      streakSince: 'Since {date}',
      debtTracker: 'Debt progress',
      manageDebts: 'Manage'
    },
    debts: {
      snowballTitle: 'Extra payment simulator',
      savedMonths: 'Save ~{n} mo',
      extraPrompt: 'Extra monthly payment to CC Mandiri first, then CC BRI:',
      estimateNote: 'Estimate without interest: min ~{min} mo → with extra ~{extra} mo.',
      paidChip: 'Paid off',
      utilChip: '{pct}% used',
      installmentChip: '{paid}/{total} paid',
      dueOn: 'Due day {day} ({date})',
      ofTotal: 'of {total}',
      ccDetails: 'Limit {limit} • Left {left} • Min {min}',
      phoneDetails: '{monthly}/mo • {left} left',
      subInstallments: 'Installments inside this card (already counted above)',
      payBtn: 'Pay',
      payModalTitle: 'Pay {name}',
      currentBalance: 'Remaining balance:',
      payAmountLabel: 'Amount',
      paySourceLabel: 'Funding account',
      paySourceExt: 'External funds (cash unchanged)',
      recordPay: 'Save payment'
    },
    income: {
      activeCash: 'Cleared',
      activeCashNote: 'Counted in usable cash',
      pipeline: 'Pending',
      pipelineNote: 'Deal / Invoiced',
      addTitle: 'Add income',
      addBtn: 'Add income',
      empty: 'No income logged yet.',
      modalTitle: 'Add income',
      sourceLabel: 'Source or brand',
      sourcePlaceholder: 'e.g. Skincare Brand Deal',
      amountLabel: 'Amount',
      dateLabel: 'Date',
      streamLabel: 'Category',
      statusLabel: 'Stage',
      needsReviewChip: 'Needs review',
      reviewBannerTitle: '{count} income entries need review',
      reviewBannerBody: '{total} from Makassar Airport N needs a label: Salary, Reimburse (Medical Claim), or Business Travel Allowance.',
      classifiedToast: 'Marked as {stream}',
      reimburseTravelNote: 'Includes reimburse/travel {amt}',
      pendingReviewNote: '{amt} pending review',
      changeCategory: 'Change category',
      labelSalary: 'Salary',
      labelReimburse: 'Reimburse (Medical Claim)',
      labelTravel: 'Travel Allowance'
    },
    expenses: {
      pendingReimburse: 'Unclaimed medical',
      pendingNote: "Outside Oma Q's medicine",
      realSpent: 'Real spending',
      realSpentNote: 'Internal transfers and escrow excluded',
      quickInput: 'Log from receipt',
      quickBtn: 'Scan receipt',
      empty: 'No matching transactions.',
      filters: {
        all: 'All',
        medis: 'Medical',
        cash: 'Cash split',
        internal: 'Internal',
        Alfin: 'Alfin',
        Ruby: 'Ruby'
      }
    },
    subs: {
      totalMonthly: 'Total / month',
      perYear: '{amt} / yr',
      potentialSave: 'Savings (Kill)',
      redirectHint: '{amt}/yr redirected to cards',
      activeNow: 'Active / month',
      addBtn: 'Add subscription',
      chargeDay: 'Bills on day {day}',
      modalTitle: 'Add subscription',
      nameLabel: 'Service',
      namePlaceholder: 'e.g. iCloud+',
      monthlyLabel: 'Monthly cost',
      dayLabel: 'Billing day',
      cardLabel: 'Card or account'
    },
    screenshot: {
      modalTitle: 'Scan receipt or statement',
      dropTitle: 'Pick or drop a screenshot',
      dropSub: 'PNG, JPG, WEBP, HEIC (max 10 MB)',
      privacyNote: 'Images stay in server RAM briefly and are wiped right after. Never saved to disk or Drive.',
      osNote: 'On iPhone, deleting photos from your library requires the Apple Shortcut recipe in Settings.',
      autoCommitLabel: 'Save right away when confident',
      parsing: 'Reading screenshot...',
      purgedBadge: 'Screenshot wiped from RAM',
      noKeyHint: 'AI OCR is off. Fill the fields below to save straight to the app and Sheets.',
      saveToAppAndSheet: 'Save to app & Sheets',
      presetLabel: 'Quick example',
      presetNone: 'Manual / scanned',
      presetMedis: 'Kimia Farma (IDR 150,000)',
      presetOmaQ: "Oma Q's medicine (IDR 250,000)",
      presetRekan: 'Colleague gift (IDR 100,000)',
      presetCicilan: 'Shopee PayLater 3x (IDR 450,000)',
      presetBatch: 'Sample statement (1 new, 1 similar, 1 duplicate)',
      pasteLabel: 'Or paste multi-row statement text',
      pastePlaceholder: '16/12 Wahdah Farma BCA Rp 488.000\n30/12 Kopi Kenangan BCA Rp 32.000',
      parseTextBtn: 'Parse & check duplicates',
      batchSummary: '{total} rows read • {newCount} new • {dupCount} duplicate • {simCount} similar',
      batchSaveBtn: 'Save {n} selected rows',
      batchSavedToast: '{added} saved, {skipped} skipped',
      dupNew: 'New',
      dupExact: 'Duplicate',
      dupSimilar: 'Similar',
      dupMatched: 'Matches: {merchant} • {date} • {amt}',
      dupWarnExact: 'This transaction is already recorded.',
      dupWarnSimilar: 'A similar transaction exists around this date.',
      skipBtn: 'Skip',
      keepAnywayBtn: 'Save anyway',
      refNoLabel: 'Ref no. (optional)',
      skippedDupToast: 'Skipped duplicate entry'
    },
    data: {
      balancesTitle: 'Account balances',
      updateBalances: 'Edit balances',
      sheetTitle: 'Google Sheets',
      sheetDesc: 'New entries sync straight to your sheet.',
      openSheet: 'Open Google Sheet',
      appearanceTitle: 'Theme & language',
      themeSystem: 'System ({cur})',
      themeLight: 'Light',
      themeDark: 'Dark',
      currentDark: 'Dark',
      currentLight: 'Light',
      langLabel: 'Language & currency',
      backupTitle: 'Backup & export',
      exportCsv: 'Download CSV',
      exportJson: 'Backup JSON',
      resetTitle: 'Reset baseline',
      resetDesc: 'Restore Dec 30, 2026 numbers. Account locks and passwords stay intact.',
      resetBtn: 'Reset numbers',
      pwaTitle: 'Install & iPhone photo auto-delete',
      pwaDesc: 'iPhone Safari: Share → Add to Home Screen. Android Chrome: Install app. To auto-delete screenshots from iPhone Photos after logging, use Apple Shortcut: Find Latest Screenshot → Extract Text from Image → POST /exec (action: shortcutLog) → Delete Photos.'
    },
    notif: {
      title: 'Notifications',
      markAll: 'Mark read',
      empty: 'No notifications yet.',
      all: 'All'
    },
    common: {
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      merchant: 'Merchant / note',
      amount: 'Amount',
      category: 'Category',
      account: 'Account / card',
      note: 'Note',
      saved: 'Saved',
      sheetSynced: 'Saved to app & Sheets',
      sheetPending: 'Saved in app',
      installIosTitle: 'Add to iPhone Home Screen',
      installIosBody: 'Open in Safari, tap Share at the bottom, then choose "Add to Home Screen".'
    }
  }
};

export function tr(lang, path, vars = {}) {
  const parts = path.split('.');
  let cur = STRINGS[lang] || STRINGS.id;
  for (const p of parts) cur = cur?.[p];
  let out = typeof cur === 'string' ? cur : path;
  for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
  return out;
}

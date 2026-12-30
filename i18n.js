const LANG_KEY = 'fiby_lang';

export function detectInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {}
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'id'];
  const first = String(list[0] || 'id').toLowerCase();
  return first.startsWith('id') ? 'id' : 'en';
}

export function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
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
    brandSub: 'Keuangan 2027',
    collapseSidebar: 'Lipat Sidebar',
    installApp: 'Pasang App',
    addScreenshot: 'Scan Struk',
    signOut: 'Keluar',
    nav: {
      overview: 'Ringkasan',
      debts: 'Utang & Cicilan',
      income: 'Pemasukan',
      expenses: 'Pengeluaran',
      subs: 'Langganan',
      data: 'Pengaturan & Data'
    },
    navShort: {
      overview: 'Home',
      debts: 'Utang',
      income: 'Masuk',
      expenses: 'Keluar'
    },
    login: {
      title: 'Masuk ke FIBY 2027',
      desc: 'Khusus 2 akun Gmail atau Yahoo yang memuat nama Alfin atau Ruby. Sesi berlaku 30 hari setelah verifikasi OTP.',
      emailLabel: 'Email Gmail atau Yahoo',
      emailPlaceholder: 'contoh: alfin@gmail.com atau ruby@yahoo.com',
      sendCode: 'Kirim Kode OTP',
      sending: 'Mengirim kode...',
      otpLabel: 'Kode OTP 6 digit',
      verifyBtn: 'Verifikasi & Masuk (30 Hari)',
      verifying: 'Memeriksa kode...',
      changeEmail: 'Ganti email',
      resendCode: 'Kirim ulang OTP',
      slotAlfin: 'Slot Alfin',
      slotRuby: 'Slot Ruby',
      slotLocked: 'Terkunci',
      slotOpen: 'Tersedia',
      devOtpTitle: 'Mode lokal (belum ada server email): kode OTP Anda',
      sentHint: 'Kode 6 digit sudah dikirim ke {email}. Berlaku 10 menit.'
    },
    overview: {
      subtitle: 'Data real 22 Des 2026 • Sinkron ke Google Sheets',
      opaBreachTitle: 'Dana titipan OPA terpakai',
      opaBreachBody: 'Saldo BCA ({bca}) turun di bawah batas kunci OPA {opa}.',
      liquidityTitle: 'Pembayaran minimum awal Januari melebihi kas',
      liquidityBody: 'Min pay 2 CC ({minPay}) lebih besar {gap} dari kas siap pakai ({cash}). BRI jatuh tempo 1 Jan 2027, Mandiri 7 Jan 2027.',
      safeCash: 'Kas siap pakai',
      editBalance: 'Ubah Saldo',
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
      subActiveLine: '+ Langganan aktif {active}/bln (hemat {saved} jika dipangkas)',
      omaQTitle: 'Obat Oma Q',
      omaQFunded: 'Terpenuhi',
      omaQPending: 'Belum disisihkan',
      omaQNote: 'Dialokasikan 100% ({amt}/bln)',
      reimburseTitle: 'Reimburse tertunda',
      reimburseNote: 'Klaim ke CAR atau kantor',
      rekanGiftTitle: 'Kado rekan (batas Rp 0)',
      safe: 'Aman',
      breach: 'Melewati batas',
      kidsGiftNote: 'Kado anak {spent} / {limit}',
      streakTitle: 'Hari tanpa cicilan baru',
      streakUnit: '{days} hari',
      streakSince: 'Sejak {date}',
      debtTracker: 'Progres pelunasan utang',
      manageDebts: 'Kelola & bayar'
    },
    debts: {
      snowballTitle: 'Simulasi percepatan bayar utang',
      savedMonths: 'Hemat ±{n} bulan',
      extraPrompt: 'Tambahan bayar bulanan ke CC Mandiri dulu, lalu lanjut ke CC BRI:',
      estimateNote: 'Estimasi kasar (di luar bunga revolving): minimal ±{min} bln → dengan tambahan ±{extra} bln.',
      paidChip: 'Lunas',
      utilChip: 'Terpakai {pct}%',
      installmentChip: 'Cicilan {paid}/{total}',
      dueOn: 'Jatuh tempo tgl {day} ({date})',
      ofTotal: 'dari {total}',
      ccDetails: 'Limit {limit} • Sisa limit {left} • Min pay {min}',
      phoneDetails: 'Cicilan {monthly}/bln • Sisa {left}x',
      subInstallments: 'Cicilan di dalam kartu (sudah termasuk saldo di atas)',
      payBtn: '+ Bayar',
      payModalTitle: 'Bayar {name}',
      currentBalance: 'Sisa utang saat ini:',
      payAmountLabel: 'Nominal pembayaran',
      paySourceLabel: 'Sumber dana',
      paySourceExt: 'Dana tambahan (tidak potong saldo tercatat)',
      recordPay: 'Catat Pembayaran'
    },
    income: {
      activeCash: 'Sudah cair (Paid)',
      activeCashNote: 'Masuk perhitungan kas aktif',
      pipeline: 'Masih berjalan (Deal / Invoiced)',
      pipelineNote: 'Belum dihitung sebagai kas siap pakai',
      addTitle: 'Catat pemasukan baru',
      addBtn: '+ Tambah Pemasukan',
      empty: 'Belum ada catatan pemasukan.',
      modalTitle: 'Tambah Pemasukan / Deal Brand',
      sourceLabel: 'Sumber atau nama brand',
      sourcePlaceholder: 'contoh: Deal Brand Skincare',
      amountLabel: 'Nominal',
      dateLabel: 'Tanggal',
      streamLabel: 'Kategori pemasukan',
      statusLabel: 'Status pencairan'
    },
    expenses: {
      pendingReimburse: 'Reimburse belum cair',
      pendingNote: 'Obat dan medis di luar Oma Q',
      realSpent: 'Pengeluaran riil tercatat',
      realSpentNote: 'Transfer internal dan titipan dikecualikan',
      quickInput: 'Input dari screenshot struk',
      quickBtn: '+ Scan Struk / Screenshot',
      empty: 'Tidak ada transaksi pada filter ini.',
      filters: {
        all: 'Semua',
        medis: 'Medis & Reimburse',
        cash: 'Pecah Tunai',
        internal: 'Internal & Titipan',
        Alfin: 'Alfin',
        Ruby: 'Ruby'
      }
    },
    subs: {
      totalMonthly: 'Total langganan / bulan',
      perYear: '{amt} / tahun',
      potentialSave: 'Penghematan (status Kill)',
      redirectHint: '{amt} / tahun dialihkan ke pelunasan CC',
      activeNow: 'Masih aktif / bulan',
      addBtn: '+ Tambah Langganan',
      chargeDay: 'Auto-debit tgl {day}',
      modalTitle: 'Tambah Langganan',
      nameLabel: 'Nama layanan',
      namePlaceholder: 'contoh: iCloud+',
      monthlyLabel: 'Biaya per bulan',
      dayLabel: 'Tanggal tagih',
      cardLabel: 'Kartu atau rekening'
    },
    screenshot: {
      modalTitle: 'Scan Screenshot Struk / Mutasi',
      dropTitle: 'Pilih atau tarik screenshot ke sini',
      dropSub: 'PNG, JPG, WEBP, HEIC (maks. 10 MB)',
      privacyNote: 'Gambar dibaca di RAM server dan langsung dihapus setelah selesai. Tidak disimpan ke disk atau cloud.',
      osNote: 'Catatan iOS/Android: browser tidak bisa menghapus foto di galeri HP. Untuk auto-hapus dari iPhone Photos, pakai Apple Shortcut di menu Pengaturan.',
      autoCommitLabel: 'Langsung simpan ke app & Google Sheets jika terbaca jelas',
      parsing: 'Membaca screenshot dan membersihkan file dari RAM...',
      purgedBadge: 'Screenshot sudah dihapus dari RAM (zero retention)',
      noKeyHint: 'OCR AI belum aktif (opsional: tambah GEMINI_API_KEY di Apps Script). Isi detail di bawah lalu simpan — data langsung masuk app & Google Sheets.',
      saveToAppAndSheet: 'Simpan ke App & Sheets',
      presetLabel: 'Atau uji skenario cepat (tanpa gambar)',
      presetNone: 'Input manual / hasil scan',
      presetMedis: 'Medis CAR — Apotek Kimia Farma (Rp 150.000)',
      presetOmaQ: 'Obat Oma Q — Protected 100% (Rp 250.000)',
      presetRekan: 'Kado Rekan — Rp 100.000 (picu alert Rp 0)',
      presetCicilan: 'Cicilan Baru — PayLater (picu alert freeze)'
    },
    data: {
      balancesTitle: 'Saldo rekening saat ini',
      updateBalances: 'Ubah Saldo',
      sheetTitle: 'Rekap Google Sheets',
      sheetDesc: 'Spreadsheet otomatis tersinkron saat transaksi baru masuk.',
      openSheet: 'Buka Google Sheets',
      appearanceTitle: 'Tampilan & Bahasa',
      themeSystem: 'Sistem ({cur})',
      themeLight: 'Terang',
      themeDark: 'Gelap',
      currentDark: 'Gelap',
      currentLight: 'Terang',
      langLabel: 'Bahasa & mata uang',
      backupTitle: 'Backup & Export',
      exportCsv: 'Unduh CSV',
      exportJson: 'Backup JSON',
      resetTitle: 'Reset data baseline',
      resetDesc: 'Kembalikan angka ke baseline real 22 Des 2026 tanpa menghapus kunci 2 akun login.',
      resetBtn: 'Reset ke Baseline 22 Des',
      pwaTitle: 'Pasang ke Home Screen & Auto-Hapus iOS',
      pwaDesc: 'Android Chrome: tekan tombol Pasang App. iPhone Safari: tekan ikon Share lalu pilih Add to Home Screen. Untuk hapus otomatis file screenshot dari iPhone Photos, pakai Apple Shortcut yang memanggil endpoint /api/parse-screenshot lalu jalankan Delete Photos.'
    },
    notif: {
      title: 'Notifikasi',
      markAll: 'Tandai terbaca',
      empty: 'Belum ada notifikasi.',
      all: 'Semua'
    },
    common: {
      cancel: 'Batal',
      save: 'Simpan',
      delete: 'Hapus',
      merchant: 'Merchant / Keterangan',
      amount: 'Nominal',
      category: 'Kategori',
      account: 'Rekening / Kartu',
      note: 'Catatan',
      saved: 'Tersimpan',
      sheetSynced: 'Tersimpan & masuk Google Sheets',
      sheetPending: 'Tersimpan di app (cek koneksi Google Sheets)',
      installIosTitle: 'Pasang FIBY 2027 di iPhone',
      installIosBody: 'Buka halaman ini di Safari, tekan tombol Share di bagian bawah layar, lalu pilih "Add to Home Screen".'
    }
  },
  en: {
    brandSub: '2027 Finance',
    collapseSidebar: 'Collapse Sidebar',
    installApp: 'Install App',
    addScreenshot: 'Scan Receipt',
    signOut: 'Sign out',
    nav: {
      overview: 'Overview',
      debts: 'Debts & Installments',
      income: 'Income',
      expenses: 'Expenses',
      subs: 'Subscriptions',
      data: 'Settings & Data'
    },
    navShort: {
      overview: 'Home',
      debts: 'Debts',
      income: 'Income',
      expenses: 'Spend'
    },
    login: {
      title: 'Sign in to FIBY 2027',
      desc: 'Restricted to 2 Gmail or Yahoo accounts containing Alfin or Ruby. One OTP keeps this device signed in for 30 days.',
      emailLabel: 'Gmail or Yahoo email',
      emailPlaceholder: 'e.g. alfin@gmail.com or ruby@yahoo.com',
      sendCode: 'Send 6-digit OTP',
      sending: 'Sending code...',
      otpLabel: '6-digit OTP code',
      verifyBtn: 'Verify & Sign In (30 Days)',
      verifying: 'Checking code...',
      changeEmail: 'Change email',
      resendCode: 'Resend code',
      slotAlfin: 'Alfin slot',
      slotRuby: 'Ruby slot',
      slotLocked: 'Locked',
      slotOpen: 'Open',
      devOtpTitle: 'Local dev mode (no mail server configured): your OTP code',
      sentHint: 'A 6-digit code was sent to {email}. Valid for 10 minutes.'
    },
    overview: {
      subtitle: 'Real baseline Dec 22, 2026 • Synced to Google Sheets',
      opaBreachTitle: 'OPA escrow floor breached',
      opaBreachBody: 'BCA balance ({bca}) dropped below the locked OPA floor of {opa}.',
      liquidityTitle: 'Early-January minimum payments exceed cash',
      liquidityBody: 'Card minimums ({minPay}) exceed usable cash ({cash}) by {gap}. BRI is due Jan 1, 2027 and Mandiri Jan 7, 2027.',
      safeCash: 'Usable cash',
      editBalance: 'Edit Balances',
      bcaNet: 'BCA net',
      mandiriDebit: 'Mandiri Debit',
      opaLocked: 'OPA locked',
      bcaGross: 'BCA app total',
      totalDebt: 'Total 2027 debt',
      debtChip: '2 Cards + 2 Phones',
      ccShort: 'Credit cards',
      phoneShort: 'Phone plans',
      paidOffProgress: '{pct}% paid off of {total}',
      monthlyRequired: 'Monthly required debt',
      dueDaysChip: 'Due 1st, 7th, 16th',
      minPayCcShort: 'Card minimums',
      subActiveLine: '+ Active subscriptions {active}/mo (save {saved} if cancelled)',
      omaQTitle: "Oma Q's medicine",
      omaQFunded: 'Funded',
      omaQPending: 'Pending',
      omaQNote: 'Protected 100% ({amt}/mo)',
      reimburseTitle: 'Pending claims',
      reimburseNote: 'Submit to CAR or office',
      rekanGiftTitle: 'Colleague gifts (IDR 0 cap)',
      safe: 'On track',
      breach: 'Over cap',
      kidsGiftNote: 'Kids gifts {spent} / {limit}',
      streakTitle: 'No-new-debt streak',
      streakUnit: '{days} days',
      streakSince: 'Since {date}',
      debtTracker: 'Debt payoff tracker',
      manageDebts: 'Manage & pay'
    },
    debts: {
      snowballTitle: 'Extra payment payoff simulator',
      savedMonths: 'Save ~{n} months',
      extraPrompt: 'Extra monthly payment toward CC Mandiri first, then roll into CC BRI:',
      estimateNote: 'Rough estimate (excluding revolving interest): minimum ~{min} mo → with extra ~{extra} mo.',
      paidChip: 'Paid off',
      utilChip: '{pct}% used',
      installmentChip: 'Paid {paid}/{total}',
      dueOn: 'Due day {day} ({date})',
      ofTotal: 'of {total}',
      ccDetails: 'Limit {limit} • Available {left} • Min pay {min}',
      phoneDetails: '{monthly}/mo • {left} payments left',
      subInstallments: 'Installments inside this card (already counted above)',
      payBtn: '+ Record Payment',
      payModalTitle: 'Pay {name}',
      currentBalance: 'Current remaining balance:',
      payAmountLabel: 'Payment amount',
      paySourceLabel: 'Funding account',
      paySourceExt: 'External funds (keep recorded cash unchanged)',
      recordPay: 'Record Payment'
    },
    income: {
      activeCash: 'Cleared income (Paid)',
      activeCashNote: 'Included in usable cash',
      pipeline: 'Pending pipeline (Deal / Invoiced)',
      pipelineNote: 'Excluded until paid',
      addTitle: 'Log income or brand deal',
      addBtn: '+ Add Income',
      empty: 'No income entries yet.',
      modalTitle: 'Add Income / Brand Deal',
      sourceLabel: 'Source or brand',
      sourcePlaceholder: 'e.g. Skincare Brand Deal',
      amountLabel: 'Amount',
      dateLabel: 'Date',
      streamLabel: 'Stream',
      statusLabel: 'Stage'
    },
    expenses: {
      pendingReimburse: 'Unclaimed medical expenses',
      pendingNote: "Medical bills outside Oma Q's medicine",
      realSpent: 'Recorded real spending',
      realSpentNote: 'Internal transfers and pass-throughs excluded',
      quickInput: 'Add from a receipt screenshot',
      quickBtn: '+ Scan Screenshot',
      empty: 'No transactions match this filter.',
      filters: {
        all: 'All',
        medis: 'Medical & Claims',
        cash: 'Cash Split',
        internal: 'Internal & Escrow',
        Alfin: 'Alfin',
        Ruby: 'Ruby'
      }
    },
    subs: {
      totalMonthly: 'Total subscriptions / month',
      perYear: '{amt} / year',
      potentialSave: 'Savings marked to cancel',
      redirectHint: '{amt} / year redirected to cards',
      activeNow: 'Active now / month',
      addBtn: '+ Add Subscription',
      chargeDay: 'Auto-debit on day {day}',
      modalTitle: 'Add Subscription',
      nameLabel: 'Service name',
      namePlaceholder: 'e.g. iCloud+',
      monthlyLabel: 'Monthly cost',
      dayLabel: 'Billing day',
      cardLabel: 'Card or account'
    },
    screenshot: {
      modalTitle: 'Scan Receipt or Bank Screenshot',
      dropTitle: 'Pick or drop a screenshot here',
      dropSub: 'PNG, JPG, WEBP, HEIC (max 10 MB)',
      privacyNote: 'Processed strictly in server RAM and wiped right away. Never saved to disk or cloud storage.',
      osNote: 'iOS/Android note: web apps cannot delete files from your photo library. Use the Apple Shortcut recipe in Settings to auto-delete iPhone screenshots after upload.',
      autoCommitLabel: 'Auto-save to app & Google Sheets when confidence is high',
      parsing: 'Reading screenshot and wiping memory buffer...',
      purgedBadge: 'Screenshot wiped from RAM (zero retention)',
      noKeyHint: 'AI OCR is not enabled yet (optional: set GEMINI_API_KEY in Apps Script). Fill the fields below to save straight to the app and Google Sheets.',
      saveToAppAndSheet: 'Save to App & Sheets',
      presetLabel: 'Or test a rule preset (without image)',
      presetNone: 'Manual / scanned values',
      presetMedis: 'Medical CAR — Kimia Farma (IDR 150,000)',
      presetOmaQ: "Oma Q's Medicine — Protected 100% (IDR 250,000)",
      presetRekan: 'Colleague Gift — IDR 100,000 (triggers IDR 0 alert)',
      presetCicilan: 'New Installment — PayLater (triggers freeze alert)'
    },
    data: {
      balancesTitle: 'Current account balances',
      updateBalances: 'Edit Balances',
      sheetTitle: 'Google Sheets Sync',
      sheetDesc: 'New transactions and balance updates sync straight to your sheet.',
      openSheet: 'Open Google Sheet',
      appearanceTitle: 'Appearance & Language',
      themeSystem: 'System ({cur})',
      themeLight: 'Light',
      themeDark: 'Dark',
      currentDark: 'Dark',
      currentLight: 'Light',
      langLabel: 'Language & currency',
      backupTitle: 'Backup & Export',
      exportCsv: 'Download CSV',
      exportJson: 'Backup JSON',
      resetTitle: 'Reset to baseline',
      resetDesc: 'Restore real Dec 22, 2026 numbers while keeping your 2 locked login slots.',
      resetBtn: 'Reset to Dec 22 Baseline',
      pwaTitle: 'Install to Home Screen & iOS Auto-Delete',
      pwaDesc: 'Android Chrome: tap Install App. iPhone Safari: tap Share, then Add to Home Screen. To auto-delete screenshots from iPhone Photos after logging, run the Apple Shortcut calling /api/parse-screenshot followed by Delete Photos.'
    },
    notif: {
      title: 'Notifications',
      markAll: 'Mark all read',
      empty: 'No notifications yet.',
      all: 'All'
    },
    common: {
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      merchant: 'Merchant / Description',
      amount: 'Amount',
      category: 'Category',
      account: 'Account / Card',
      note: 'Note',
      saved: 'Saved',
      sheetSynced: 'Saved & synced to Google Sheets',
      sheetPending: 'Saved in app (check Google Sheets connection)',
      installIosTitle: 'Install FIBY 2027 on iPhone',
      installIosBody: 'Open this page in Safari, tap the Share button at the bottom, then choose "Add to Home Screen".'
    }
  }
};

export function tr(lang, path, vars = {}) {
  const parts = path.split('.');
  let cur = STRINGS[lang] || STRINGS.id;
  for (const p of parts) cur = cur?.[p];
  let out = typeof cur === 'string' ? cur : path;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`{${k}}`, String(v));
  }
  return out;
}

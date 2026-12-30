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

export function formatMoneyInput(value, lang = 'id', { allowDecimal = false } = {}) {
  const thouSep = lang === 'en' ? ',' : '.';
  const decSep = lang === 'en' ? '.' : ',';
  if (value === null || value === undefined || value === '') return '';

  // Numeric values format directly with locale separators
  if (typeof value === 'number') {
    if (!Number.isFinite(value) || value === 0) return value === 0 ? '0' : '';
    const abs = Math.abs(value);
    const hasDec = allowDecimal && Math.abs(abs % 1) > 0.0001;
    const [intStr, fracStr] = (hasDec ? abs.toFixed(2).replace(/0+$/, '') : String(Math.round(abs))).split('.');
    const intFmt = intStr.replace(/\B(?=(\d{3})+(?!\d))/g, thouSep);
    return fracStr ? `${intFmt}${decSep}${fracStr}` : intFmt;
  }

  let s = String(value).replace(/^(?:rp\.?|idr)\s*/i, '').trim();
  if (!s) return '';

  let intPart = '';
  let fracPart = '';
  let hasTrailingDec = false;

  if (allowDecimal) {
    // Recognize user's decimal separator cleanly (either locale decSep or pasted opposite with 1-2 trailing digits)
    const lastComma = s.lastIndexOf(',');
    const lastDot = s.lastIndexOf('.');
    let splitIdx = -1;
    if (decSep === ',' && lastComma > lastDot) splitIdx = lastComma;
    else if (decSep === '.' && lastDot > lastComma) splitIdx = lastDot;
    else if (lastDot > lastComma && /^\d{1,2}$/.test(s.slice(lastDot + 1))) splitIdx = lastDot;
    else if (lastComma > lastDot && /^\d{1,2}$/.test(s.slice(lastComma + 1))) splitIdx = lastComma;

    if (splitIdx >= 0) {
      intPart = s.slice(0, splitIdx).replace(/\D/g, '');
      fracPart = s.slice(splitIdx + 1).replace(/\D/g, '').slice(0, 2);
      hasTrailingDec = fracPart.length === 0;
    } else {
      intPart = s.replace(/\D/g, '');
    }
  } else {
    intPart = s.replace(/\D/g, '');
  }

  intPart = intPart.replace(/^0+(?=\d)/, '');
  if (!intPart && !fracPart && !hasTrailingDec) return '';
  if (!intPart && (fracPart || hasTrailingDec)) intPart = '0';
  const intFmt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thouSep);
  if (hasTrailingDec) return `${intFmt}${decSep}`;
  return fracPart ? `${intFmt}${decSep}${fracPart}` : intFmt;
}

export function parseMoneyInput(raw, lang = 'id') {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
  let s = String(raw || '').replace(/^(?:rp\.?|idr)\s*/i, '').replace(/\s+/g, '').trim();
  if (!s) return 0;

  const lastComma = s.lastIndexOf(',');
  const lastDot = s.lastIndexOf('.');
  if (lastComma >= 0 && lastDot >= 0) {
    // Whichever appears last is the decimal separator
    if (lastComma > lastDot) s = s.replace(/\./g, '').replace(',', '.');
    else s = s.replace(/,/g, '');
  } else if (lastComma >= 0) {
    const after = s.slice(lastComma + 1);
    s = /^\d{3}$/.test(after) && (lang === 'en' || s.indexOf(',') !== lastComma)
      ? s.replace(/,/g, '')
      : s.replace(/,/g, '.');
  } else if (lastDot >= 0) {
    const after = s.slice(lastDot + 1);
    const dotCount = (s.match(/\./g) || []).length;
    s = (dotCount > 1 || (/^\d{3}$/.test(after) && lang === 'id'))
      ? s.replace(/\./g, '')
      : s;
  }

  const val = Number(s.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(val) ? val : 0;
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
      debtChip: '3 CC + 2 HP',
      ccShort: 'Kartu kredit',
      phoneShort: 'Cicilan HP',
      paidOffProgress: 'Terbayar {pct}% dari {total}',
      monthlyRequired: 'Beban wajib bulanan',
      dueDaysChip: 'Tgl 1, 7, 16',
      minPayCcShort: 'Min pay 3 CC',
      subActiveLine: 'Langganan aktif {active}/bln (hemat {saved} jika dipangkas)',
      mandatoryLine: '+ Budget wajib {total}/bln ({pending} belum disisihkan)',
      omaQTitle: 'Obat Oma Q',
      omaQFunded: 'Terpenuhi',
      omaQPending: 'Belum disisihkan',
      omaQNote: '{amt}/bln terlindungi',
      reimburseTitle: 'Reimburse tertunda',
      reimburseNote: 'Klaim ke CAR / kantor',
      reimburseBreakdown: 'Klaim {gross} • Cair {paid}',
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
    mandatory: {
      title: 'Budget wajib bulanan',
      addBtn: '+ Tambah',
      addTitle: 'Tambah budget wajib',
      editTitle: 'Edit budget wajib',
      empty: 'Belum ada pos budget wajib.',
      nameLabel: 'Nama pos wajib',
      namePlaceholder: 'Misal: Listrik & WiFi, BPJS, Sekolah',
      amountLabel: 'Nominal / bulan',
      dueDayLabel: 'Tgl jatuh tempo',
      fundedLabel: 'Sudah disisihkan bulan ini',
      fundedChip: 'Disisihkan',
      pendingChip: 'Belum',
      duePrefix: 'Tgl {day}',
      totalSummary: 'Total {total}/bln • {pending} belum disisihkan',
      otherLimitsBtn: 'Atur batas lain',
      deletedToast: 'Pos budget wajib dihapus'
    },
    debts: {
      snowballTitle: 'Simulator pelunasan utang',
      savedMonths: 'Hemat ±{n} bln',
      extraPrompt: 'Tambahan bayar bulanan (di atas beban wajib):',
      simModeTotal: 'Total semua utang',
      simModeCcOnly: 'Khusus 3 CC',
      simModeExtra: 'Hanya tambahan',
      simPromptTotal: 'Total anggaran bayar semua utang (CC + 2 HP) / bulan:',
      simPromptCcOnly: 'Total anggaran khusus 3 CC / bulan (+ 2 HP wajib terpisah):',
      simPromptExtra: 'Tambahan bulanan di atas beban wajib minimal:',
      simShortfallWarn: 'Anggaran kurang {gap} dari minimum wajib ({min}). Perhitungan memakai minimum wajib.',
      simPlanTitle: 'Rincian transfer bulan 1 (Jan 2027)',
      simPlanPaidOff: 'Lunas bln 1',
      simPlanMin: 'Min wajib',
      simPlanPlusExtra: 'Min + extra',
      simPlanTotal: 'Total keluar/bln',
      estimateNote: 'Total keluar/bln {total} (wajib {base} + tambahan {extra}).',
      simStrategyBri4m: 'Pola BRI 4 jt',
      simStrategySnowball: 'Snowball',
      simStrategyAvalanche: 'Avalanche',
      simInterestLabel: 'Hitung bunga CC 1,75%/bln',
      simBriOpsLabel: 'Operasional rumah di CC BRI / bln',
      simMoveDebit: 'Rp 0 (Debit)',
      simKpiPayoff: 'Lunas semua',
      simKpiMonths: '{n} bln',
      simKpiMonthsPlus: '{n}+ bln',
      simKpiSaved: 'Hemat waktu',
      simKpiInterest: 'Est. bunga CC',
      simInterestSaved: 'Hemat bunga {amt}',
      simBriStallWarn: 'Peringatan: saldo CC BRI naik {delta}/bln di bulan pertama karena operasional + bunga melebihi pembayaran.',
      simBriOpsTip: 'Jika operasional {ops}/bln dipindah dari CC BRI ke Debit: lebih cepat {m} bln & hemat bunga {intr}.',
      simTimelineTitle: 'Urutan estimasi lunas per kartu',
      simMonthBadge: 'Bln {n} ({date})',
      simCappedBadge: '>120 bln',
      simPaidNow: 'Lunas',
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
      payAmountLabel: 'Pokok bayar ke kartu / cicilan',
      payFeeLabel: 'Biaya admin / charge (opsional)',
      payCardDrop: 'Kartu berkurang',
      payDebitDrop: 'Debit terpotong',
      paySourceLabel: 'Sumber dana',
      paySourceExt: 'Dana luar (saldo tercatat tetap)',
      recordPay: 'Simpan pembayaran',
      editDetail: 'Edit detail',
      limitLabel: 'Limit kartu',
      minPayLabel: 'Minimum bayar / bln',
      monthlyPlanLabel: 'Cicilan / bln',
      dueDayLabel: 'Tanggal jatuh tempo',
      advisorTitle: 'Rekomendasi pakai kartu',
      advisorStatusStop: 'STOP gesek',
      advisorStatusSafe: 'Darurat OK',
      advisorStatusCaution: 'Hati-hati',
      advisorBestDay: 'Gesek terbaik tgl {day}+',
      advisorNoGrace: 'Bunga jalan ~1,75%/bln',
      advisorCheckLabel: 'Cek rencana transaksi (nominal)',
      advisorReimburseLabel: 'Transaksi reimburse / dinas kantor?',
      adviseDefault: 'Utamakan Debit (BCA/Mandiri) untuk belanja harian. Pakai CC Mega hanya bila darurat atau reimburse.',
      adviseDebit: 'Pakai Debit. Kas mencukupi sehingga bebas bunga CC dan terhindar dari denda overlimit.',
      adviseCcReimburse: 'Boleh pakai {card} sementara menunggu reimburse cair (grace period aktif, gesek terbaik tgl {day}+). Bayar penuh saat cair.',
      adviseCcBridge: 'Dana Debit belum cukup. {card} aman dipakai sementara (sisa limit {left}) bila langsung dilunasi penuh sebelum jatuh tempo.',
      adviseHold: 'Tahan dulu transaksi ini. Saldo Debit kurang dan tidak ada CC aman yang cukup tanpa bunga/overlimit.',
      adviseTightWarn: 'Hindari {cards} (sisa limit tidak cukup, rawan overlimit).'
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
      quickInput: 'Input pengeluaran',
      quickBtn: 'Scan struk',
      addManualBtn: '+ Tambah',
      addExpenseTitle: 'Tambah pengeluaran',
      empty: 'Belum ada transaksi di filter ini.',
      editTx: 'Edit transaksi',
      editTxTitle: 'Edit transaksi',
      adjustBalanceLabel: 'Ikut sesuaikan saldo rekening / CC',
      loadMore: 'Tampilkan lagi ({n} tersisa)',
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
      skippedDupToast: 'Dilewati karena sudah tercatat',
      ocrLocalLoading: 'Menyiapkan OCR lokal di browser (Rp 0)...',
      ocrLocalProgress: 'Membaca screenshot di perangkat... {pct}%',
      detectedBank: 'Terdeteksi: {bank}',
      bankUncertain: 'Akun belum pasti',
      needsReviewChip: 'Perlu review',
      reviewPerRowHint: 'Baris yang ragu / duplikat ditahan agar bisa Anda cek & edit per baris sebelum simpan.',
      autoSavedToast: '{n} transaksi dari {bank} langsung tersimpan ke app & Sheets',
      snapshotFound: 'Saldo terdeteksi ({bank}): {amt}',
      applySnapshotBtn: 'Update saldo',
      snapshotAppliedToast: 'Saldo {bank} diperbarui ke {amt}',
      kindExpense: 'Keluar',
      kindIncome: 'Masuk'
    },
    data: {
      balancesTitle: 'Saldo rekening',
      updateBalances: 'Ubah saldo',
      securityTitle: 'Keamanan akun',
      securityDesc: 'Ubah password saat ini atau reset lewat kode OTP email.',
      changePwdBtn: 'Ganti password',
      forgotPwdBtn: 'Lupa password (OTP)',
      currentPwdLabel: 'Password saat ini',
      pwdChangedToast: 'Password berhasil diganti',
      sendOtpConfirm: 'Kirim kode OTP 6 digit ke {email} untuk reset password?',
      sendOtpBtn: 'Kirim OTP',
      guardrailsTitle: 'Budget wajib bulanan',
      guardrailsDesc: 'Ubah anggaran fleksibel seperti Obat Oma Q tiap bulan.',
      editGuardrails: 'Edit wajib',
      omaQBudgetLabel: 'Obat Oma Q / bulan',
      omaQFundedLabel: 'Obat Oma Q bulan ini sudah disisihkan',
      kidsGiftLabel: 'Kado Anak / bulan',
      rekanLimitLabel: 'Batas Kado Rekan',
      streakDateLabel: 'Tanpa cicilan baru sejak',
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
      saving: 'Menyimpan...',
      processing: 'Memproses...',
      edit: 'Edit',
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
      debtChip: '3 Cards + 2 Phones',
      ccShort: 'Credit cards',
      phoneShort: 'Phone plans',
      paidOffProgress: '{pct}% paid of {total}',
      monthlyRequired: 'Monthly required debt',
      dueDaysChip: 'Due 1st, 7th, 16th',
      minPayCcShort: 'Card minimums',
      subActiveLine: 'Active subscriptions {active}/mo (save {saved} if cancelled)',
      mandatoryLine: '+ Mandatory {total}/mo ({pending} pending)',
      omaQTitle: "Oma Q's medicine",
      omaQFunded: 'Funded',
      omaQPending: 'Pending',
      omaQNote: '{amt}/mo protected',
      reimburseTitle: 'Pending claims',
      reimburseNote: 'Submit to CAR / office',
      reimburseBreakdown: 'Claimed {gross} • Paid {paid}',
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
    mandatory: {
      title: 'Mandatory monthly budgets',
      addBtn: '+ Add',
      addTitle: 'Add mandatory budget',
      editTitle: 'Edit mandatory budget',
      empty: 'No mandatory items yet.',
      nameLabel: 'Item name',
      namePlaceholder: 'e.g. Electricity & WiFi, BPJS, School',
      amountLabel: 'Amount / month',
      dueDayLabel: 'Due day',
      fundedLabel: 'Funded this month',
      fundedChip: 'Funded',
      pendingChip: 'Pending',
      duePrefix: 'Day {day}',
      totalSummary: 'Total {total}/mo • {pending} pending',
      otherLimitsBtn: 'Other caps',
      deletedToast: 'Mandatory budget removed'
    },
    debts: {
      snowballTitle: 'Interactive payoff simulator',
      savedMonths: 'Save ~{n} mo',
      extraPrompt: 'Monthly extra payment (above required minimums):',
      simModeTotal: 'Total all debts',
      simModeCcOnly: 'CC only',
      simModeExtra: 'Extra only',
      simPromptTotal: 'Total monthly budget for ALL debts (3 cards + 2 phones):',
      simPromptCcOnly: 'Monthly budget for credit cards ONLY (2 phones paid separately):',
      simPromptExtra: 'Monthly extra payment above required minimums:',
      simShortfallWarn: 'Budget is {gap} below required minimums ({min}). Showing minimum payment plan.',
      simPlanTitle: 'Month 1 transfer split (Jan 2027)',
      simPlanPaidOff: 'Paid off mo 1',
      simPlanMin: 'Minimum',
      simPlanPlusExtra: 'Min + extra',
      simPlanTotal: 'Total out/mo',
      estimateNote: 'Total out/mo {total} (required {base} + extra {extra}).',
      simStrategyBri4m: 'BRI 4M routine',
      simStrategySnowball: 'Snowball',
      simStrategyAvalanche: 'Avalanche',
      simInterestLabel: 'Include 1.75%/mo CC interest',
      simBriOpsLabel: 'House ops spend on CC BRI / mo',
      simMoveDebit: '0 (Debit)',
      simKpiPayoff: 'Debt-free in',
      simKpiMonths: '{n} mo',
      simKpiMonthsPlus: '{n}+ mo',
      simKpiSaved: 'Time saved',
      simKpiInterest: 'Est. CC interest',
      simInterestSaved: 'Save {amt} interest',
      simBriStallWarn: 'Warning: CC BRI balance grows by {delta} in month 1 because house spend + interest exceeds payment.',
      simBriOpsTip: 'Moving {ops}/mo house spend off CC BRI to Debit finishes {m} mo faster and saves {intr} in interest.',
      simTimelineTitle: 'Projected payoff order',
      simMonthBadge: 'Mo {n} ({date})',
      simCappedBadge: '>120 mo',
      simPaidNow: 'Paid',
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
      payAmountLabel: 'Principal paid to card / plan',
      payFeeLabel: 'Admin / transfer fee (optional)',
      payCardDrop: 'Card reduced',
      payDebitDrop: 'Debit deducted',
      paySourceLabel: 'Funding account',
      paySourceExt: 'External funds (cash unchanged)',
      recordPay: 'Save payment',
      editDetail: 'Edit details',
      limitLabel: 'Card limit',
      minPayLabel: 'Minimum due / mo',
      monthlyPlanLabel: 'Monthly installment',
      dueDayLabel: 'Due day',
      advisorTitle: 'Smart card advisor',
      advisorStatusStop: 'STOP using',
      advisorStatusSafe: 'Emergency OK',
      advisorStatusCaution: 'Caution',
      advisorBestDay: 'Best swipe day {day}+',
      advisorNoGrace: 'Interest ~1.75%/mo',
      advisorCheckLabel: 'Check planned purchase (amount)',
      advisorReimburseLabel: 'Reimbursable / business expense?',
      adviseDefault: 'Prefer Debit (BCA/Mandiri) for daily spend. Use CC Mega only for emergencies or reimbursables.',
      adviseDebit: 'Use Debit. Cash covers it with 0% interest and zero overlimit risk.',
      adviseCcReimburse: 'You can bridge with {card} until reimbursed (grace period active, best swipe day {day}+). Pay in full once paid out.',
      adviseCcBridge: 'Debit is short. {card} can bridge safely ({left} limit left) if paid in full before due date.',
      adviseHold: 'Hold this purchase. Debit is short and no safe credit card has enough limit without interest/overlimit risk.',
      adviseTightWarn: 'Avoid {cards} (insufficient limit, overlimit risk).'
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
      quickInput: 'Log expense',
      quickBtn: 'Scan receipt',
      addManualBtn: '+ Add',
      addExpenseTitle: 'Add expense',
      empty: 'No matching transactions.',
      editTx: 'Edit transaction',
      editTxTitle: 'Edit transaction',
      adjustBalanceLabel: 'Also adjust account / card balance',
      loadMore: 'Load more ({n} left)',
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
      skippedDupToast: 'Skipped duplicate entry',
      ocrLocalLoading: 'Starting on-device OCR (Rp 0)...',
      ocrLocalProgress: 'Reading screenshot on device... {pct}%',
      detectedBank: 'Detected: {bank}',
      bankUncertain: 'Account uncertain',
      needsReviewChip: 'Needs review',
      reviewPerRowHint: 'Uncertain or duplicate rows are held below so you can edit or skip each row before saving.',
      autoSavedToast: '{n} transactions from {bank} saved straight to app & Sheets',
      snapshotFound: 'Balance detected ({bank}): {amt}',
      applySnapshotBtn: 'Update balance',
      snapshotAppliedToast: '{bank} balance updated to {amt}',
      kindExpense: 'Expense',
      kindIncome: 'Income'
    },
    data: {
      balancesTitle: 'Account balances',
      updateBalances: 'Edit balances',
      securityTitle: 'Account security',
      securityDesc: 'Update your password or reset via email OTP.',
      changePwdBtn: 'Change password',
      forgotPwdBtn: 'Forgot password (OTP)',
      currentPwdLabel: 'Current password',
      pwdChangedToast: 'Password updated',
      sendOtpConfirm: 'Send a 6-digit OTP to {email} to reset your password?',
      sendOtpBtn: 'Send OTP',
      guardrailsTitle: 'Monthly mandatory budgets',
      guardrailsDesc: "Adjust flexible items like Oma Q's medicine each month.",
      editGuardrails: 'Edit budgets',
      omaQBudgetLabel: "Oma Q's medicine / month",
      omaQFundedLabel: "Oma Q's medicine funded this month",
      kidsGiftLabel: 'Kids gifts / month',
      rekanLimitLabel: 'Colleague gift cap',
      streakDateLabel: 'No new debt since',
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
      saving: 'Saving...',
      processing: 'Processing...',
      edit: 'Edit',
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

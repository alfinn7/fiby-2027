// Deterministic month-by-month debt payoff simulator (pure, <1ms, zero DOM dependency)
const CC_MONTHLY_RATE = 0.0175; // 1.75%/mo BI credit card interest cap
const MONTH_NAMES_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTH_NAMES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatMonthOffset(monthsFromJan2027, lang = 'id') {
  const idx = Math.max(0, monthsFromJan2027 - 1);
  const year = 2027 + Math.floor(idx / 12);
  const m = idx % 12;
  const names = lang === 'en' ? MONTH_NAMES_EN : MONTH_NAMES_ID;
  return `${names[m]} ${year}`;
}

function runSimulation(debts, {
  extraMonthly = 1500000,
  strategy = 'snowball',
  includeInterest = true,
  briOpsMonthly = 2750000,
  briTargetPay = 4000000,
  maxMonths = 120
} = {}) {
  const items = (debts || []).map((d) => ({
    id: d.id,
    name: d.name,
    type: d.type,
    startBalance: Math.max(0, Number(d.balance) || 0),
    balance: Math.max(0, Number(d.balance) || 0),
    minPay: Math.max(0, Number(d.minPay) || 0),
    monthly: Math.max(0, Number(d.monthly) || 0),
    paidOffMonth: (Number(d.balance) || 0) <= 0 ? 0 : null,
    interestPaid: 0,
    month1Paid: 0,
    month1Req: 0
  }));

  const baseRequired = items.reduce((s, d) => s + (d.type === 'cc' ? d.minPay : d.monthly), 0);
  const totalBudget = baseRequired + Math.max(0, Number(extraMonthly) || 0);
  let totalInterest = 0;
  let month = 0;
  let briMonth1Delta = 0;

  while (month < maxMonths && items.some((d) => d.balance > 0.5)) {
    month += 1;
    const briStart = (items.find((d) => d.id === 'cc-bri') || {}).balance || 0;

    // 1. Accrue interest (CC only) + recurring operational spend on CC BRI
    for (const d of items) {
      if (d.balance <= 0.5) continue;
      if (d.type === 'cc') {
        if (includeInterest) {
          // CC Mega has -72.897 overpayment on Dec statement -> 0 interest in month 1
          const rate = (d.id === 'cc-mega' && month === 1) ? 0 : CC_MONTHLY_RATE;
          const intr = d.balance * rate;
          d.balance += intr;
          d.interestPaid += intr;
          totalInterest += intr;
        }
        if (d.id === 'cc-bri' && briOpsMonthly > 0) {
          d.balance += briOpsMonthly;
        }
      }
    }

    // 2. Pay mandatory minimums & fixed installments first
    let cashLeft = totalBudget;
    for (const d of items) {
      if (d.balance <= 0.5) continue;
      let req = d.type === 'installment'
        ? d.monthly
        : (month === 1 && d.id === 'cc-mega' ? d.minPay : Math.max(50000, d.minPay || Math.round(d.balance * 0.05)));
      const pay = Math.min(d.balance, req, cashLeft);
      if (month === 1) { d.month1Req = Math.round(req); d.month1Paid += pay; }
      d.balance = Math.max(0, d.balance - pay);
      cashLeft = Math.max(0, cashLeft - pay);
      if (d.balance <= 0.5 && d.paidOffMonth === null) {
        d.balance = 0;
        d.paidOffMonth = month;
      }
    }

    // 3. In "bri4m" routine mode, top up CC BRI to target payment (e.g. Rp 4M/mo) before cascading
    if (strategy === 'bri4m' && cashLeft > 0) {
      const bri = items.find((d) => d.id === 'cc-bri' && d.balance > 0.5);
      if (bri) {
        const alreadyPaid = Math.min(bri.minPay, totalBudget);
        const topUpNeed = Math.max(0, briTargetPay - alreadyPaid);
        const pay = Math.min(bri.balance, topUpNeed, cashLeft);
        if (month === 1) bri.month1Paid += pay;
        bri.balance = Math.max(0, bri.balance - pay);
        cashLeft = Math.max(0, cashLeft - pay);
        if (bri.balance <= 0.5 && bri.paidOffMonth === null) {
          bri.balance = 0;
          bri.paidOffMonth = month;
        }
      }
    }

    // 4. Cascade remaining budget (extra + freed payments from paid-off debts) to target CC first
    const activeCC = items.filter((d) => d.type === 'cc' && d.balance > 0.5);
    if (strategy === 'avalanche') {
      activeCC.sort((a, b) => b.balance - a.balance);
    } else {
      // snowball & bri4m cascade smallest CC first (CC Mega -> CC Mandiri -> CC BRI)
      activeCC.sort((a, b) => a.balance - b.balance);
    }
    const activeInst = items.filter((d) => d.type === 'installment' && d.balance > 0.5)
      .sort((a, b) => a.balance - b.balance);
    const targets = [...activeCC, ...activeInst];

    for (const d of targets) {
      if (cashLeft <= 0.5) break;
      const pay = Math.min(d.balance, cashLeft);
      if (month === 1) d.month1Paid += pay;
      d.balance = Math.max(0, d.balance - pay);
      cashLeft = Math.max(0, cashLeft - pay);
      if (d.balance <= 0.5 && d.paidOffMonth === null) {
        d.balance = 0;
        d.paidOffMonth = month;
      }
    }

    if (month === 1) {
      const briEnd = (items.find((d) => d.id === 'cc-bri') || {}).balance || 0;
      briMonth1Delta = briEnd - briStart;
    }
  }

  const allPaid = items.every((d) => d.balance <= 0.5);
  return {
    months: allPaid ? month : maxMonths,
    capped: !allPaid,
    totalInterest: Math.round(totalInterest),
    totalMonthlyBudget: Math.round(totalBudget),
    baseRequired: Math.round(baseRequired),
    briStalled: briMonth1Delta >= 0 && items.some((d) => d.id === 'cc-bri' && d.startBalance > 0),
    briMonth1Delta: Math.round(briMonth1Delta),
    month1Payments: items.map((d) => ({
      id: d.id,
      name: d.name,
      type: d.type,
      required: Math.round(d.month1Req),
      paid: Math.round(d.month1Paid),
      extra: Math.max(0, Math.round(d.month1Paid - d.month1Req)),
      paidOffMonth1: d.paidOffMonth === 1
    })),
    timeline: items.map((d) => ({
      id: d.id,
      name: d.name,
      type: d.type,
      startBalance: d.startBalance,
      remainingAtCap: Math.round(d.balance),
      paidOffMonth: d.paidOffMonth,
      interestPaid: Math.round(d.interestPaid)
    }))
  };
}

export function simulateDebtPayoff(debts, opts = {}) {
  const current = runSimulation(debts, opts);
  const baseline = runSimulation(debts, { ...opts, extraMonthly: 0 });
  const noBriOps = opts.briOpsMonthly > 0
    ? runSimulation(debts, { ...opts, briOpsMonthly: 0 })
    : null;

  return {
    ...current,
    baselineMonths: baseline.months,
    baselineCapped: baseline.capped,
    monthsSaved: Math.max(0, baseline.months - current.months),
    interestSaved: Math.max(0, baseline.totalInterest - current.totalInterest),
    noBriOpsComparison: noBriOps
      ? {
          months: noBriOps.months,
          monthsSaved: Math.max(0, current.months - noBriOps.months),
          interestSaved: Math.max(0, current.totalInterest - noBriOps.totalInterest)
        }
      : null
  };
}

export function analyzeCreditCards(debts) {
  return (debts || [])
    .filter((d) => d.type === 'cc')
    .map((d) => {
      const limit = Math.max(0, Number(d.limit) || 0);
      const balance = Math.max(0, Number(d.balance) || 0);
      const leftLimit = Math.max(0, limit - balance);
      const utilPct = limit > 0 ? (balance / limit) * 100 : 0;
      const statement = Number(d.statement) || 0;
      const minPay = Math.max(0, Number(d.minPay) || 0);
      // Grace period stays active only when last statement is paid in full / overpayment (<= 0) and minPay === 0
      const isGraceActive = statement <= 0 && minPay === 0;
      const status = (utilPct >= 80 || !isGraceActive) ? 'stop' : (utilPct >= 30 ? 'caution' : 'safe');
      const statementDay = d.statementDay || (d.id === 'cc-mega' ? 22 : (d.id === 'cc-bri' ? 15 : 15));
      const bestSwipeDay = (statementDay % 31) + 1;
      return {
        id: d.id,
        name: d.name,
        balance,
        limit,
        leftLimit,
        utilPct,
        isGraceActive,
        status,
        statementDay,
        bestSwipeDay
      };
    });
}

export function recommendPaymentMethod({ amount = 0, isReimburse = false } = {}, debts = [], safeCash = 0) {
  const amt = Math.max(0, Number(amount) || 0);
  const cards = analyzeCreditCards(debts);
  const safeCard = cards.find((c) => c.status === 'safe' && c.leftLimit >= amt + 50000) || null;
  const tightCards = cards.filter((c) => amt > 0 && c.leftLimit < amt);

  if (amt > 0 && !isReimburse && amt <= safeCash) {
    return { mode: 'debit', card: null, tightCards, reasonKey: 'debts.adviseDebit' };
  }
  if (amt > 0 && safeCard) {
    return {
      mode: 'cc-safe',
      card: safeCard,
      tightCards,
      reasonKey: isReimburse ? 'debts.adviseCcReimburse' : 'debts.adviseCcBridge'
    };
  }
  if (amt > 0 && amt > safeCash) {
    return { mode: 'hold', card: null, tightCards, reasonKey: 'debts.adviseHold' };
  }
  return { mode: 'debit', card: safeCard, tightCards: [], reasonKey: 'debts.adviseDefault' };
}

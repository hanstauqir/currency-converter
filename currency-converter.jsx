import React, { useState, useEffect, useCallback } from "react";
import { ArrowUpDown, TrendingUp, RefreshCw, Search, Star } from "lucide-react";

const CURRENCIES = [
  { code: "USD", name: "US Dollar", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
  { code: "PKR", name: "Pakistani Rupee", flag: "🇵🇰" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
  { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
  { code: "CHF", name: "Swiss Franc", flag: "🇨🇭" },
  { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
  { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬" },
  { code: "HKD", name: "Hong Kong Dollar", flag: "🇭🇰" },
  { code: "NZD", name: "New Zealand Dollar", flag: "🇳🇿" },
  { code: "KRW", name: "South Korean Won", flag: "🇰🇷" },
  { code: "TRY", name: "Turkish Lira", flag: "🇹🇷" },
  { code: "BRL", name: "Brazilian Real", flag: "🇧🇷" },
  { code: "ZAR", name: "South African Rand", flag: "🇿🇦" },
  { code: "MXN", name: "Mexican Peso", flag: "🇲🇽" },
  { code: "SEK", name: "Swedish Krona", flag: "🇸🇪" },
  { code: "NOK", name: "Norwegian Krone", flag: "🇳🇴" },
  { code: "RUB", name: "Russian Ruble", flag: "🇷🇺" },
  { code: "EGP", name: "Egyptian Pound", flag: "🇪🇬" },
  { code: "THB", name: "Thai Baht", flag: "🇹🇭" },
  { code: "MYR", name: "Malaysian Ringgit", flag: "🇲🇾" },
  { code: "IDR", name: "Indonesian Rupiah", flag: "🇮🇩" },
  { code: "PHP", name: "Philippine Peso", flag: "🇵🇭" },
];

// Static fallback rates (relative to USD) used if network fails
const FALLBACK_RATES = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, PKR: 278.5, INR: 83.2,
  CNY: 7.24, AUD: 1.52, CAD: 1.36, CHF: 0.88, AED: 3.67, SAR: 3.75,
  SGD: 1.34, HKD: 7.82, NZD: 1.64, KRW: 1335, TRY: 32.1, BRL: 4.95,
  ZAR: 18.6, MXN: 17.1, SEK: 10.4, NOK: 10.6, RUB: 91.2, EGP: 47.8,
  THB: 35.6, MYR: 4.68, IDR: 15750, PHP: 56.2,
};

function CurrencySelect({ value, onChange, label, exclude }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const current = CURRENCIES.find((c) => c.code === value);

  const filtered = CURRENCIES.filter(
    (c) =>
      c.code !== exclude &&
      (c.code.toLowerCase().includes(search.toLowerCase()) ||
        c.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="relative">
      <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-2 font-medium">
        {label}
      </div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-2xl transition-all group"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{current?.flag}</span>
          <div className="text-left">
            <div className="font-serif text-lg text-stone-900 leading-none">
              {current?.code}
            </div>
            <div className="text-xs text-stone-500 mt-1">{current?.name}</div>
          </div>
        </div>
        <ArrowUpDown className="w-4 h-4 text-stone-400 rotate-90 group-hover:text-stone-700 transition-colors" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => {
              setOpen(false);
              setSearch("");
            }}
          />
          <div className="absolute z-20 mt-2 w-full bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-3 border-b border-stone-100">
              <div className="flex items-center gap-2 px-3 py-2 bg-stone-50 rounded-xl">
                <Search className="w-4 h-4 text-stone-400" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search currency..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent outline-none text-sm flex-1 text-stone-900 placeholder:text-stone-400"
                />
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-stone-400">
                  No currencies match
                </div>
              ) : (
                filtered.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => {
                      onChange(c.code);
                      setOpen(false);
                      setSearch("");
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-stone-50 transition-colors text-left ${
                      c.code === value ? "bg-amber-50" : ""
                    }`}
                  >
                    <span className="text-xl">{c.flag}</span>
                    <div className="flex-1">
                      <div className="font-serif text-sm text-stone-900">
                        {c.code}
                      </div>
                      <div className="text-xs text-stone-500">{c.name}</div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [usingFallback, setUsingFallback] = useState(true);
  const [error, setError] = useState(null);

  const fetchRates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "https://api.exchangerate-api.com/v4/latest/USD"
      );
      if (!res.ok) throw new Error("network");
      const data = await res.json();
      setRates(data.rates);
      setLastUpdated(new Date());
      setUsingFallback(false);
    } catch (e) {
      setError("Live rates unavailable — using approximate rates");
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  const numAmount = parseFloat(amount) || 0;
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  const converted = (numAmount / fromRate) * toRate;
  const singleRate = toRate / fromRate;

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const formatNumber = (n, max = 2) =>
    new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: max,
    }).format(n);

  const quickAmounts = [10, 100, 500, 1000];

  return (
    <div
      className="min-h-screen w-full p-6 flex items-center justify-center relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at top left, #fef3c7 0%, #fefce8 30%, #fafaf9 70%)",
        fontFamily: "'Fraunces', Georgia, serif",
      }}
    >
      {/* Decorative grain texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative circle */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-amber-200/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-orange-200/20 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-900/5 border border-stone-900/10 rounded-full text-[10px] uppercase tracking-[0.25em] text-stone-700 mb-4">
            <Star className="w-3 h-3 fill-amber-500 stroke-amber-500" />
            Live Exchange
          </div>
          <h1
            className="text-4xl text-stone-900 leading-tight"
            style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 300, fontStyle: "italic" }}
          >
            Currency
            <span className="font-medium not-italic"> Converter</span>
          </h1>
          <p
            className="text-sm text-stone-500 mt-2"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Convert between {CURRENCIES.length} world currencies
          </p>
        </div>

        {/* Main card */}
        <div className="bg-white/80 backdrop-blur-xl border border-stone-200/80 rounded-3xl p-6 shadow-xl shadow-stone-900/5">
          {/* Amount input */}
          <div className="mb-5">
            <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-2 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
              Amount
            </div>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-4 py-4 text-3xl font-serif text-stone-900 outline-none focus:border-amber-400 focus:bg-white transition-all"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-stone-400 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                {from}
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              {quickAmounts.map((q) => (
                <button
                  key={q}
                  onClick={() => setAmount(String(q))}
                  className="flex-1 py-1.5 text-xs font-medium text-stone-600 bg-stone-100 hover:bg-amber-100 hover:text-amber-900 rounded-lg transition-all"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Currency selectors with swap */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <CurrencySelect
                value={from}
                onChange={setFrom}
                label="From"
                exclude={to}
              />
              <CurrencySelect
                value={to}
                onChange={setTo}
                label="To"
                exclude={from}
              />
            </div>
            <button
              onClick={swap}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mt-3 w-9 h-9 bg-stone-900 hover:bg-amber-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all hover:rotate-180 hover:scale-110"
              aria-label="Swap currencies"
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
          </div>

          {/* Result */}
          <div className="mt-6 p-5 bg-gradient-to-br from-stone-900 to-stone-800 rounded-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl" />
            <div className="relative">
              <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400 mb-1 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                Converted Amount
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span
                  className="text-4xl font-light tracking-tight"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  {formatNumber(converted, converted < 1 ? 4 : 2)}
                </span>
                <span className="text-base text-stone-400 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {to}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3 text-xs text-stone-400" style={{ fontFamily: "'Inter', sans-serif" }}>
                <TrendingUp className="w-3 h-3" />
                <span>
                  1 {from} = {formatNumber(singleRate, 4)} {to}
                </span>
              </div>
            </div>
          </div>

          {/* Footer status */}
          <div className="mt-5 flex items-center justify-between text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
            <div className="text-stone-500">
              {loading ? (
                <span className="flex items-center gap-1.5">
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Updating...
                </span>
              ) : usingFallback ? (
                <span className="text-amber-700">≈ Approximate rates</span>
              ) : lastUpdated ? (
                <span>
                  Updated{" "}
                  {lastUpdated.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              ) : (
                "—"
              )}
            </div>
            <button
              onClick={fetchRates}
              disabled={loading}
              className="flex items-center gap-1.5 text-stone-600 hover:text-stone-900 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>

          {error && (
            <div className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              {error}
            </div>
          )}
        </div>

        <p
          className="text-center text-[10px] text-stone-400 mt-4 uppercase tracking-[0.2em]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          For reference only · Not financial advice
        </p>
      </div>

      {/* Load fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,500;1,300&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}

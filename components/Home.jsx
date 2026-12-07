import CoinsTable from "./CoinsTable";

export default function Home({ coins }) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="text-3xl font-bold text-slate-900">
          Crypto Market Tracker
        </h1>

        <p className="mt-2 mb-6 text-slate-600">
          Top 20 cryptocurrencies by market capitalization.
        </p>

        <CoinsTable coins={coins} />

        <p className="mt-4 text-sm text-slate-500">
          Market data provided by CoinGecko.
        </p>
      </div>
    </main>
  );
}
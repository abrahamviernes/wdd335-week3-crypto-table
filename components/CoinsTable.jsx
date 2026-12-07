import Image from "next/image";

export default function CoinsTable({ coins }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left">Asset</th>
            <th className="px-4 py-3 text-right">Current Price</th>
            <th className="px-4 py-3 text-right">24h Change</th>
          </tr>
        </thead>

        <tbody>
          {coins.slice(0, 20).map((coin) => (
            <tr
              key={coin.id}
              className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Image
                    src={coin.image}
                    alt={coin.name}
                    width={24}
                    height={24}
                  />

                  <div>
                    <p className="font-semibold text-slate-900">
                      {coin.name}
                    </p>
                    <p className="text-xs uppercase text-slate-500">
                      {coin.symbol}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-4 py-3 text-right tabular-nums text-slate-900">
                {coin.current_price.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 8,
                })}
              </td>

              <td
                className={`px-4 py-3 text-right font-medium tabular-nums ${
                  coin.price_change_percentage_24h > 0
                    ? "text-green-600"
                    : coin.price_change_percentage_24h < 0
                    ? "text-red-600"
                    : "text-slate-500"
                }`}
              >
                {coin.price_change_percentage_24h == null
                  ? "N/A"
                  : `${coin.price_change_percentage_24h > 0 ? "+" : ""}${coin.price_change_percentage_24h.toFixed(2)}%`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
"use client"

import Image from "next/image"
import { Line, LineChart } from "recharts"

import Card from "./Card"
import { Product } from "../types/overview"

export default function TopProducts({ data }: { data: Product[] }) {
  return (
    <Card title="Top Returned Products" className="xl:col-span-2">
      <div className="overflow-x-auto">
        <table className="w-full text-center text-sm">
          <thead className="bg-silver text-primary">
            <tr>
              {["Product", "Number of Returns", "Return Rate (%)", "Trend"].map((head) => (
                <th key={head} className="p-3 font-medium">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-silver text-gray-dim">
            {data.map((product) => (
              <tr key={	product.product_id}>
                <td className="p-2">
                  <div className="flex items-center justify-center gap-3">
                    <Image src={product.product_image} alt="" width={28} height={28} unoptimized />
                 { product.product_name}
                  </div>
                </td>
                <td>{product.number_of_returns}</td>
                <td>{product.return_rate}%</td>
                <td className="text-secondary">
                  <LineChart width={80} height={32} data={product.trend.map((value) => ({ value }))} className="mx-auto">
                    <Line type="monotone" dataKey="value" stroke="currentColor" dot={false} />
                  </LineChart>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
import type { ReactNode } from "react"
import "./globals.css"
import NextTopLoader from "nextjs-toploader"
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}
        <NextTopLoader />
      </body>
    </html>
  )
}
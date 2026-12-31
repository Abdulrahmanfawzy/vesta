import type { ReactNode } from "react"
import "./globals.css"
import NextTopLoader from "nextjs-toploader"
import Providers from "./providers"
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <Providers>
 <body>{children}
        <NextTopLoader />
      </body>
      </Providers>
     
    </html>
  )
}
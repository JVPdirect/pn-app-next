import '../src/styles/globals.css'

export const metadata = {
  title: 'pn-app',
  description: 'ProsatioN Platform',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}

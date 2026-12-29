import { useAsyncList } from "@chakra-ui/react"
import * as React from "react"
import { createRoot } from "react-dom/client"

function List({ report }: { report: (message: string) => void }) {
  const list = useAsyncList<string>({
    async load({ cursor, signal }) {
      if (!cursor) return { items: ["Apple"], cursor: "2" }
      report("Page 2 pending")
      signal.addEventListener("abort", () => report("Page 2 aborted"))
      return new Promise<never>(() => {})
    },
  })

  return (
    <button disabled={!list.hasMore || list.loading} onClick={list.loadMore}>
      Load more
    </button>
  )
}

function App() {
  const [visible, setVisible] = React.useState(true)
  const [message, report] = React.useState("Ready")
  return (
    <>
      {visible && <List report={report} />}
      <button disabled={message !== "Page 2 pending" || !visible} onClick={() => setVisible(false)}>
        Unmount list
      </button>
      <output>{message}</output>
    </>
  )
}

createRoot(document.getElementById("root")!).render(<App />)

import View from "./view"

export function generateStaticParams() {
  return [{ orderId: "ORD-ABC123" }, { orderId: "ORD-001" }, { orderId: "ORD-002" }, { orderId: "ORD-003" }, { orderId: "ORD-004" }, { orderId: "ORD-005" }, { orderId: "ORD-006" }]
}

export default function Page() {
  return <View />
}

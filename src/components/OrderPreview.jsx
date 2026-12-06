import { Box, Layers3 } from 'lucide-react'

const stages = [
  { name: 'Received', order: 'Sample kit', id: '1042' },
  { name: 'Packing', order: 'Studio bundle', id: '1041' },
  { name: 'Dispatched', order: 'Refill pack', id: '1040' },
]

export function OrderPreview() {
  return (
    <div className="order-preview" aria-hidden="true">
      <div className="order-brand"><Layers3 size={14} /> Relay Desk</div>
      <strong>Order workspace</strong>
      <div className="order-stages">
        {stages.map(({ name, order, id }) => (
          <div key={id}>
            <b>{name}</b>
            <div className="order-ticket"><Box size={14} /><small>#{id}</small><span>{order}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}

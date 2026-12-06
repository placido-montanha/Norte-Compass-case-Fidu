import { useId, useState } from 'react'
import { ui, type RealData } from '../../content/story'
import { scrollToElement } from '../../lib/lenis'
import { Collapse, Toggle } from '../Collapse/Collapse'
import DataCard from './DataCard'

/** Cartões que só aparecem a pedido. */
export default function MoreData({ data, label, className }: { data: RealData[]; label: string; className: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div>
      <Collapse id={id} open={open}>
        <div className={className}>{data.map((d) => <DataCard key={d.url} data={d} reveal={false} />)}</div>
      </Collapse>
      <Toggle
        open={open}
        controls={id}
        label={label}
        closeLabel={ui.close}
        onClick={() => {
          if (open) scrollToElement(document.getElementById(id)!.parentElement!)
          setOpen(!open)
        }}
      />
    </div>
  )
}

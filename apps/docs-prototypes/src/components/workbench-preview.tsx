'use client'

import { Tab, Tabs } from 'fumadocs-ui/components/tabs'
import { useState } from 'react'

export function WorkbenchPreview() {
  const [width, setWidth] = useState(260)
  return (
    <div className="workbench-preview">
      <Tabs items={['Preview', 'Usage']} persist={false}>
        <Tab value="Preview">
          <div className="preview-stage">
            <div className="measurement" style={{ width }}>
              <span className="measure-corner">↔</span>
              <span className="measurement-label">Element size</span>
              <strong>
                {width}
                <span> × 120</span>
              </strong>
              <span className="measurement-unit">CSS pixels</span>
            </div>
          </div>
          <label className="resize-control">
            Adjust example width
            <input
              type="range"
              min="160"
              max="340"
              value={width}
              onChange={(event) => setWidth(Number(event.target.value))}
            />
            <output>{width}px</output>
          </label>
        </Tab>
        <Tab value="Usage">
          <pre className="usage-code">
            <code>{`const ref = useRef<HTMLDivElement>(null)
const { clientWidth, clientHeight } = useElementSize(ref)

return <div ref={ref}>{clientWidth} × {clientHeight}</div>`}</code>
          </pre>
        </Tab>
      </Tabs>
      <p className="preview-note">
        Illustrative UI preview; slider-controlled dimensions, not the package runtime. The
        generated source example below is unchanged.
      </p>
    </div>
  )
}

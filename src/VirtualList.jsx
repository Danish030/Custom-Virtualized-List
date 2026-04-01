import React, { useState } from 'react'

function VirtualList({ items, renderItem, itemHeight, containerHeight = 600 }) {
  const [scrollTop, setScrollTop] = useState(0)
  const totalHeight = items.length * itemHeight;
  const visibleCount = Math.ceil(containerHeight / itemHeight);
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(startIndex + visibleCount -1, items.length - 1);

  const visibleItems = items.slice(startIndex, endIndex + 1);

  const onScroll = (e) => {
    setScrollTop(e.target.scrollTop)
  }

  return (
    <div style={{ height: `${containerHeight}px`, overflowY: 'auto' }}
      onScroll={onScroll}>
      <div style={{ height: `${totalHeight}px`, position: 'relative' }}>
        <div style={{ transform: `translateY(${startIndex * itemHeight}px)` }}>
          {visibleItems.map((item, index) => renderItem(item, startIndex + index))}
        </div>
      </div>
    </div>
  )
}

export default VirtualList
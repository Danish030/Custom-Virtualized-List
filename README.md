# Custom Virtualized List

A high-performance React implementation of a virtualized list designed to render large datasets efficiently by only rendering items currently visible in the viewport.

## Features

- **Efficient Rendering**: Uses a "windowing" technique to maintain a constant number of DOM nodes regardless of list size.
- **Smooth Performance**: Utilizes CSS transforms for positioning to ensure 60fps scrolling.
- **Dynamic Configuration**: Easily adjustable item height and container dimensions.
- **Lightweight**: Zero external dependencies, built with pure React hooks.

## Installation

```bash
npm install
```

## Usage

```jsx
import VirtualList from './components/VirtualList';

const items = Array.from({ length: 10000 }, (_, i) => ({ id: i, name: `Item ${i}` }));

function App() {
  return (
    <VirtualList
      items={items}
      itemHeight={50}
      containerHeight={600}
      renderItem={(item) => <div key={item.id}>{item.name}</div>}
    />
  );
}
```

## Technical Implementation

- **Scroll Tracking**: Monitors the `scrollTop` of the container to calculate the `startIndex`.
- **Range Calculation**: Dynamically slices the data array based on the container height and item height.
- **Transform Logic**: Uses `translateY` to position items correctly within the scrollable area, avoiding expensive layout shifts.
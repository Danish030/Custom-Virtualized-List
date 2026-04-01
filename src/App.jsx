
import './App.css'
import VirtualList from './VirtualList'

function App() {
  const itemHeight = 40;
  const items = Array.from({ length: 10000 }, (_, index) => ({
    id: index + 1,
    name: `Item ${index + 1}`,
  }));

  const renderItem = (item, index) => (
    <div key={item.id} style={{
      padding: '10px', borderBottom: '1px solid #ccc',
      height: `${itemHeight}px`,
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      <div style={{
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        backgroundColor: '#007bff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px',
        fontWeight: 'bold'
      }}>
        {item.id}
      </div>
      <div>
        <div style={{ fontWeight: 'bold' }}>{item.name}</div>
        <div style={{ fontSize: '12px', color: '#666' }}>contact@example.com</div>
      </div>
    </div>
  )

  return (
    <>
      <h1>Custom virtualized List</h1>
      <VirtualList
        items={items}
        renderItem={renderItem}
        itemHeight={itemHeight}
      />
    </>
  )
}

export default App

import React from 'react'
import './App.css';
import CommingStar from './CommingStar';

const Star = React.lazy(() => import("./assets/star.jpg"));

function App() {
  return (
    <div style={{
      height: "100vh"
    }}>
      <CommingStar />
    </div>
  )
}

export default App

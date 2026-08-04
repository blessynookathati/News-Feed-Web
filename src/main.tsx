import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { reportVitals } from './reportVitals'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

reportVitals(metric => {
  console.table({
    Metric: metric.name,
    Value: metric.value.toFixed(2),
    Rating: metric.rating.toUpperCase()
  });
});


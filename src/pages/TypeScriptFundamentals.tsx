import React from 'react';
import { Car } from '../ts-fundamentals/vehicle';

const TypeScriptFundamentals: React.FC = () => {
  const myCar = new Car('Toyota', 'Camry', 2023);

  return (
    <div style={{ padding: 20 }}>
      <h2>TypeScript Fundamentals — Vehicle Interface & Car Class</h2>
      
      <section style={{ marginTop: 12 }}>
        <h3>Vehicle Information</h3>
        <p><strong>Make:</strong> {myCar.make}</p>
        <p><strong>Model:</strong> {myCar.model}</p>
        <p><strong>Year:</strong> {myCar.year}</p>
        <p><strong>Info:</strong> {myCar.getInfo()}</p>
      </section>

      <section style={{ marginTop: 12 }}>
        <h3>Car Engine Method</h3>
        <button onClick={() => myCar.start()}>
          Start Engine
        </button>
        <p style={{ marginTop: 8, color: '#555' }}>
          Click the button above and check the browser console for output.
        </p>
      </section>

      <section style={{ marginTop: 12, padding: 12, backgroundColor: '#f5f5f5', borderRadius: 4 }}>
        <h4>Code Details</h4>
        <pre style={{ overflow: 'auto' }}>
{`interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements Vehicle {
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log('Car engine started');
  }
}`}
        </pre>
      </section>
    </div>
  );
};

export default TypeScriptFundamentals;

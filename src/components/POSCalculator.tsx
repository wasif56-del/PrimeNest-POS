import { useState } from 'react';
import { Button } from './ui/button';
import { Delete } from 'lucide-react';

export function POSCalculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op: string) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        return a / b;
      default:
        return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length === 1) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  return (
    <div className="space-y-3">
      {/* Display */}
      <div className="bg-gray-900 text-white p-4 rounded-lg">
        <div className="text-right">
          {operation && previousValue !== null && (
            <div className="text-sm text-gray-400">
              {previousValue} {operation}
            </div>
          )}
          <div className="text-2xl font-bold">{display}</div>
        </div>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {/* Row 1 */}
        <Button
          variant="outline"
          className="h-12 bg-red-50 hover:bg-red-100"
          onClick={handleClear}
        >
          C
        </Button>
        <Button
          variant="outline"
          className="h-12"
          onClick={handleBackspace}
        >
          <Delete className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          className="h-12 bg-blue-50"
          onClick={() => handleOperation('÷')}
        >
          ÷
        </Button>
        <Button
          variant="outline"
          className="h-12 bg-blue-50"
          onClick={() => handleOperation('×')}
        >
          ×
        </Button>

        {/* Row 2 */}
        <Button variant="outline" className="h-12" onClick={() => handleNumber('7')}>
          7
        </Button>
        <Button variant="outline" className="h-12" onClick={() => handleNumber('8')}>
          8
        </Button>
        <Button variant="outline" className="h-12" onClick={() => handleNumber('9')}>
          9
        </Button>
        <Button
          variant="outline"
          className="h-12 bg-blue-50"
          onClick={() => handleOperation('-')}
        >
          −
        </Button>

        {/* Row 3 */}
        <Button variant="outline" className="h-12" onClick={() => handleNumber('4')}>
          4
        </Button>
        <Button variant="outline" className="h-12" onClick={() => handleNumber('5')}>
          5
        </Button>
        <Button variant="outline" className="h-12" onClick={() => handleNumber('6')}>
          6
        </Button>
        <Button
          variant="outline"
          className="h-12 bg-blue-50"
          onClick={() => handleOperation('+')}
        >
          +
        </Button>

        {/* Row 4 */}
        <Button variant="outline" className="h-12" onClick={() => handleNumber('1')}>
          1
        </Button>
        <Button variant="outline" className="h-12" onClick={() => handleNumber('2')}>
          2
        </Button>
        <Button variant="outline" className="h-12" onClick={() => handleNumber('3')}>
          3
        </Button>
        <Button
          className="h-12 row-span-2 bg-green-600 hover:bg-green-700"
          onClick={handleEquals}
        >
          =
        </Button>

        {/* Row 5 */}
        <Button
          variant="outline"
          className="h-12 col-span-2"
          onClick={() => handleNumber('0')}
        >
          0
        </Button>
        <Button variant="outline" className="h-12" onClick={handleDecimal}>
          .
        </Button>
      </div>
    </div>
  );
}

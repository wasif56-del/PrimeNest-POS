import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Scan, Keyboard, CheckCircle2, Info } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
}

export function BarcodeScanner({ onScan }: BarcodeScannerProps) {
  const [barcode, setBarcode] = useState('');
  const [scannedCodes, setScannedCodes] = useState<{ code: string; time: Date }[]>([]);
  const [lastScanSuccess, setLastScanSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (lastScanSuccess) {
      const timer = setTimeout(() => setLastScanSuccess(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [lastScanSuccess]);

  const handleScan = () => {
    if (barcode.trim()) {
      onScan(barcode.trim());
      setScannedCodes((prev) => [
        { code: barcode.trim(), time: new Date() },
        ...prev.slice(0, 9), // Keep last 10 scans
      ]);
      setBarcode('');
      setLastScanSuccess(true);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleScan();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Scan className="w-6 h-6 text-blue-600" />
            </div>
            Barcode Scanner
          </CardTitle>
          <CardDescription className="text-base">
            Scan products to quickly add them to cart
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Product Barcode</label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Input
                  ref={inputRef}
                  type="text"
                  placeholder="Scan barcode or type manually..."
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="text-lg h-14 pl-12 font-mono"
                />
                <Scan className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <Button 
                onClick={handleScan} 
                disabled={!barcode.trim()}
                className="h-14 px-6"
                size="lg"
              >
                <Keyboard className="w-5 h-5 mr-2" />
                Add
              </Button>
            </div>
          </div>

          {lastScanSuccess && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Product scanned successfully!
              </AlertDescription>
            </Alert>
          )}

          <Alert className="bg-blue-50 border-blue-200">
            <Info className="h-5 w-5 text-blue-600" />
            <AlertDescription className="text-blue-900">
              <p className="font-medium mb-2">How to use the scanner:</p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Connect a USB barcode scanner to your device</li>
                <li>Click the input field and scan products</li>
                <li>Products will be added to cart automatically</li>
                <li>Or type the barcode manually and press Enter</li>
              </ul>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Recent Scans</CardTitle>
          <CardDescription className="text-base">Last 10 scanned barcodes</CardDescription>
        </CardHeader>
        <CardContent>
          {scannedCodes.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scan className="w-10 h-10 text-gray-300" />
              </div>
              <p className="text-gray-500 font-medium mb-1">No scans yet</p>
              <p className="text-sm text-gray-400">Start scanning products</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {scannedCodes.map((scan, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Scan className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-mono font-medium">{scan.code}</p>
                      <p className="text-xs text-gray-500">
                        {scan.time.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onScan(scan.code)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Scan Again
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useOrderStore } from '@/store/useOrderStore';
import { ChefHat } from 'lucide-react';

interface WelcomeProps {
  onStart: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  const [selectedTable, setSelectedTable] = useState<string>('');
  const setTableNumber = useOrderStore((state) => state.setTableNumber);

  const handleStart = () => {
    if (selectedTable) {
      setTableNumber(parseInt(selectedTable));
      onStart();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-6">
      <div className="max-w-lg w-full space-y-8 animate-fade-in">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <ChefHat className="w-12 h-12 text-primary-foreground" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold text-foreground">
            Welcome to <span className="text-primary">Bella Vista</span>
          </h1>
          
          <p className="text-xl text-muted-foreground">
            Fresh ingredients, made to order
          </p>
        </div>

        <div className="bg-card rounded-xl shadow-card p-8 space-y-6">
          <div className="space-y-3">
            <label htmlFor="table-select" className="text-lg font-medium text-foreground">
              Select Your Table Number
            </label>
            <Select value={selectedTable} onValueChange={setSelectedTable}>
              <SelectTrigger 
                id="table-select" 
                className="w-full h-14 text-lg"
              >
                <SelectValue placeholder="Choose a table..." />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 20 }, (_, i) => i + 1).map((table) => (
                  <SelectItem 
                    key={table} 
                    value={table.toString()}
                    className="text-lg py-3"
                  >
                    Table {table}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleStart}
            disabled={!selectedTable}
            variant="touch"
            size="xl"
            className="w-full"
          >
            Start Ordering
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Touch-friendly interface designed for easy ordering
        </p>
      </div>
    </div>
  );
};
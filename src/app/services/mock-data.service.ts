import { Injectable } from '@angular/core';

export interface GridData {
  id: number;
  name: string;
  value: number;
}

@Injectable({
  providedIn: 'root'
})
export class MockDataService {

  generateGridData(count: number = 100): GridData[] {
    const data: GridData[] = [];
    for (let i = 1; i <= count; i++) {
      data.push({
        id: i,
        name: `Item ${i}`,
        value: Math.floor(Math.random() * 1000)
      });
    }
    return data;
  }

  generateRandomValue(): number {
    return Math.floor(Math.random() * 1000);
  }

  generateRandomName(prefix: string = 'Item'): string {
    return `${prefix} ${Math.floor(Math.random() * 10000)}`;
  }
}

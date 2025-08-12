export interface SteelSection {
  id: string;
  name: string;
  type: 'PFC' | 'SHS' | 'RHS' | 'UB' | 'UC';
  weightKgPerM: number;
}

export interface TimberPiece {
  id: string;
  width: number;
  depth: number;
  length: number;
}

export interface Assembly {
  id: string;
  steelRef: string;
  steelSection: SteelSection;
  steelLength: number;
  timberPieces: TimberPiece[];
  totalWeight: number;
}

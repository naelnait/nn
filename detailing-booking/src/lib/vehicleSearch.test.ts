import { describe, expect, it } from 'vitest';
import { certainVehicle, searchVehicles } from './vehicleSearch';

const first = (t: string) => searchVehicles(t)[0]?.label;

describe('recherche du véhicule en un seul champ', () => {
  it('trouve par modèle seul', () => {
    expect(first('208')).toBe('Peugeot 208');
    expect(first('clio')).toBe('Renault Clio');
    expect(first('duster')).toBe('Dacia Duster');
  });
  it('trouve par marque et modèle, avec finition', () => {
    expect(first('peugeot 3008')).toBe('Peugeot 3008');
    expect(first('golf 7 gti')).toBe('Volkswagen Golf');
    expect(first('Mercedes A 180')).toBe('Mercedes Classe A');
  });
  it('ne valide seul que ce qui est certain', () => {
    expect(certainVehicle('208')?.model).toBe('208');
    expect(certainVehicle('peugeot')).toBeNull();
    expect(certainVehicle('zzz')).toBeNull();
  });
});

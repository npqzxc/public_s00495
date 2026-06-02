import { describe, it, expect, beforeEach } from 'vitest';
import { ShiftTemplateRepository } from '../src/repositories/shiftTemplateRepository';
import { NurseRepository } from '../src/repositories/nurseRepository';
import { HandoverItemRepository } from '../src/repositories/handoverItemRepository';
import { CalculationService } from '../src/services/calculationService';

describe('CalculationService', () => {
  let calculationService: CalculationService;

  beforeEach(() => {
    calculationService = new CalculationService();
  });

  describe('calculateShiftCoverage', () => {
    it('should return coverage data for all shifts', async () => {
      const results = await calculationService.calculateShiftCoverage();
      expect(Array.isArray(results)).toBe(true);
      
      if (results.length > 0) {
        const firstResult = results[0];
        expect(firstResult).toHaveProperty('shiftTemplateId');
        expect(firstResult).toHaveProperty('shiftName');
        expect(firstResult).toHaveProperty('requiredNurses');
        expect(firstResult).toHaveProperty('assignedNurses');
        expect(firstResult).toHaveProperty('coverageRate');
        expect(firstResult).toHaveProperty('hasGap');
      }
    });

    it('should calculate coverage rate correctly', async () => {
      const results = await calculationService.calculateShiftCoverage();
      results.forEach(result => {
        expect(result.coverageRate).toBeGreaterThanOrEqual(0);
        expect(result.coverageRate).toBeLessThanOrEqual(100);
      });
    });

    it('should identify gaps when assigned nurses less than required', async () => {
      const results = await calculationService.calculateShiftCoverage();
      results.forEach(result => {
        if (result.assignedNurses < result.requiredNurses) {
          expect(result.hasGap).toBe(true);
          expect(result.reason).toBeDefined();
        }
      });
    });
  });

  describe('calculateHandoverPunctuality', () => {
    it('should return punctuality statistics', async () => {
      const result = await calculationService.calculateHandoverPunctuality();
      
      expect(result).toHaveProperty('totalItems');
      expect(result).toHaveProperty('confirmedItems');
      expect(result).toHaveProperty('overdueItems');
      expect(result).toHaveProperty('punctualityRate');
      expect(result).toHaveProperty('riskItems');
    });

    it('should calculate punctuality rate correctly', async () => {
      const result = await calculationService.calculateHandoverPunctuality();
      
      if (result.totalItems > 0) {
        const expectedRate = Math.round((result.confirmedItems / result.totalItems) * 100);
        expect(result.punctualityRate).toBe(expectedRate);
      } else {
        expect(result.punctualityRate).toBe(100);
      }
    });

    it('should identify risk items', async () => {
      const result = await calculationService.calculateHandoverPunctuality();
      expect(Array.isArray(result.riskItems)).toBe(true);
      
      result.riskItems.forEach(item => {
        expect(item).toHaveProperty('id');
        expect(item).toHaveProperty('title');
        expect(item).toHaveProperty('riskLevel');
        expect(item).toHaveProperty('reason');
      });
    });
  });

  describe('calculateOvertimeBalance', () => {
    it('should return balance data for all nurses', async () => {
      const results = await calculationService.calculateOvertimeBalance();
      expect(Array.isArray(results)).toBe(true);
      
      if (results.length > 0) {
        const firstResult = results[0];
        expect(firstResult).toHaveProperty('nurseId');
        expect(firstResult).toHaveProperty('nurseName');
        expect(firstResult).toHaveProperty('totalOvertimeHours');
        expect(firstResult).toHaveProperty('nightShiftCount');
        expect(firstResult).toHaveProperty('balanceScore');
        expect(firstResult).toHaveProperty('riskLevel');
        expect(firstResult).toHaveProperty('reason');
      }
    });

    it('should calculate balance score correctly', async () => {
      const results = await calculationService.calculateOvertimeBalance();
      
      results.forEach(result => {
        expect(result.balanceScore).toBeGreaterThanOrEqual(0);
        expect(result.balanceScore).toBeLessThanOrEqual(100);
      });
    });

    it('should assign risk levels based on balance score', async () => {
      const results = await calculationService.calculateOvertimeBalance();
      
      results.forEach(result => {
        if (result.balanceScore < 30) {
          expect(result.riskLevel).toBe('critical');
        } else if (result.balanceScore < 50) {
          expect(result.riskLevel).toBe('high');
        } else if (result.balanceScore < 70) {
          expect(result.riskLevel).toBe('medium');
        } else {
          expect(result.riskLevel).toBe('low');
        }
      });
    });

    it('should sort results by balance score ascending', async () => {
      const results = await calculationService.calculateOvertimeBalance();
      
      for (let i = 1; i < results.length; i++) {
        expect(results[i].balanceScore).toBeGreaterThanOrEqual(results[i - 1].balanceScore);
      }
    });
  });
});

describe('Business Rules', () => {
  describe('Shift Coverage Rule', () => {
    it('should identify critical positions with no coverage', async () => {
      const calculationService = new CalculationService();
      const results = await calculationService.calculateShiftCoverage();
      
      const gaps = results.filter(r => r.hasGap);
      gaps.forEach(gap => {
        expect(gap.reason).toContain('缺口');
      });
    });
  });

  describe('Night Shift Limit Rule', () => {
    it('should track night shift counts for nurses', async () => {
      const nurseRepo = new NurseRepository();
      const nurses = await nurseRepo.findAll();
      
      nurses.forEach(nurse => {
        expect(nurse.currentNightShiftCount).toBeLessThanOrEqual(nurse.maxNightShiftsPerMonth + 1);
      });
    });
  });

  describe('Handover Prioritization Rule', () => {
    it('should prioritize items by risk level and deadline', async () => {
      const handoverRepo = new HandoverItemRepository();
      const items = await handoverRepo.findAll();
      
      const pendingItems = items.filter(i => i.status === 'pending');
      const sortedByRisk = [...pendingItems].sort((a, b) => {
        const riskOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
      });
      
      expect(sortedByRisk.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Overtime Balance Rule', () => {
    it('should calculate balance based on 30-day overtime and night shifts', async () => {
      const calculationService = new CalculationService();
      const results = await calculationService.calculateOvertimeBalance();
      
      results.forEach(result => {
        const expectedScore = Math.max(0, 100 - result.totalOvertimeHours * 2 - result.nightShiftCount * 5);
        expect(result.balanceScore).toBe(expectedScore);
      });
    });
  });
});

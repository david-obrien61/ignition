import { useState, useEffect, useMemo } from 'react';

export const useGhostMath = (partsList = []) => {
  // 1. We use useMemo to calculate the math only when partsList changes
  // This prevents the "infinite loop" by not updating state inside useEffect
  const ghostData = useMemo(() => {
    let cores = 0;
    let leakage = 0;

    partsList.forEach(part => {
      // Core Charges
      if (part.hasCore) cores += part.coreValue || 0;
      
      // Relationship Tax (Target 40% margin)
      const targetMargin = 0.40;
      const actualMargin = (part.sell - part.cost) / part.sell;
      
      if (actualMargin < targetMargin) {
        leakage += (part.sell * targetMargin) - (part.sell - part.cost);
      }
    });

    return {
      totalCores: cores,
      marginLeakage: leakage,
      recoveredProfit: cores + (leakage * 0.8)
    };
  }, [JSON.stringify(partsList)]); // Safety gate: only re-calculate if the data actually changes

  return ghostData;
};
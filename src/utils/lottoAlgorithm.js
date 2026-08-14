/**
 * Lotto Weighted Random Sampling Algorithm
 * 
 * @param {Object} frequencies Map of number (1..45) -> count
 * @param {Array<number>} fixedNumbers Numbers that MUST be in each game (max 5)
 * @param {Array<number>} exclusionNumbers Numbers excluded from sampling (max 10)
 * @param {number} baseWeight Base weight added to each frequency count (default 1)
 * @returns {Array<number>} Sorted 6 unique lotto numbers
 */
export function generateWeightedGame(frequencies = {}, fixedNumbers = [], exclusionNumbers = [], baseWeight = 1) {
  const fixedSet = new Set(fixedNumbers);
  const exclusionSet = new Set(exclusionNumbers);

  const selectedNumbers = new Set(fixedSet);

  // Candidate pool: 1..45 minus fixed and excluded
  const candidates = [];
  const weights = [];

  for (let num = 1; num <= 45; num++) {
    if (!fixedSet.has(num) && !exclusionSet.has(num)) {
      candidates.push(num);
      const count = frequencies[num] || 0;
      const weight = Math.max(0.1, count + baseWeight);
      weights.push(weight);
    }
  }

  // How many more numbers we need to pick
  const needed = 6 - selectedNumbers.size;

  if (needed < 0) {
    throw new Error('고정 번호는 최대 5개까지만 지정할 수 있습니다.');
  }

  if (candidates.length < needed) {
    throw new Error('제외 번호가 너무 많아 6개 번호를 조합할 수 없습니다.');
  }

  // Weighted random sampling without replacement
  const currentCandidates = [...candidates];
  const currentWeights = [...weights];

  for (let i = 0; i < needed; i++) {
    const totalWeight = currentWeights.reduce((sum, w) => sum + w, 0);
    if (totalWeight <= 0) {
      // Fallback: pick randomly if total weight invalid
      const randIdx = Math.floor(Math.random() * currentCandidates.length);
      selectedNumbers.add(currentCandidates[randIdx]);
      currentCandidates.splice(randIdx, 1);
      currentWeights.splice(randIdx, 1);
      continue;
    }

    let randomVal = Math.random() * totalWeight;
    let chosenIdx = 0;

    for (let j = 0; j < currentWeights.length; j++) {
      randomVal -= currentWeights[j];
      if (randomVal <= 0) {
        chosenIdx = j;
        break;
      }
    }

    selectedNumbers.add(currentCandidates[chosenIdx]);
    currentCandidates.splice(chosenIdx, 1);
    currentWeights.splice(chosenIdx, 1);
  }

  // Return sorted numbers ascending
  return Array.from(selectedNumbers).sort((a, b) => a - b);
}

/**
 * Generates 5 Games (A, B, C, D, E)
 */
export function generateFiveGames(frequencies = {}, fixedNumbers = [], exclusionNumbers = [], baseWeight = 1) {
  const gameLabels = ['A', 'B', 'C', 'D', 'E'];
  return gameLabels.map(label => ({
    label,
    numbers: generateWeightedGame(frequencies, fixedNumbers, exclusionNumbers, baseWeight)
  }));
}

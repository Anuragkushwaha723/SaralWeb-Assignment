/**
 * Merge time ranges considering small gaps as continuous
 * @param {Array<[number, number]>} ranges  - List of time ranges [start, end)
 * @param {number} threshold                - Max allowed gap in ms
 * @returns {Array<[number, number]>}       - Merged, sorted, non-overlapping ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Sort by start time first
  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);

  const result = [];
  let current = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = current;
    const [nextStart, nextEnd] = sorted[i];

    // check overlap or small gap
    if (nextStart <= end + threshold) {
      // merge
      current = [start, Math.max(end, nextEnd)];
    } else {
      result.push(current);
      current = sorted[i];
    }
  }

  // push last one
  result.push(current);

  return result;
};

module.exports = {
  mergeTimeRanges
};

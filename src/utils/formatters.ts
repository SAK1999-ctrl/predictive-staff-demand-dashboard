export const formatPercentage = (value: number): string => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value}%`;
};

export const formatMetric = (value: number): string => {
  return value.toString();
};
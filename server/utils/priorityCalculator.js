export const calculatePriority = ({ severity = 0, familySize = 0, vulnerability = 0 }) => {
  const parsedSeverity = Number(severity) || 0;
  const parsedFamilySize = Number(familySize) || 0;
  const parsedVulnerability = Number(vulnerability) || 0;

  return parsedSeverity + parsedFamilySize + parsedVulnerability;
};

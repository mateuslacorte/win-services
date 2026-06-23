'use strict';

function parseServicesOutput(output) {
  const trimmed = output.trim();
  if (!trimmed) {
    return [];
  }

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return [];
  }

  const items = Array.isArray(parsed) ? parsed : [parsed];

  return items
    .filter((item) => item && item.Name)
    .map((item) => ({
      name: item.Name,
      startName: item.StartName ?? '',
    }));
}

module.exports = {
  parseServicesOutput,
};

function yearsBetween(date) {
  const d = new Date(date);
  const now = new Date();
  let years = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) {
    years--;
  }
  return years;
}

function isFlaggedEmployee({ isActive, dateOfJoining }) {
  return Boolean(isActive) && yearsBetween(dateOfJoining) >= 5;
}

module.exports = { yearsBetween, isFlaggedEmployee };

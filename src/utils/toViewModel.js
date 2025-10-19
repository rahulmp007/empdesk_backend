const { yearsBetween, isFlaggedEmployee } = require('./date_utils');

function toViewModel(doc) {
  if (!doc) return null;
  const base = doc.toJSON ? doc.toJSON() : doc;
  return {
    id: base._id,
    name: base.name,
    position: base.position,
    email: base.email || null,
    isActive: base.isActive,
    dateOfJoining: base.dateOfJoining,
    yearsInOrg: yearsBetween(base.dateOfJoining),
    isFlagged: isFlaggedEmployee(base),
  };
}

module.exports = { toViewModel };

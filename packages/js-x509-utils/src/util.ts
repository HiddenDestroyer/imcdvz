// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * util.js
 */

/**
 *
 * @param {Array} oid - ASN.1 object identifier.
 * @param {Object} dict - dictionary to be searched.
 * @returns {string[]} - Returns array of keys that match the oid.
 */
export const getKeyFromOid = (oid: number[], dict: any): string[] => Object.keys(dict).filter(
  (key) => dict[key].oid.toString() === oid.toString()
);

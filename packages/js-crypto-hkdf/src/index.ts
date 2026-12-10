// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * index.js
 */

import * as hkdf from './hkdf';
import * as nist from './nist-concat-kdf';

export const compute = hkdf.compute;
export const nistConcatKdf = nist.nistConcatKdf;

export default {compute, nistConcatKdf};

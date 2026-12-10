// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * index.js
 */

import * as aes from './aes';

export const encrypt = aes.encrypt;
export const decrypt = aes.decrypt;
export const wrapKey = aes.wrapKey;
export const unwrapKey = aes.unwrapKey;

export default {encrypt, decrypt, wrapKey, unwrapKey};

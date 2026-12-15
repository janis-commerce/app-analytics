import Crashlytics from '@janiscommerce/app-crashlytics';

/* istanbul ignore next */
/**
 * @name isDevEnv
 * @returns true if node env is development
 */
export const isDevEnv = () => {
  const {env} = process;
  const {NODE_ENV} = env;
  return NODE_ENV !== 'production';
};

/** *
 * @name validateData
 * @description This function is responsible for validating that the data object contains all required keys with non-empty string values
 * @param {object} data data that must be validated
 * @param {array} requiredKeys It is an array of strings with the keys that have to be validated in the data object
 * @throws  an error when not receive data or the data does not contain a required key
 * @return {boolean}
 * @example
 * validateData({rol:'dev',environment:'prod'},['rol','environment']) => true
 */

export const validateData = (data, requiredKeys = []) => {
  if (!data || !Object.keys(data).length)
    throw new Error('params are required');

  requiredKeys.forEach((key) => {
    const value = data[key];
    if (!value || typeof value !== 'string')
      throw new Error(`${key} property is required`);
  });

  return true;
};

/**
 * @name showErrorInDebug
 * @description This function is responsible for sending the error to the console when it is in the development environment
 * @param {Error} error The error received
 * @returns {null}
 */

const crashlytics = new Crashlytics();

export const reportError = (error) => {
  if (isDevEnv()) {
    console.error(`[GA4] ${error.message}`);
    return null;
  }
  crashlytics.recordError(error, `[GA4] ${error.message}`);
  return null;
};

/** *
 * @name normalizeParams
 * @description returns an object based on the received argument, and determines if it is valid depending on whether it has keys
 * @param {object} params the object to be evaluated
 * @returns {object}
 * @example
 *
 * normalizeParams({language:'en-US}) => true;
 * normalizeParams({}) => false;
 * normalizeParams([]) => false;
 */

export const normalizeParams = (object) => {
  if (typeof object !== 'object' || !Object.keys(object).length) return {};

  return object;
};

const EMAIL_PATTERN = /[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}\b/i;

const isEmail = (value) =>
  typeof value === 'string' && value.includes('@') && EMAIL_PATTERN.test(value);

/** *
 * @name omitEmails
 * @description Removes the entries whose value contains an email address, so it is never sent to GA4: Google's terms forbid personal data (PII) and the account can be terminated. Only first-level string values are checked.
 * @param {object} object params or user properties to be sent
 * @returns {object} a new object without the entries that carry an email
 * @example
 *
 * omitEmails({userEmail:'janis@janiscommerce.com',client:'janis'}) => {client:'janis'}
 * omitEmails({note:'contact janis@janiscommerce.com',client:'janis'}) => {client:'janis'}
 */

export const omitEmails = (object) => {
  if (!object || typeof object !== 'object') return {};

  return Object.fromEntries(
    Object.entries(object).filter(([, value]) => !isEmail(value)),
  );
};

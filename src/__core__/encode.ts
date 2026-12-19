import { EncodeOrUnevalOptions } from './types'
import { stringEncode } from './utils/string'
import { arrayBufferToBase64 } from './utils/base64'
import {
  __String__ as String,
  getObjectName,
  keyToNumMayBe,
  getGlobalThis,
  noopReturnTrue,
  noopReturnFirst,
  fastCheckMapKey,
  isPrototypeLikeObject,
  ALLOWED_ERRORS,
  validatePrepareFns,
} from './utils/others'

function checkParsedKey(i: number) {
  return i > -1
}

/*@__NO_SIDE_EFFECTS__*/
export default function encode(data: any, options?: EncodeOrUnevalOptions) {
  options || (options = {})
  const IS_NAN = {}
  const IS_NEG_ZERO = {}

  const listValues: any[] = []
  const listResult: any[] = []
  const listInstancesIdx: number[] = []

  const filterByList: any[] = (options.filterByList || []).slice()
  const filterByFunction = options.filterByFunction || noopReturnTrue

  let allowAllDeep = 0
  const allowArrayHoles = !options.removeArrayHoles
  const allowEmptyObjects = !options.removeEmptyObjects
  const prepareFunctions = validatePrepareFns(options.prepareFunctions)
  const prepareClasses = validatePrepareFns(options.prepareClasses)
  const prepareErrors = validatePrepareFns(options.prepareErrors)

  function getSymbols(o: any) {
    const res: string[] = []
    let k: any, v: any
    for (let a = Object.getOwnPropertySymbols(o), i = 0; i < a.length; ++i) {
      try {
        v = o[(k = a[i])]
      } catch (e) {
        // console.error(e)
        continue
      }
      if (checkParsedKey((v = parse(v)))) {
        res.push(parse(k, 1) + ':' + v)
      }
    }
    return res.join(',')
  }

  function getObjProps(o: any, ignoreArrayVoids?: boolean) {
    const res: string[] = []
    let idx = 0
    let k: any, v: any
    for (k in o) {
      try {
        v = o[k]
      } catch (e) {
        // console.error(e)
        continue
      }
      if (checkParsedKey((v = parse(v)))) {
        if (ignoreArrayVoids) idx = k >>> 0
        res.push((k = keyToNumMayBe(k)) === idx ? v : parse(k, 1) + ':' + v)
        ++idx
      }
    }
    if ((v = getSymbols(o))) res.push(v)
    return res.length ? '_' + res.join(',') : ''
  }

  function getObjPropsWithProto(o: any) {
    const res: string[] = []
    let idx = 0
    let k: any, v: any
    for (let a = Object.keys(o), i = 0; i < a.length; ++i) {
      try {
        v = o[(k = a[i])]
      } catch (e) {
        // console.error(e)
        continue
      }
      if (checkParsedKey((v = parse(v)))) {
        res.push((k = keyToNumMayBe(k)) === idx ? v : parse(k, 1) + ':' + v)
        ++idx
      }
    }
    if ((v = getSymbols(o))) res.push(v)
    return res.length ? '_' + res.join(',') : ''
  }

  const global = getGlobalThis()
  const checkClasses = prepareClasses
    ? function (v: any, type: any, funcName: string) {
        let n = v
        if (type !== global[funcName].prototype) {
          n = prepareClasses(v)
          if (n === null) {
            n = NaN
          } else if (n === void 0 || n === v) {
            n = v
          } else {
            n = 'C' + parse(n, 1, 1)
          }
        }
        return n
      }
    : prepareClasses === null
      ? function (v: any, type: any, funcName: string) {
          return type !== global[funcName].prototype ? NaN : v
        }
      : noopReturnFirst

  function parse(v: any, allowAll?: 1 | 0, setAllowAllDeep?: 1 | 0): number {
    setAllowAllDeep && ++allowAllDeep
    allowAll || (allowAll = allowAllDeep as 1)
    let idx: number
    if (
      allowAll ||
      (!filterByList.includes(v) &&
        (filterByFunction(v) || (filterByList.push(v), false)))
    ) {
      let n = v !== v ? IS_NAN : v === 0 && 1 / v < 0 ? IS_NEG_ZERO : v
      idx = listValues.indexOf(n)

      if (idx < 0) {
        let type: any = typeof v
        idx = listValues.length
        listValues[idx] = n

        switch (type) {
          case 'undefined':
            n = 'u'
            break
          case 'boolean':
            n = 'b' + +v
            break
          case 'number':
            n = isFinite(v)
              ? n === IS_NEG_ZERO
                ? '-0'
                : String(v)
              : v < 0
                ? String(v)
                : '+' + v
            break
          case 'bigint':
            n = 'i' + v
            break
          case 'string':
            n = 't' + stringEncode(v)
            break
          case 'symbol':
            n = `k` + parse(keyToNumMayBe(String(v).slice(7, -1)), 1)
            break
          case 'function':
            n = prepareFunctions && prepareFunctions(v)
            if (n == null || n === v) {
              n = NaN
            } else {
              listInstancesIdx.push(idx)
              n = 'f' + parse(n, 1, 1)
              listInstancesIdx.pop()
            }
            break
          default:
            if (v === null) {
              n = 'n'
            } else {
              type = Object.getPrototypeOf(v)

              switch ((n = getObjectName(v))) {
                case 'Boolean':
                  if ((n = checkClasses(v, type, n)) === v) {
                    n = 'B' + +v
                  }
                  break
                case 'Number':
                  if ((n = checkClasses(v, type, n)) === v) {
                    n = 'N' + parse(+v, 1)
                  }
                  break
                case 'String':
                  if ((n = checkClasses(v, type, n)) === v) {
                    n = 'T' + parse(keyToNumMayBe(String(v)), 1)
                  }
                  break
                case 'RegExp':
                  if ((n = checkClasses(v, type, n)) === v) {
                    n =
                      'R' +
                      parse(String(v.source), 1) +
                      (v.flags ? '_' + parse(String(v.flags), 1) : '')
                  }
                  break
                case 'Date':
                  if ((n = checkClasses(v, type, n)) === v) {
                    n = isNaN(v.getDate())
                      ? 'D'
                      : 'D' + parse(v.toISOString(), 1)
                  }
                  break

                // Errors
                // case 'SuppressedError': // not support
                // case 'AggregateError': // not support
                // case 'EvalError':
                // case 'RangeError':
                // case 'ReferenceError':
                // case 'SyntaxError':
                // case 'TypeError':
                // case 'URIError':
                case 'Error':
                  n = prepareErrors && prepareErrors(v)
                  if (n === null) {
                    n = NaN
                  } else if (n === void 0 || n === v) {
                    n =
                      'E' +
                      (type.name in ALLOWED_ERRORS ? parse(type.name, 1) : '') +
                      '_' +
                      (v.message !== '' ? parse(v.message, 1) : '') +
                      '_' +
                      ('cause' in v ? parse(v.cause, 1) : '') +
                      '_' +
                      ('stack' in v ? parse(v.stack, 1) : '') +
                      '_' +
                      (v.name in ALLOWED_ERRORS ? '' : parse(v.name, 1))
                  } else {
                    listInstancesIdx.push(idx)
                    n = 'E' + parse(n, 1, 1)
                    listInstancesIdx.pop()
                  }
                  break

                // Indexed collections
                case 'Array':
                  if ((n = checkClasses(v, type, n)) === v) {
                    n = getObjProps(v, !(allowAllDeep || allowArrayHoles))
                    n =
                      n || allowAll || allowEmptyObjects
                        ? 'A' +
                          (allowAllDeep || allowArrayHoles ? v.length : 0) +
                          n
                        : NaN
                  }
                  break

                // Keyed collections
                case 'Set':
                  if ((n = checkClasses(v, type, n)) === v) {
                    v.forEach(
                      function (this: number[], v: any) {
                        if (checkParsedKey((v = parse(v)))) {
                          this.push(v)
                        }
                      },
                      (n = [])
                    )
                    n = n.join(',')
                    n = n || allowAll || allowEmptyObjects ? 'S' + n : NaN
                  }
                  break
                case 'Map':
                  if ((n = checkClasses(v, type, n)) === v) {
                    v.forEach(
                      function (this: number[], v: any, k: any) {
                        if (
                          fastCheckMapKey(
                            k,
                            prepareFunctions,
                            prepareClasses,
                            prepareErrors
                          )
                        ) {
                          const listValuesLength = listValues.length
                          const listResultLength = listResult.length
                          if (checkParsedKey((v = parse(v)))) {
                            if (checkParsedKey((k = parse(k, 1)))) {
                              this.push(k, v)
                            } else {
                              listValues.length = listValuesLength
                              listResult.length = listResultLength
                            }
                          }
                        }
                      },
                      (n = [])
                    )
                    n = n.join(',')
                    n = n || allowAll || allowEmptyObjects ? 'M' + n : NaN
                  }
                  break

                // URL
                case 'URL':
                case 'URLSearchParams':
                  if ((n = checkClasses(v, type, (type = n))) === v) {
                    n = 'U' + parse(type, 1) + '_' + parse(String(v), 1)
                  }
                  break
                // Typed Arrays
                case 'DataView':
                case 'Int8Array':
                case 'Uint8Array':
                case 'Uint8ClampedArray':
                case 'Int16Array':
                case 'Uint16Array':
                case 'Int32Array':
                case 'Uint32Array':
                case 'BigInt64Array':
                case 'BigUint64Array':
                case 'Float16Array':
                case 'Float32Array':
                case 'Float64Array':
                  if ((n = checkClasses(v, type, (type = n))) === v) {
                    n = 'U' + parse(type, 1) + '_' + parse(v.buffer, 1)
                  }
                  break

                // Structured data
                case 'ArrayBuffer':
                  if ((n = checkClasses(v, type, n)) === v) {
                    n = 'Y' + arrayBufferToBase64(v)
                  }
                  break

                // case 'Object':
                default:
                  if (!type || type === Object.prototype) {
                    // Native Object
                    n = getObjProps(v)
                    n =
                      n || allowAll || allowEmptyObjects
                        ? 'O' + (type ? 1 : 0) + n
                        : NaN
                  } else if (isPrototypeLikeObject(type)) {
                    // Object.create({ ... })
                    n = parse(type)
                    n = (n < 0 ? '' : n) + getObjPropsWithProto(v)
                    n = n || allowAll || allowEmptyObjects ? 'P' + n : NaN
                  } else {
                    n = prepareClasses && prepareClasses(v)
                    if (n === null) {
                      n = NaN
                    } else if (n === void 0 || n === v) {
                      // CyclepackClass
                      n = getObjProps(v)
                      n =
                        n || allowAll || allowEmptyObjects
                          ? 'G' + parse(String(type.constructor.name), 1) + n
                          : NaN
                    } else {
                      // User Class
                      listInstancesIdx.push(idx)
                      n = 'C' + parse(n, 1, 1)
                      listInstancesIdx.pop()
                    }
                  }
              }
            }
        }

        if (n === n) {
          listResult[idx] = n
        } else {
          filterByList.push(listValues.pop())
          idx = -1
        }
      } else {
        if (listInstancesIdx.length && listInstancesIdx.indexOf(idx) > -1) {
          console.warn(
            `CyclepackEncode: The "${n.name || n.constructor.name}" instance is repeated in the prepared return value.`
          )
        }
      }
    } else {
      idx = -1
    }
    setAllowAllDeep && --allowAllDeep
    return idx
  }

  parse(data)
  return (data = listResult.join('·')) === 'u' ? '' : (data as string)
}

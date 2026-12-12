/**
 * rollup的代码包裹插件，支持自定义代码包裹模板，可以在打包时，对代码进行包裹，比如在代码前后加上一些自定义的代码
 * @param {*} options
 * @param {string} options.before - 在代码前加上的代码
 * @param {string} options.after - 在代码后加上的代码
 * @returns
 */

function codeWraper (options = {}) {
  const {
    before = '',
    after = '',
    formatFilter = ['iife', 'umd']
  } = options
  return {
    name: 'codeWraper',
    renderChunk (code, chunk, options) {
      /* 如果为iife或者umd格式的代码，需要在代码前后加上自定义的代码 */
      if (formatFilter.includes(options.format)) {
        return before + code + after
      } else {
        return code
      }
    }
  }
}

export default codeWraper

/**
 * 用函数作用域包裹油猴脚本的代码（保留文件开头的 ==UserScript== 元数据块不动）
 * 以页面注入方式（如 @inject-into page、@grant none）运行时，es 格式输出的顶层 const/let/class 会成为页面的全局变量，
 * 与网站自身的全局变量重名时（例如B站的 lang）会抛出 SyntaxError，导致整个脚本不执行
 * @returns
 */
export function userscriptScopeWraper () {
  const metaEnd = '// ==/UserScript=='
  return {
    name: 'userscriptScopeWraper',
    renderChunk (code) {
      const idx = code.indexOf(metaEnd)
      if (idx === -1) { return null }
      const lineEnd = code.indexOf('\n', idx)
      const splitAt = lineEnd === -1 ? code.length : lineEnd + 1
      return code.slice(0, splitAt) + ';(function () {\n' + code.slice(splitAt).replace(/\s*$/, '') + '\n})();\n'
    }
  }
}

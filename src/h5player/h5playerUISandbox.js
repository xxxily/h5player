import originalMethods from './originalMethods'
import h5playerUIProvider from './h5playerUIProvider'

/**
 * 通过proxy创建个window的沙盒传递给h5playerUiWraper
 * 目的是可以提供一些干净的全局对象给到h5playerUI
 * 另外是避免h5playerUI中的代码污染到实际的window对象
 */

const windowSandboxBoundFns = new WeakMap()
const windowSandbox = new Proxy({}, {
  get: function (target, key) {
    if (key === 'h5playerUIProvider') {
      return h5playerUIProvider
    }

    if (key === 'HTMLElement') {
      return originalMethods.HTMLElement
    }

    const val = window[key]

    /**
     * Safari(WebKit)严格校验原生方法的this：通过proxy调用 window.getComputedStyle / window.matchMedia 等方法时，
     * this指向的是proxy而不是真实的window，会抛出 TypeError: Can only call Window.xxx on instances of Window，
     * 导致UI组件（如sl-dropdown）异常，所以这里把小写开头的原生方法绑定到真实的window上（大写开头的构造函数保持原样）
     */
    if (typeof val === 'function' && typeof key === 'string' && /^[a-z]/.test(key)) {
      if (!windowSandboxBoundFns.has(val)) {
        windowSandboxBoundFns.set(val, val.bind(window))
      }
      return windowSandboxBoundFns.get(val)
    }

    return val
  }
})

export default windowSandbox
